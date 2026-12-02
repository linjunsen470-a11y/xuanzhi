export const page = `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>菌山集 · 选址资料室</title><link rel="stylesheet" href="/app.css"><script type="module" src="/app.js"></script>
<header><strong>菌山集</strong><span>选址资料室</span><button id="logout" hidden>退出</button></header>
<main><section id="login" hidden><h1>登录资料室</h1><form id="signin"><label>账号名<input name="name" required autocomplete="username" autofocus></label><label>密码<input type="password" name="password" required autocomplete="current-password"></label><button class="primary">登录</button></form></section>
<section id="desk" hidden><nav id="crumb" aria-label="目录"></nav><div class="bar"><h1 id="heading">全部资料</h1><label class="primary upload">上传文件<input id="picker" type="file" multiple></label></div><p id="uploads" role="status"></p><ul id="rows"></ul>
<details id="account"><summary>账号设置</summary><form id="change"><h2>修改我的密码</h2><label>当前密码<input name="current" type="password" required autocomplete="current-password"></label><label>新密码<input name="password" type="password" minlength="12" required autocomplete="new-password"></label><button>保存新密码</button></form><form id="newuser" hidden><h2>添加合伙人</h2><label>账号名<input name="name" required autocomplete="off"></label><label>初始密码（至少 12 位）<input name="password" type="password" minlength="12" required autocomplete="new-password"></label><button>创建账号</button></form></details></section><p id="msg" role="status" aria-live="polite"></p></main></html>`;
export const css = `
:root{color-scheme:light;--ink:#19372e;--edge:#d5ddd5;--green:#245840}*{box-sizing:border-box}body{margin:0;background:#f6f7f2;color:var(--ink);font:16px/1.55 "Source Sans 3","PingFang SC","Microsoft YaHei",sans-serif}header{display:flex;align-items:center;gap:18px;background:#183d30;color:#fff;padding:18px max(5%,calc((100vw - 960px)/2));white-space:nowrap}header strong{font:700 26px Georgia,serif;letter-spacing:.16em}header span{font-size:14px;color:#d5e3da}header button{margin-left:auto}main{width:min(90%,960px);margin:42px auto}h1{margin:0;font-size:clamp(24px,4vw,38px);line-height:1.25;letter-spacing:-.04em}h2{font-size:17px}#login{margin:10vh auto 0;max-width:410px;padding:36px;border:1px solid var(--edge);border-radius:12px;background:white}form{display:grid;gap:16px;margin-top:24px}label{display:grid;gap:6px;font-size:14px}input:not([type=file]){min-width:0;width:100%;padding:11px;border:1px solid #9dab9f;border-radius:6px;font:inherit}button,.primary{font:inherit;cursor:pointer;border-radius:6px;padding:8px 13px;background:white;color:var(--ink);border:1px solid var(--edge)}.primary{background:var(--green);color:white;border-color:var(--green)}a{color:var(--green);text-decoration:none}a:hover,a:focus{text-decoration:underline}nav{display:flex;gap:8px;flex-wrap:wrap;font-size:14px;margin-bottom:16px}.bar,.actions{display:flex;align-items:center;gap:12px}.bar{justify-content:space-between}.upload{position:relative;white-space:nowrap;overflow:hidden}.upload input{position:absolute;inset:0;opacity:0;width:100%;cursor:pointer}.upload:focus-within{outline:2px solid var(--ink)}ul{padding:0;background:#fff;border:1px solid var(--edge);border-radius:10px;overflow:hidden}li{display:flex;align-items:center;gap:14px;padding:15px 18px;border-bottom:1px solid var(--edge)}li:last-child{border:0}.tag{min-width:42px;font-size:11px;color:#596d5f;letter-spacing:.03em}.file{flex:1;min-width:0;word-break:break-word}.file a{font-weight:600}.meta{display:block;color:#56695f;font-size:12px}.actions{gap:9px;font-size:13px}.actions button{padding:6px;color:#78483d}details{margin-top:26px}summary{cursor:pointer}details form{max-width:370px}#msg,#uploads{white-space:pre-line}#msg{color:#7c432c}[hidden]{display:none!important}@media(max-width:600px){main{width:94%;margin-top:24px}li{gap:7px;padding:12px 9px}.tag{min-width:26px;font-size:10px}.actions{gap:6px}#login{padding:26px}.bar{align-items:flex-start}}
`;
function browserApp() {
  const $ = (id) => document.getElementById(id),
    login = $("login"),
    desk = $("desk"),
    msg = $("msg"),
    rows = $("rows");
  const MAX = 20_000_000;
  let view = 0,
    uploadBusy = false;
  const element = (tag, text) => {
    const el = document.createElement(tag);
    el.textContent = text;
    return el;
  };
  const fileUrl = (key, download = false) =>
    "/api/file?" +
    new URLSearchParams(download ? { key, download: "1" } : { key });
  const folderUrl = (path) => "#" + encodeURIComponent(path);
  const dir = () => decodeURIComponent(location.hash.slice(1));
  function link(text, href) {
    const a = element("a", text);
    a.href = href;
    return a;
  }
  function signedOut() {
    login.hidden = false;
    desk.hidden = true;
    $("logout").hidden = true;
    rows.replaceChildren();
  }
  async function api(url, opts) {
    const r = await fetch(url, opts);
    let j;
    try {
      j = await r.json();
    } catch {
      throw Error("网络连接失败，请重试");
    }
    if (!r.ok) {
      if (r.status === 401) signedOut();
      throw Error(j.error || "操作失败");
    }
    return j;
  }
  const post = (url, obj) =>
    api(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(obj),
    });
  function guard(fn) {
    return async (e) => {
      try {
        msg.textContent = "";
        await fn(e);
      } catch (err) {
        msg.textContent = err.message;
      }
    };
  }
  function connectForm(id, url, after) {
    $(id).onsubmit = guard(async (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      await post(url, Object.fromEntries(new FormData(form)));
      form.reset();
      await after();
    });
  }
  async function openDesk() {
    const me = await api("/api/me");
    login.hidden = true;
    desk.hidden = false;
    $("logout").hidden = false;
    $("newuser").hidden = !me.admin;
    await refresh();
  }
  async function refresh() {
    const gen = ++view,
      path = dir(),
      crumb = $("crumb");
    crumb.replaceChildren(link("全部资料", folderUrl("")));
    let at = "";
    for (const part of path.split("/").filter(Boolean)) {
      at += (at ? "/" : "") + part;
      crumb.append(" / ", link(part, folderUrl(at)));
    }
    $("heading").textContent = path.split("/").pop() || "全部资料";
    const folders = new Set(),
      files = [];
    let cursor = "";
    do {
      const j = await api(
        "/api/list?" + new URLSearchParams({ dir: path, cursor }),
      );
      if (gen !== view) return;
      for (const d of j.folders) folders.add(d);
      files.push(...j.files);
      cursor = j.cursor;
    } while (cursor);
    rows.replaceChildren();
    const sort = (a, b) => a.localeCompare(b, "zh-CN");
    const full = (n) => (path ? path + "/" : "") + n;
    for (const name of [...folders].sort(sort)) {
      const li = element("li", "");
      const tag = element("span", "目录");
      tag.className = "tag";
      li.append(tag, link(name, folderUrl(full(name))));
      rows.append(li);
    }
    for (const f of files.sort((a, b) => sort(a.name, b.name))) {
      const key = full(f.name),
        li = element("li", ""),
        info = element("div", ""),
        actions = element("div", ""),
        tag = element(
          "span",
          f.name.includes(".")
            ? f.name.split(".").pop().toUpperCase().slice(0, 5)
            : "文件",
        );
      tag.className = "tag";
      info.className = "file";
      actions.className = "actions";
      const open = link(f.name, fileUrl(key));
      open.target = "_blank";
      open.rel = "noopener";
      const meta = element(
        "small",
        Intl.NumberFormat("zh-CN", { maximumFractionDigits: 2 }).format(
          f.size / 1e6,
        ) +
          " MB · " +
          new Date(f.date).toLocaleDateString("zh-CN") +
          (f.user ? " · " + f.user : ""),
      );
      meta.className = "meta";
      info.append(open, meta);
      const del = element("button", "删除");
      del.onclick = guard(async () => {
        if (!confirm("删除“" + f.name + "”？")) return;
        await api(fileUrl(key), { method: "DELETE" });
        await refresh();
      });
      actions.append(link("下载", fileUrl(key, true)), del);
      li.append(tag, info, actions);
      rows.append(li);
    }
    if (!files.length && !folders.size)
      rows.append(element("li", "这个目录还没有文件。"));
  }
  connectForm("signin", "/api/login", openDesk);
  connectForm("newuser", "/api/accounts", async () => {
    msg.textContent = "账号已创建，可以登录。";
  });
  connectForm("change", "/api/password", async () => {
    signedOut();
    msg.textContent = "密码已更新，请重新登录。";
  });
  $("logout").onclick = guard(async () => {
    await post("/api/logout", {});
    signedOut();
  });
  window.addEventListener(
    "hashchange",
    guard(async () => {
      if (!desk.hidden) await refresh();
    }),
  );
  $("picker").onchange = guard(async (e) => {
    if (uploadBusy) return;
    const picker = e.target,
      files = [...picker.files],
      path = dir(),
      errors = [];
    uploadBusy = true;
    picker.disabled = true;
    try {
      for (const f of files) {
        const key = (path ? path + "/" : "") + f.name;
        try {
          if (f.size <= MAX) {
            $("uploads").textContent = "正在上传 " + f.name;
            await api(fileUrl(key), { method: "PUT", body: f });
          } else {
            $("uploads").textContent = "正在无损压缩 " + f.name;
            if (!window.CompressionStream)
              throw Error("请使用支持压缩的新版浏览器");
            const packed = await new Response(
              f.stream().pipeThrough(new CompressionStream("gzip")),
            ).blob();
            const { id } = await post("/api/uploads", {
              key,
              originalSize: f.size,
              packedSize: packed.size,
            });
            const count = Math.ceil(packed.size / MAX);
            for (let i = 0; i < count; i++) {
              const body = packed.slice(i * MAX, (i + 1) * MAX);
              $("uploads").textContent =
                "上传 " + f.name + "（" + (i + 1) + "/" + count + "）";
              await api("/api/part?" + new URLSearchParams({ id, i }), {
                method: "PUT",
                body,
              });
            }
            await post("/api/finish?id=" + id, {});
          }
        } catch (err) {
          errors.push(f.name + "：" + err.message);
        }
      }
    } finally {
      picker.value = "";
      picker.disabled = false;
      uploadBusy = false;
    }
    $("uploads").textContent =
      "已上传 " +
      (files.length - errors.length) +
      " / " +
      files.length +
      " 个文件。" +
      (errors.length ? "\n" + errors.join("\n") : "");
    await refresh();
  });
  openDesk().catch((err) => {
    signedOut();
    if (err.message !== "请登录") msg.textContent = err.message;
  });
}
export const client = "(" + browserApp.toString() + ")();";
