import test from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import worker from "../worker.mjs";

class Bucket {
  rows = new Map();
  version = 0;
  async put(key, body, options = {}) {
    const bytes = await new Response(body).arrayBuffer();
    const old = this.rows.get(key);
    const cond = options.onlyIf || {};
    if ((cond.etagDoesNotMatch === "*" && old) || (cond.etagMatches && cond.etagMatches !== old?.etag))
      return null;
    const obj = { key, bytes, size: bytes.byteLength, uploaded: new Date(),
      etag: String(++this.version), customMetadata: options.customMetadata, httpMetadata: options.httpMetadata };
    this.rows.set(key, obj);
    return obj;
  }
  async head(key) { return this.rows.get(key) || null; }
  async get(key) {
    const obj = await this.head(key);
    if (!obj) return null;
    return { ...obj, body: new Response(obj.bytes).body, json: () => new Response(obj.bytes).json() };
  }
  async delete(keys) {
    for (const key of [keys].flat()) this.rows.delete(key);
  }
  async list({ prefix, delimiter, cursor, limit = 1000 }) {
    const items = new Map();
    for (const [key, obj] of this.rows) {
      if (!key.startsWith(prefix)) continue;
      const slash = delimiter ? key.indexOf(delimiter, prefix.length) : -1;
      if (slash === -1) items.set(key, obj);
      else items.set(key.slice(0, slash + 1), null);
    }
    // Small pages exercise both object and common-prefix pagination.
    const entries = [...items].sort(([a], [b]) => a.localeCompare(b));
    const start = Number(cursor || 0), page = entries.slice(start, start + Math.min(limit, 2));
    return { objects: page.filter(([, v]) => v).map(([, v]) => v),
      delimitedPrefixes: page.filter(([, v]) => !v).map(([k]) => k),
      truncated: start + page.length < entries.length, cursor: String(start + page.length) };
  }
}

async function fixture() {
  const bucket = new Bucket();
  const sign = crypto.getRandomValues(new Uint8Array(32));
  await bucket.put("accounts/admin", JSON.stringify({ sign: Buffer.from(sign).toString("hex") }));
  const payload = "admin." + (Math.floor(Date.now() / 1000) + 600);
  const cookie = "__Host-session=" + payload + "." + createHmac("sha256", sign).update(payload).digest("hex");
  async function request(path, method = "GET", body) {
    const headers = { Cookie: cookie, Origin: "http://localhost" };
    if (body !== undefined) headers["Content-Length"] = String(Buffer.byteLength(body));
    return worker.fetch(new Request("http://localhost" + path, { method, headers, body }), { FILES: bucket });
  }
  const list = async (dir, legacy = false) => (await request("/api/catalog?" +
    new URLSearchParams({ dir, ...(legacy ? { legacy: "1" } : {}) }))).json();
  const create = (path, assignCity) => request("/api/catalog", "POST", JSON.stringify({ path, assignCity }));
  return { bucket, request, create, list };
}

test("existing projects, nested folders, bookmarks and files survive city assignment", async () => {
  const { bucket, request, create, list } = await fixture();
  for (const name of ["万象城", "银泰", "龙湖"])
    await bucket.put("files/浙江/" + name + "/调研/照片.txt", name);
  await bucket.put("thumbs/浙江/万象城/调研/照片.txt", "thumbnail");
  await bucket.put("files/浙江/旧说明.txt", "note");
  assert.deepEqual((await list("")).folders, ["浙江"]);
  assert.deepEqual((await list("浙江")).folders, ["待归类"]);
  assert.equal((await list("浙江/待归类")).folders.length, 3);
  assert.equal((await list("浙江/万象城/调研", true)).redirect, "浙江/待归类/万象城/调研");
  assert.equal((await create("浙江/待归类/万象城", "杭州")).status, 201);
  assert.equal((await create("浙江/待归类/万象城", "宁波")).status, 409);
  assert.equal((await list("浙江/待归类")).folders.includes("万象城"), false);
  assert.deepEqual((await list("浙江/杭州")).folders, ["万象城"]);
  assert.equal((await list("浙江/杭州/万象城/调研")).storage, "浙江/万象城/调研");
  assert.equal((await list("浙江/万象城/调研", true)).redirect, "浙江/杭州/万象城/调研");
  assert.equal((await list("浙江/待归类/万象城/调研")).redirect, "浙江/杭州/万象城/调研");
  assert.equal(await (await request("/api/file?key=浙江/万象城/调研/照片.txt")).text(), "万象城");
  assert.equal(await (await request("/api/thumb?key=浙江/万象城/调研/照片.txt")).text(), "thumbnail");
  assert.equal(await (await request("/api/file?key=浙江/旧说明.txt")).text(), "note");
});

test("create the three levels and keep identically named projects isolated", async () => {
  const { create, list, request } = await fixture();
  for (const path of ["浙江", "江苏", "广东", "浙江/杭州", "浙江/宁波", "浙江/杭州/万象城", "浙江/宁波/万象城"])
    assert.equal((await create(path)).status, 201, path);
  assert.equal((await list("")).folders.length, 3);
  assert.equal((await create("浙江/杭州/万象城")).status, 409);
  assert.equal((await create("浙江/待归类")).status, 400);
  assert.equal((await create("浙江/温州/项目")).status, 404);
  const a = (await list("浙江/杭州/万象城")).storage;
  const b = (await list("浙江/宁波/万象城")).storage;
  assert.notEqual(a, b);
  for (const [room, body] of [[a, "杭州"], [b, "宁波"]])
    assert.equal((await request("/api/file?key=" + room + "/报告.txt", "PUT", body)).status, 201);
  assert.equal(await (await request("/api/file?key=" + a + "/报告.txt")).text(), "杭州");
  assert.equal((await request("/api/file?key=" + a + "/报告.txt", "DELETE")).status, 200);
  assert.equal(await (await request("/api/file?key=" + b + "/报告.txt")).text(), "宁波");
  assert.deepEqual((await list("浙江")).folders.sort(), ["宁波", "杭州"]);
  assert.equal((await request("/api/file?key=浙江/报告.txt", "PUT", "x")).status, 400);
  assert.equal((await request("/api/uploads", "POST", JSON.stringify({
    key: "浙江/报告", originalSize: 20_000_001, packedSize: 1,
  }))).status, 400);
  assert.equal((await request("/api/folder?key=浙江", "DELETE")).status, 400);
  assert.equal((await request("/api/folder", "POST", JSON.stringify({ key: b + "/图纸" }))).status, 201);
});

test("concurrent catalog edits never overwrite a successful edit", async () => {
  const { create, list } = await fixture();
  await create("广东");
  const cities = ["广州", "佛山"];
  const replies = await Promise.all(cities.map(city => create("广东/" + city)));
  for (const [i, response] of replies.entries()) {
    if (response.status === 409) assert.equal((await create("广东/" + cities[i])).status, 201);
    else assert.equal(response.status, 201);
  }
  assert.deepEqual(new Set((await list("广东")).folders), new Set(cities));
});

test("moving a project preserves its compressed file blocks and rejects name conflicts", async () => {
  const { create, list, bucket, request } = await fixture();
  const key = "广东/中心/资料.bin", blockId = "a".repeat(32);
  await bucket.put("files/" + key, "", { customMetadata: { blockId, parts: "1", originalSize: "25000000" } });
  await bucket.put("blocks/" + blockId + "/00000000", "same-block");
  await create("广东/待归类/中心", "广州");
  await create("广东/佛山");
  await create("广东/佛山/中心");
  assert.equal((await create("广东/广州/中心", "佛山")).status, 409);
  assert.equal((await create("广东/广州/中心", "深圳")).status, 201);
  assert.equal((await list("广东/深圳/中心")).storage, "广东/中心");
  assert.equal((await list("广东/中心", true)).redirect, "广东/深圳/中心");
  const response = await request("/api/file?key=" + key);
  assert.equal(response.headers.get("Content-Encoding"), "gzip");
  assert.equal(await response.text(), "same-block");
});

test("physical city folders and provincial material stay distinct and old file links resolve", async () => {
  const { bucket, request, list, create } = await fixture();
  const file = "山东省/泰安市/示例广场/报告.txt";
  await bucket.put("files/" + file, "report");
  await bucket.put("files/山东省/省级资料/周报/一月.txt", "monthly");
  await bucket.put("redirects/旧选址", JSON.stringify({ "": "山东省", "示例": "山东省/泰安市/示例广场" }));
  await bucket.put("catalog/山东省", JSON.stringify({ cities: ["泰安市"], shared: "省级资料",
    projects: [{ name: "示例广场", city: "泰安市", folder: "泰安市/示例广场" }] }));
  assert.deepEqual((await list("山东省")).folders, ["泰安市"]);
  assert.equal((await list("山东省")).sharedFolder, "省级资料");
  assert.equal((await list("山东省/省级资料/周报")).shared, true);
  assert.equal((await list("旧选址/示例", true)).redirect, "山东省/泰安市/示例广场");
  assert.equal(await (await request("/api/file?key=旧选址/示例/报告.txt")).text(), "report");
  assert.equal((await request("/api/folder?key=山东省/泰安市/示例广场", "DELETE")).status, 404);
  assert.equal((await request("/api/file?key=旧选址/示例/报告.txt", "DELETE")).status, 409);
  assert.equal((await create("山东省/待归类/泰安市", "临沂市")).status, 409);
  assert.equal((await create("山东省/待归类/省级资料", "临沂市")).status, 409);
  assert.equal((await create("山东省/泰安市/示例广场", "济南市")).status, 201);
  assert.equal((await list("旧选址/示例", true)).redirect, "山东省/济南市/示例广场");
});

test("multipart finalization rechecks folder conflicts", async () => {
  const { create, list, request } = await fixture();
  await create("北京"); await create("北京/北京市"); await create("北京/北京市/测试");
  const room = (await list("北京/北京市/测试")).storage;
  const key = room + "/图纸";
  const start = await request("/api/uploads", "POST", JSON.stringify({ key, originalSize: 20_000_001, packedSize: 3 }));
  const { id } = await start.json();
  assert.equal((await request("/api/part?id=" + id + "&i=0", "PUT", "abc")).status, 201);
  assert.equal((await request("/api/folder", "POST", JSON.stringify({ key }))).status, 201);
  assert.equal((await request("/api/finish?id=" + id, "POST", "{}")).status, 409);
  assert.equal((await request("/api/file?key=" + key)).status, 404);
});
