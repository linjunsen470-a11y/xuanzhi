import { page, css, client } from "./ui.mjs";

const MAX = 20_000_000;
const DAY = 86400;
const enc = new TextEncoder();
const base = {
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "X-Frame-Options": "DENY",
};
const reply = (body, status = 200, headers = {}) =>
  new Response(body, { status, headers: { ...base, ...headers } });
const json = (value, status = 200, headers = {}) =>
  reply(JSON.stringify(value), status, {
    "Content-Type": "application/json; charset=utf-8",
    ...headers,
  });
function fail(status, message) {
  throw Object.assign(new Error(message), { status });
}
const hex = (bytes) =>
  Array.from(new Uint8Array(bytes), (n) =>
    n.toString(16).padStart(2, "0"),
  ).join("");
const unhex = (str) =>
  Uint8Array.from(str.match(/../g), (n) => parseInt(n, 16));
const random = () => hex(crypto.getRandomValues(new Uint8Array(16)));
const cookie = (value, age) =>
  "__Host-session=" +
  value +
  "; Secure; HttpOnly; SameSite=Strict; Path=/; Max-Age=" +
  age;
function pathKey(s, folder = false) {
  if (folder && !s) return "";
  if (
    !s ||
    enc.encode(s).length > 900 ||
    s
      .split("/")
      .some((p) => !p || p === "." || p === ".." || /[\\\x00-\x1f\x7f]/.test(p))
  )
    fail(400, "目录或文件名无效");
  return s;
}
async function record(bucket, key) {
  const obj = await bucket.get(key);
  return obj ? obj.json() : null;
}
async function passwordHash(password, salt) {
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  return hex(
    await crypto.subtle.deriveBits(
      {
        name: "PBKDF2",
        salt: unhex(salt),
        iterations: 100000,
        hash: "SHA-256",
      },
      key,
      256,
    ),
  );
}
async function signatureKey(user) {
  return crypto.subtle.importKey(
    "raw",
    unhex(user.sign),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}
async function session(req, bucket) {
  const val =
    (req.headers.get("Cookie") || "").match(
      /(?:^|; *)__Host-session=([A-Za-z0-9_.-]+)/,
    )?.[1] || "";
  const [name, exp, sig] = val.split(".");
  if (
    !/^[a-zA-Z0-9_-]{2,40}$/.test(name) ||
    !/^\d{10}$/.test(exp) ||
    +exp <= Date.now() / 1000 ||
    !/^[0-9a-f]{64}$/.test(sig)
  )
    return null;
  const user = await record(bucket, "accounts/" + name);
  if (
    !user ||
    !(await crypto.subtle.verify(
      "HMAC",
      await signatureKey(user),
      unhex(sig),
      enc.encode(name + "." + exp),
    ))
  )
    return null;
  return { name, admin: user.admin === true };
}
async function input(req) {
  const reader = req.body?.getReader();
  if (!reader) fail(400, "缺少数据");
  const parts = [];
  let length = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    length += value.length;
    if (length > 4096) {
      await reader.cancel();
      fail(413, "请求过大");
    }
    parts.push(value);
  }
  let data;
  try {
    data = JSON.parse(await new Blob(parts).text());
  } catch {
    fail(400, "请求格式无效");
  }
  if (!data || typeof data !== "object") fail(400, "请求格式无效");
  return data;
}
async function login(req, env) {
  const { success } = await env.LOGIN_LIMIT.limit({
    key: req.headers.get("CF-Connecting-IP") || "local",
  });
  if (!success) fail(429, "尝试过于频繁，请稍后再试");
  const { name, password } = await input(req);
  if (
    typeof name !== "string" ||
    !/^[a-zA-Z0-9_-]{2,40}$/.test(name) ||
    typeof password !== "string" ||
    password.length > 256
  )
    fail(401, "账号或密码错误");
  const user = await record(env.FILES, "accounts/" + name);
  const hash = await passwordHash(
    password,
    user?.salt || "00000000000000000000000000000000",
  );
  if (!user || !crypto.subtle.timingSafeEqual(unhex(hash), unhex(user.hash)))
    fail(401, "账号或密码错误");
  const payload = name + "." + (Math.floor(Date.now() / 1000) + 7 * DAY);
  const sig = hex(
    await crypto.subtle.sign(
      "HMAC",
      await signatureKey(user),
      enc.encode(payload),
    ),
  );
  return json({ name }, 200, {
    "Set-Cookie": cookie(payload + "." + sig, 7 * DAY),
  });
}
const types = {
  pdf: "application/pdf",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  mp4: "video/mp4",
  wav: "audio/wav",
  txt: "text/plain; charset=utf-8",
  md: "text/plain; charset=utf-8",
};
function fileHeaders(key, download) {
  const ext = key.split(".").pop().toLowerCase(),
    name = encodeURIComponent(key.split("/").pop()).replace(/'/g, "%27");
  return {
    "Content-Type": types[ext] || "application/octet-stream",
    "Content-Disposition":
      (download || !types[ext] ? "attachment" : "inline") +
      "; filename*=UTF-8''" +
      name,
    "Content-Security-Policy": "sandbox; default-src 'none'",
  };
}
async function putLimited(bucket, key, req, meta = {}) {
  const raw = req.headers.get("Content-Length");
  if (raw === null || !/^\d+$/.test(raw)) fail(411, "缺少文件长度");
  if (+raw > MAX) fail(413, "每个存储对象上限为 20 MB");
  const obj = await bucket.put(key, req.body || new Uint8Array(), {
    onlyIf: { etagDoesNotMatch: "*" },
    customMetadata: meta,
  });
  if (!obj) fail(409, "同名文件已存在，请改名后上传");
  return json({ size: obj.size }, 201);
}
function partKey(id, i) {
  return "blocks/" + id + "/" + String(i).padStart(8, "0");
}
async function sendFile(req, bucket, key, download) {
  const headers = fileHeaders(key, download);
  const head = await bucket.head("files/" + key);
  if (!head) fail(404, "文件不存在");
  const m = head.customMetadata || {};
  if (m.blockId) {
    const stream = new ReadableStream({
      async pull(controller) {
        while (true) {
          const i = this.index || 0;
          if (!this.reader) {
            if (i >= Number(m.parts)) {
              controller.close();
              return;
            }
            const obj = await bucket.get(partKey(m.blockId, i));
            if (!obj) {
              controller.error(new Error("缺少文件分片"));
              return;
            }
            this.reader = obj.body.getReader();
            this.index = i + 1;
          }
          const { done, value } = await this.reader.read();
          if (done) {
            this.reader.releaseLock();
            this.reader = null;
          } else {
            controller.enqueue(value);
            return;
          }
        }
      },
      async cancel() {
        await this.reader?.cancel();
      },
    });
    return new Response(req.method === "HEAD" ? null : stream, {
      headers: { ...base, ...headers, "Content-Encoding": "gzip" },
      encodeBody: "manual",
    });
  }
  const hasRange = req.headers.has("Range") && req.method === "GET";
  const obj =
    req.method === "HEAD"
      ? head
      : await bucket.get(
          "files/" + key,
          hasRange ? { range: req.headers } : undefined,
        );
  if (!obj) fail(404, "文件不存在");
  let status = 200,
    length = obj.size;
  if (hasRange && obj.range) {
    const r = obj.range;
    const start = r.offset ?? Math.max(0, obj.size - r.suffix);
    length = r.length ?? obj.size - start;
    if (start >= obj.size || length <= 0)
      return reply(null, 416, { "Content-Range": "bytes */" + obj.size });
    headers["Content-Range"] =
      "bytes " + start + "-" + (start + length - 1) + "/" + obj.size;
    status = 206;
  }
  return reply(obj.body || null, status, {
    ...headers,
    "Content-Length": String(length),
    "Accept-Ranges": "bytes",
  });
}
async function route(req, env) {
  const url = new URL(req.url),
    p = url.pathname,
    b = env.FILES,
    method = req.method;
  if (
    !["GET", "HEAD"].includes(method) &&
    req.headers.get("Origin") !== url.origin
  )
    fail(403, "请求来源无效");
  if (method === "GET" && p === "/")
    return reply(page, 200, {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy":
        "default-src 'self'; script-src 'self'; style-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
    });
  if (method === "GET" && p === "/app.css")
    return reply(css, 200, { "Content-Type": "text/css" });
  if (method === "GET" && p === "/app.js")
    return reply(client, 200, { "Content-Type": "application/javascript" });
  if (method === "POST" && p === "/api/login") return login(req, env);
  const user = await session(req, b);
  if (!user) fail(401, "请登录");
  if (method === "GET" && p === "/api/me") return json(user);
  if (method === "POST" && p === "/api/logout")
    return json({}, 200, { "Set-Cookie": cookie("", 0) });
  if (method === "POST" && p === "/api/accounts") {
    if (!user.admin) fail(403, "仅管理员可创建账号");
    const { name, password } = await input(req);
    if (
      typeof name !== "string" ||
      !/^[A-Za-z0-9_-]{2,40}$/.test(name) ||
      typeof password !== "string" ||
      password.length < 12 ||
      password.length > 256
    )
      fail(400, "账号用 2–40 位英文、数字、下划线或短横线；密码至少 12 位");
    const salt = random(),
      obj = {
        salt,
        hash: await passwordHash(password, salt),
        sign: random(),
        admin: false,
      };
    if (
      !(await b.put("accounts/" + name, JSON.stringify(obj), {
        onlyIf: { etagDoesNotMatch: "*" },
      }))
    )
      fail(409, "账号名已存在");
    return json({}, 201);
  }
  if (method === "POST" && p === "/api/password") {
    const { current, password } = await input(req);
    if (
      typeof current !== "string" ||
      typeof password !== "string" ||
      password.length < 12 ||
      password.length > 256
    )
      fail(400, "新密码须为 12–256 位");
    const obj = await b.get("accounts/" + user.name);
    const u = await obj.json();
    if (
      !crypto.subtle.timingSafeEqual(
        unhex(await passwordHash(current, u.salt)),
        unhex(u.hash),
      )
    )
      fail(403, "当前密码错误");
    u.salt = random();
    u.hash = await passwordHash(password, u.salt);
    u.sign = random();
    if (
      !(await b.put("accounts/" + user.name, JSON.stringify(u), {
        onlyIf: { etagMatches: obj.etag },
      }))
    )
      fail(409, "账号已变更，请重新登录");
    return json({}, 200, { "Set-Cookie": cookie("", 0) });
  }
  if (p === "/api/list" && method === "GET") {
    const dir = pathKey(url.searchParams.get("dir"), true),
      prefix = "files/" + (dir ? dir + "/" : "");
    const o = await b.list({
      prefix,
      delimiter: "/",
      limit: 300,
      cursor: url.searchParams.get("cursor") || undefined,
      include: ["customMetadata"],
    });
    return json({
      folders: o.delimitedPrefixes.map((k) => k.slice(prefix.length, -1)),
      files: o.objects.map((f) => ({
        name: f.key.slice(prefix.length),
        size: Number(f.customMetadata?.originalSize ?? f.size),
        user: f.customMetadata?.uploader || "",
        date: f.uploaded,
      })),
      cursor: o.truncated ? o.cursor : null,
    });
  }
  if (p === "/api/file") {
    const key = pathKey(url.searchParams.get("key"));
    if (method === "GET" || method === "HEAD")
      return sendFile(req, b, key, url.searchParams.has("download"));
    if (method === "PUT")
      return putLimited(b, "files/" + key, req, { uploader: user.name });
    if (method === "DELETE") {
      const obj = await b.head("files/" + key);
      if (!obj) fail(404, "文件不存在");
      await b.delete("files/" + key);
      const m = obj.customMetadata;
      if (m?.blockId)
        await b.delete(
          Array.from({ length: +m.parts }, (_, i) => partKey(m.blockId, i)),
        );
      return json({});
    }
  }
  if (p === "/api/uploads" && method === "POST") {
    const { key, originalSize, packedSize } = await input(req);
    pathKey(key);
    if (
      !Number.isSafeInteger(originalSize) ||
      originalSize <= MAX ||
      !Number.isSafeInteger(packedSize) ||
      packedSize <= 0 ||
      packedSize > MAX * 256
    )
      fail(400, "压缩文件大小无效");
    if (await b.head("files/" + key)) fail(409, "同名文件已存在");
    const id = random();
    await b.put(
      "pending/" + id,
      JSON.stringify({ key, user: user.name, originalSize, packedSize }),
    );
    return json({ id }, 201);
  }
  if (p === "/api/part" || p === "/api/finish") {
    const id = url.searchParams.get("id");
    if (!/^[0-9a-f]{32}$/.test(id || "")) fail(400, "无效的上传编号");
    const s = await record(b, "pending/" + id);
    if (!s || s.user !== user.name) fail(404, "上传任务不存在");
    const count = Math.ceil(s.packedSize / MAX);
    if (p === "/api/part" && method === "PUT") {
      const i = Number(url.searchParams.get("i"));
      if (
        !Number.isInteger(i) ||
        i < 0 ||
        i >= count ||
        Number(req.headers.get("Content-Length")) !==
          Math.min(MAX, s.packedSize - i * MAX)
      )
        fail(400, "分片长度无效");
      return putLimited(b, partKey(id, i), req);
    }
    if (p === "/api/finish" && method === "POST") {
      let cursor,
        total = 0,
        seen = 0;
      do {
        const page = await b.list({ prefix: "blocks/" + id + "/", cursor });
        for (const o of page.objects) {
          total += o.size;
          seen++;
        }
        cursor = page.truncated ? page.cursor : null;
      } while (cursor);
      if (seen !== count || total !== s.packedSize) fail(409, "分片尚未传完");
      const m = {
        uploader: user.name,
        blockId: id,
        parts: String(count),
        originalSize: String(s.originalSize),
      };
      const result = await b.put("files/" + s.key, "", {
        onlyIf: { etagDoesNotMatch: "*" },
        customMetadata: m,
      });
      if (
        !result &&
        (await b.head("files/" + s.key))?.customMetadata?.blockId !== id
      )
        fail(409, "同名文件已存在");
      await b.delete("pending/" + id);
      return json({}, 201);
    }
  }
  fail(404, "地址不存在");
}
export default {
  async fetch(req, env) {
    try {
      return await route(req, env);
    } catch (e) {
      return json(
        { error: e.status ? e.message : "暂时无法完成操作，请重试" },
        e.status || 500,
      );
    }
  },
  async scheduled(event, env) {
    const b = env.FILES;
    let cursor;
    do {
      const page = await b.list({ prefix: "pending/", cursor });
      for (const o of page.objects) {
        if (Date.now() - o.uploaded.getTime() < 2 * DAY * 1000) continue;
        const s = await record(b, o.key);
        if (!s) continue;
        const id = o.key.slice(8);
        const file = await b.head("files/" + s.key);
        if (file?.customMetadata?.blockId !== id)
          await b.delete(
            Array.from({ length: Math.ceil(s.packedSize / MAX) }, (_, i) =>
              partKey(id, i),
            ),
          );
        await b.delete(o.key);
      }
      cursor = page.truncated ? page.cursor : null;
    } while (cursor);
  },
};
