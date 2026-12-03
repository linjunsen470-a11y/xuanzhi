// Logical project names and cities can change without moving file or block keys.
const unassigned = "待归类";

export function fail(status, message) {
  throw Object.assign(new Error(message), { status });
}

export function pathKey(s, folder = false, maxBytes = 900) {
  if (folder && (s == null || s === "")) return "";
  if (typeof s !== "string" || !s || new TextEncoder().encode(s).length > maxBytes ||
      s.split("/").some(p => !p || p === "." || p === ".." || /[\\\x00-\x1f\x7f]/.test(p)))
    fail(400, "目录或文件名无效");
  return s;
}

async function children(bucket, prefix) {
  const folders = [];
  let cursor;
  do {
    const page = await bucket.list({ prefix, delimiter: "/", cursor });
    for (const path of page.delimitedPrefixes) folders.push(path.slice(prefix.length, -1));
    if (prefix === "catalog/" || prefix === "redirects/") {
      for (const obj of page.objects) folders.push(obj.key.slice(prefix.length));
    }
    cursor = page.truncated ? page.cursor : undefined;
  } while (cursor);
  return folders;
}

async function exists(bucket, path) {
  const page = await bucket.list({ prefix: "files/" + path + "/", limit: 1 });
  return page.objects.length > 0;
}

async function provinceData(bucket, province) {
  const obj = await bucket.get("catalog/" + province);
  const data = obj ? await obj.json() : { cities: [], projects: [] };
  return { data, etag: obj?.etag };
}

// Each retired root maps old relative prefixes to their new physical paths.
export async function movedPath(bucket, path, writing = false) {
  if (!path) return path;
  const [root, ...parts] = path.split("/");
  const obj = await bucket.get("redirects/" + pathKey(root));
  if (!obj) return path;
  if (writing) fail(409, "目录已迁移，请刷新后重试");
  const tail = parts.join("/");
  const rules = await obj.json();
  const match = Object.keys(rules).filter(p => !p || tail === p || tail.startsWith(p + "/"))
    .sort((a, b) => b.length - a.length)[0];
  if (match === undefined) fail(404, "旧地址不存在");
  const suffix = tail.slice(match.length).replace(/^\//, "");
  return pathKey([rules[match], suffix].filter(Boolean).join("/"));
}

export async function directory(bucket, path, legacy = false) {
  if (!path) {
    const [stored, catalog, retired] = await Promise.all([
      children(bucket, "files/"), children(bucket, "catalog/"), children(bucket, "redirects/"),
    ]);
    return { folders: [...new Set([...stored, ...catalog])].filter(p => !retired.includes(p)), storage: "" };
  }
  const original = path;
  path = await movedPath(bucket, path);
  const parts = path.split("/");
  const [province, city, project, ...rest] = parts;
  pathKey(province);
  const { data, etag } = await provinceData(bucket, province);
  if (!etag && !await exists(bucket, province)) fail(404, "省份不存在");
  if (legacy || path !== original) {
    const relative = parts.slice(1).join("/");
    const entry = data.projects.find(p => relative === p.folder || relative.startsWith(p.folder + "/"));
    if (entry) return { redirect: [province, entry.city, entry.name].join("/") + relative.slice(entry.folder.length) };
    if (path !== original) return { redirect: path };
    if (city && city !== data.shared) return { redirect: [province, unassigned, ...parts.slice(1)].join("/") };
  }
  if (city && city === data.shared) return { storage: path, shared: true };
  if (!city || (city === unassigned && !project)) {
    const used = new Set(data.projects.map(p => p.folder.split("/")[0]));
    if (data.shared) used.add(data.shared);
    const pending = (await children(bucket, "files/" + province + "/")).filter(p => !used.has(p));
    if (city) return { folders: pending, storage: null };
    return { folders: [...data.cities, ...(pending.length ? [unassigned] : [])], storage: province, sharedFolder: data.shared };
  }
  if (city !== unassigned && !data.cities.includes(city)) fail(404, "城市不存在");
  if (!project) return {
    folders: data.projects.filter(p => p.city === city).map(p => p.name), storage: null,
  };
  let folder;
  if (city === unassigned) {
    const assigned = data.projects.find(p => p.folder === project);
    if (assigned) return { redirect: [province, assigned.city, assigned.name, ...rest].join("/") };
    if (!await exists(bucket, province + "/" + project)) fail(404, "旧项目不存在");
    folder = project;
  } else {
    const entry = data.projects.find(p => p.city === city && p.name === project);
    if (!entry) fail(404, "商场项目不存在");
    folder = entry.folder;
  }
  return { storage: pathKey([province, folder, ...rest].join("/")) };
}

export async function checkProjectTarget(bucket, key) {
  await movedPath(bucket, key, true);
  const [province, folder, ...rest] = key.split("/");
  if (!rest.length) fail(400, "请先进入商场项目");
  const { data } = await provinceData(bucket, province);
  const relative = [folder, ...rest].join("/");
  if (folder === data.shared || data.projects.some(p => relative.startsWith(p.folder + "/"))) return;
  if (data.projects.some(p => p.folder.split("/")[0] === folder) || !await exists(bucket, province + "/" + folder))
    fail(404, "商场项目不存在");
}

export async function createEntry(bucket, path, assignCity) {
  const [province, city, project, ...rest] = pathKey(path, false, 2048).split("/");
  if (rest.length) fail(400, "目录层级无效");
  pathKey(province);
  await movedPath(bucket, province, true);
  if (assignCity !== undefined) {
    if (!project || pathKey(assignCity).includes("/") || assignCity === unassigned)
      fail(400, "归类城市无效");
  } else if (city === unassigned) fail(400, "待归类仅用于旧项目");
  const destination = assignCity === undefined ? path : pathKey([province, assignCity, project].join("/"), false, 2048);
  const { data, etag } = await provinceData(bucket, province);
  if (data.shared && (city === data.shared || assignCity === data.shared)) fail(409, "此名称用于省级资料");
  if (!city) {
    if (etag || await exists(bucket, province)) fail(409, "省份已存在");
    if (await bucket.head("files/" + province)) fail(409, "存在同名文件");
  } else {
    if (!etag && !await exists(bucket, province)) fail(404, "省份不存在");
    if (!project) {
      if (data.cities.includes(city)) fail(409, "城市已存在");
      data.cities.push(city);
    } else {
      const target = assignCity ?? city;
      if (data.projects.some(p => p.city === target && p.name === project))
        fail(409, "该城市已有同名商场项目");
      if (assignCity !== undefined && city !== unassigned) {
        const entry = data.projects.find(p => p.city === city && p.name === project);
        if (!entry) fail(409, "项目已移动或不存在");
        entry.city = target;
      } else if (assignCity !== undefined) {
        if (project === data.shared || data.projects.some(p => p.folder.split("/")[0] === project) || !await exists(bucket, province + "/" + project))
          fail(409, "旧项目已归类或不存在");
        data.projects.push({ city: target, name: project, folder: project });
      } else {
        if (!data.cities.includes(city)) fail(404, "城市不存在");
        // Use separate physical keys even when two cities have identically named projects.
        let folder = city + "/" + project;
        // Legacy project roots may already use the city name. Keep those trees separate.
        if (data.projects.some(p => p.folder === city || p.folder === folder) ||
            (await exists(bucket, province + "/" + city) && !data.projects.some(p => p.folder.startsWith(city + "/"))) ||
            await bucket.head("files/" + province + "/" + city))
          folder = crypto.randomUUID();
        pathKey(province + "/" + folder + "/x");
        if (await exists(bucket, province + "/" + folder) || await bucket.head("files/" + province + "/" + folder) ||
            data.projects.some(p => p.folder === folder)) fail(409, "存储目录冲突，请重试");
        data.projects.push({ city, name: project, folder });
      }
      if (!data.cities.includes(target)) data.cities.push(target);
    }
  }
  const saved = await bucket.put("catalog/" + province, JSON.stringify(data), {
    onlyIf: etag ? { etagMatches: etag } : { etagDoesNotMatch: "*" },
  });
  if (!saved) fail(409, "目录已被其他人更新，请刷新后重试");
  return { path: destination };
}
