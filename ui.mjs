export const page = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="菌山集选址资料室，支持目录管理、图片缩略图与视频首帧预览的安全私有资料库。">
<title>菌山集 · 选址资料室</title>
<link rel="stylesheet" href="/app.css">
<script type="module" src="/app.js"></script>
</head>
<body>
<section id="login" class="auth-screen" hidden>
  <div class="auth-card">
    <div class="auth-brand">
      <div class="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" width="32" height="32" fill="none">
          <rect width="32" height="32" rx="9" fill="#0B57D0"/>
          <path d="M6.5 11.5C6.5 10.12 7.62 9 9 9h4.6c.56 0 1.1.24 1.48.66l1.16 1.34H23c1.38 0 2.5 1.12 2.5 2.5v7.5c0 1.38-1.12 2.5-2.5 2.5H9c-1.38 0-2.5-1.12-2.5-2.5v-9.5Z" fill="#C2E7FF"/>
          <path d="M10.5 20.5 14.8 14.8l3.2 4 2.1-2.5 2.9 4.2H10.5Z" fill="#0B57D0"/>
        </svg>
      </div>
      <div>
        <h1 class="auth-title">菌山集 · 选址资料室</h1>
        <p class="auth-sub">请输入共享账号密码以浏览和管理选址资料</p>
      </div>
    </div>
    <form id="signin" class="auth-form">
      <label class="field">
        <span>账号名</span>
        <input id="login-name" name="name" required autocomplete="username" placeholder="请输入账号名" autofocus>
      </label>
      <label class="field">
        <span>密码</span>
        <input id="login-pass" type="password" name="password" required autocomplete="current-password" placeholder="请输入密码">
      </label>
      <p id="login-err" class="inline-err" role="alert" hidden></p>
      <button id="login-submit" class="btn btn-primary btn-block" type="submit">登录资料室</button>
    </form>
  </div>
</section>

<div id="desk" class="app" hidden>
  <header class="topbar">
    <div class="topbar-left">
      <button id="menu-btn" class="icon-btn mobile-only" type="button" aria-label="打开导航菜单" aria-expanded="false">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
      <a id="brand" class="brand" href="#">
        <span class="brand-mark brand-mark-sm" aria-hidden="true">
          <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
            <rect width="32" height="32" rx="8" fill="#0B57D0"/>
            <path d="M6.5 11.5C6.5 10.12 7.62 9 9 9h4.6c.56 0 1.1.24 1.48.66l1.16 1.34H23c1.38 0 2.5 1.12 2.5 2.5v7.5c0 1.38-1.12 2.5-2.5 2.5H9c-1.38 0-2.5-1.12-2.5-2.5v-9.5Z" fill="#C2E7FF"/>
            <path d="M10.5 20.5 14.8 14.8l3.2 4 2.1-2.5 2.9 4.2H10.5Z" fill="#0B57D0"/>
          </svg>
        </span>
        <span class="brand-text">
          <strong>菌山集</strong>
          <small>选址资料室</small>
        </span>
      </a>
    </div>
    <div class="search-wrap" role="search">
      <svg class="search-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <input id="search" type="search" placeholder="在当前目录中搜索文件夹或文件" aria-label="搜索当前目录" autocomplete="off">
      <button id="search-clear" class="icon-btn icon-btn-sm" type="button" aria-label="清除搜索" hidden>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>
    </div>
    <div class="topbar-right">
      <button id="logout" class="btn btn-ghost" type="button">
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
        <span>退出</span>
      </button>
    </div>
  </header>

  <div class="shell">
    <div id="scrim" class="scrim" hidden></div>
    <aside id="sidebar" class="sidebar" aria-label="资料库导航">
      <div class="new-wrap">
        <button id="new-btn" class="new-fab" type="button" aria-haspopup="menu" aria-expanded="false">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
          <span>新建</span>
        </button>
        <div id="new-menu" class="popover-menu" role="menu" hidden>
          <button id="act-folder" class="menu-item" type="button" role="menuitem">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/></svg>
            <span>新建文件夹</span>
          </button>
          <button id="act-upload" class="menu-item" type="button" role="menuitem">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            <span>上传文件</span>
          </button>
        </div>
      </div>

      <nav class="side-nav" aria-label="主目录">
        <a id="nav-root" class="side-link is-active" href="#">
          <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M10 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-8l-2-2Z"/></svg>
          <span>全部资料</span>
        </a>
      </nav>

      <div class="side-footer">
        <div class="side-stats">
          <div class="side-stats-label">当前目录概况</div>
          <div id="dir-stats" class="side-stats-val">加载中…</div>
          <div class="side-stats-hint">进入商场项目后可上传资料，超 20 MB 文件自动无损压缩分片。</div>
        </div>
      </div>
    </aside>

    <main id="sheet" class="sheet">
      <input id="picker" type="file" multiple hidden>
      <div id="dropzone" class="dropzone" hidden aria-hidden="true">
        <div class="dropzone-box">
          <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
          <p id="dropzone-text">松开即可上传到当前目录</p>
        </div>
      </div>

      <div class="toolbar">
        <nav id="crumb" class="crumb" aria-label="当前路径"></nav>
        <div class="toolbar-actions">
          <a id="province-shared" class="btn btn-tonal" hidden>省级资料</a>
          <button id="assign-city" class="btn btn-tonal" type="button" hidden>归入城市</button>
          <button id="tb-folder" class="btn btn-tonal" type="button" title="在当前目录新建文件夹">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/></svg>
            <span>新建文件夹</span>
          </button>
          <button id="tb-upload" class="btn btn-primary" type="button" title="上传文件到当前目录">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            <span>上传</span>
          </button>
          <select id="sort" class="select" aria-label="排序方式">
            <option value="name">按名称</option>
            <option value="date">按最新上传</option>
            <option value="size">按文件大小</option>
          </select>
          <div class="view-toggle" role="group" aria-label="视图切换">
            <button id="view-grid" class="seg-btn" type="button" aria-label="网格视图" aria-pressed="true" title="网格视图">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
            </button>
            <button id="view-list" class="seg-btn" type="button" aria-label="列表视图" aria-pressed="false" title="列表视图">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>
            </button>
          </div>
        </div>
      </div>

      <div id="msg-bar" class="msg-bar" role="alert" hidden>
        <span id="msg"></span>
        <button id="msg-close" class="icon-btn icon-btn-sm" type="button" aria-label="关闭提示">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </div>

      <div id="content" class="content"></div>
    </main>
  </div>
</div>

<div id="upload-tray" class="upload-tray" hidden aria-live="polite">
  <div class="tray-head">
    <strong id="tray-title">正在上传</strong>
    <div class="tray-controls">
      <button id="tray-toggle" class="icon-btn icon-btn-sm" type="button" aria-label="折叠上传列表">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>
      </button>
      <button id="tray-close" class="icon-btn icon-btn-sm" type="button" aria-label="关闭上传面板">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>
    </div>
  </div>
  <ul id="tray-list" class="tray-list"></ul>
</div>

<dialog id="folder-dialog" class="modal" aria-labelledby="folder-dialog-title">
  <form id="folder-form" class="modal-body" method="dialog">
    <h2 id="folder-dialog-title" class="modal-title">新建文件夹</h2>
    <label class="field">
      <span id="folder-label">文件夹名称</span>
      <input id="folder-name" name="name" required maxlength="120" autocomplete="off" placeholder="例如：西溪地块、航拍视频">
    </label>
    <p id="folder-err" class="inline-err" role="alert" hidden></p>
    <div class="modal-actions">
      <button id="folder-cancel" class="btn btn-ghost" type="button">取消</button>
      <button id="folder-submit" class="btn btn-primary" type="submit">创建</button>
    </div>
  </form>
</dialog>

<dialog id="confirm-dialog" class="modal" aria-labelledby="confirm-title">
  <div class="modal-body">
    <h2 id="confirm-title" class="modal-title">确认删除</h2>
    <p id="confirm-desc" class="modal-desc"></p>
    <div class="modal-actions">
      <button id="confirm-cancel" class="btn btn-ghost" type="button">取消</button>
      <button id="confirm-ok" class="btn btn-danger" type="button">删除</button>
    </div>
  </div>
</dialog>

<dialog id="preview-dialog" class="lightbox" aria-labelledby="pv-title">
  <div class="lb-bar">
    <div class="lb-info">
      <span id="pv-icon" class="lb-icon" aria-hidden="true"></span>
      <div class="lb-titles">
        <h2 id="pv-title" class="lb-title"></h2>
        <span id="pv-meta" class="lb-meta"></span>
      </div>
    </div>
    <div class="lb-actions">
      <a id="pv-open" class="lb-btn" target="_blank" rel="noopener">新窗口打开</a>
      <a id="pv-dl" class="lb-btn">下载</a>
      <button id="pv-del" class="lb-btn lb-btn-danger" type="button">删除</button>
      <button id="pv-close" class="lb-icon-btn" type="button" aria-label="关闭预览">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>
    </div>
  </div>
  <div class="lb-body">
    <button id="pv-prev" class="lb-nav lb-prev" type="button" aria-label="上一个文件">
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
    </button>
    <div id="pv-stage" class="lb-stage"></div>
    <button id="pv-next" class="lb-nav lb-next" type="button" aria-label="下一个文件">
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
    </button>
  </div>
</dialog>

<div id="toast" class="toast" role="status" aria-live="polite" hidden></div>
</body>
</html>`;

export const css = `
:root {
  color-scheme: light;
  --bg-shell: #f8fafd;
  --bg-surface: #ffffff;
  --bg-card: #f0f4f9;
  --bg-card-hover: #e5ebf3;
  --bg-search: #e9eef6;
  --bg-active: #c2e7ff;
  --bg-active-soft: #edf2fa;
  --ink: #1f1f1f;
  --ink-muted: #5f6368;
  --ink-subtle: #747775;
  --border: #e1e5ea;
  --border-strong: #c4c7c5;
  --primary: #0b57d0;
  --primary-hover: #0842a0;
  --primary-text: #ffffff;
  --danger: #b3261e;
  --danger-bg: #fce8e6;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, .08), 0 1px 3px 1px rgba(0, 0, 0, .05);
  --shadow-md: 0 2px 6px 2px rgba(0, 0, 0, .12), 0 1px 2px rgba(0, 0, 0, .16);
  --shadow-lg: 0 8px 24px rgba(0, 0, 0, .16);
  --topbar-h: 64px;
  --sidebar-w: 248px;
  --font: "PingFang SC", "HarmonyOS Sans SC", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

*, *::before, *::after { box-sizing: border-box; }
html, body { height: 100%; margin: 0; }
body {
  background: var(--bg-shell);
  color: var(--ink);
  font: 14px/1.5 var(--font);
  -webkit-font-smoothing: antialiased;
}
[hidden] { display: none !important; }
a { color: inherit; text-decoration: none; }
button, input, select { font: inherit; color: inherit; }
button { cursor: pointer; }

:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: 2px;
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  padding: 0 16px;
  border-radius: 999px;
  border: 1px solid transparent;
  font-size: 13.5px;
  font-weight: 500;
  white-space: nowrap;
  transition: background-color .15s ease, box-shadow .15s ease, border-color .15s ease;
}
.btn-primary {
  background: var(--primary);
  color: var(--primary-text);
}
.btn-primary:hover { background: var(--primary-hover); box-shadow: var(--shadow-sm); }
.btn-primary:disabled { opacity: .6; cursor: not-allowed; box-shadow: none; }
.btn-tonal {
  background: var(--bg-card);
  color: var(--ink);
}
.btn-tonal:hover { background: var(--bg-card-hover); }
.btn-ghost {
  background: transparent;
  color: var(--ink-muted);
}
.btn-ghost:hover { background: rgba(31, 31, 31, .06); color: var(--ink); }
.btn-danger {
  background: var(--danger);
  color: #fff;
}
.btn-danger:hover { background: #8c1d18; }
.btn-block { width: 100%; height: 42px; font-size: 15px; }

.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--ink-muted);
  transition: background-color .15s ease, color .15s ease;
}
.icon-btn:hover { background: rgba(31, 31, 31, .08); color: var(--ink); }
.icon-btn-sm { width: 30px; height: 30px; }
.icon-btn-danger:hover { background: var(--danger-bg); color: var(--danger); }

/* Auth Screen */
.auth-screen {
  min-height: 100dvh;
  display: grid;
  place-items: center;
  padding: 24px;
}
.auth-card {
  width: min(100%, 416px);
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  padding: 36px 32px 32px;
  box-shadow: var(--shadow-sm);
}
.auth-brand {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 28px;
}
.auth-title {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -.01em;
}
.auth-sub {
  margin: 4px 0 0;
  font-size: 13px;
  color: var(--ink-muted);
}
.auth-form {
  display: grid;
  gap: 18px;
}
.field {
  display: grid;
  gap: 6px;
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-muted);
}
.field input {
  width: 100%;
  height: 44px;
  padding: 0 14px;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  background: var(--bg-surface);
  color: var(--ink);
  font-size: 14.5px;
  transition: border-color .15s ease, box-shadow .15s ease;
}
.field input:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(11, 87, 208, .16);
}
.inline-err {
  margin: 0;
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  background: var(--danger-bg);
  color: var(--danger);
  font-size: 13px;
}

/* App Shell (Google Drive M3 Layout) */
.app {
  display: flex;
  flex-direction: column;
  height: 100dvh;
  overflow: hidden;
}
.topbar {
  height: var(--topbar-h);
  flex: none;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 0 18px 0 14px;
  background: var(--bg-shell);
}
.topbar-left {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: calc(var(--sidebar-w) - 18px);
}
.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 4px 8px;
  border-radius: var(--radius-md);
}
.brand:hover { background: rgba(31, 31, 31, .05); }
.brand-mark { display: inline-flex; flex: none; }
.brand-text { display: flex; align-items: baseline; gap: 7px; }
.brand-text strong { font-size: 19px; font-weight: 600; letter-spacing: .04em; color: var(--ink); }
.brand-text small { font-size: 12.5px; color: var(--ink-muted); font-weight: 500; }

.search-wrap {
  flex: 1;
  max-width: 680px;
  height: 46px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 10px 0 16px;
  border-radius: 999px;
  background: var(--bg-search);
  border: 1px solid transparent;
  transition: background-color .15s ease, box-shadow .15s ease, border-color .15s ease;
}
.search-wrap:focus-within {
  background: var(--bg-surface);
  border-color: var(--border);
  box-shadow: var(--shadow-sm);
}
.search-icon { color: var(--ink-muted); flex: none; }
.search-wrap input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: 0;
  background: transparent;
  font-size: 14.5px;
  color: var(--ink);
}
.search-wrap input:focus { outline: none; }
.search-wrap input::-webkit-search-cancel-button { -webkit-appearance: none; }

.topbar-right {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 6px;
}

.shell {
  flex: 1;
  min-height: 0;
  display: flex;
  padding: 0 16px 14px 0;
}

/* Sidebar */
.sidebar {
  width: var(--sidebar-w);
  flex: none;
  display: flex;
  flex-direction: column;
  padding: 6px 14px 12px 14px;
  background: var(--bg-shell);
}
.new-wrap {
  position: relative;
  margin-bottom: 16px;
}
.new-fab {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  height: 52px;
  padding: 0 22px 0 18px;
  border: 0;
  border-radius: var(--radius-lg);
  background: var(--bg-surface);
  color: var(--ink);
  font-size: 14.5px;
  font-weight: 500;
  box-shadow: var(--shadow-sm);
  transition: background-color .15s ease, box-shadow .18s ease;
}
.new-fab:hover {
  background: var(--bg-active-soft);
  box-shadow: var(--shadow-md);
}
.popover-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  min-width: 210px;
  padding: 6px 0;
  border-radius: var(--radius-md);
  background: var(--bg-surface);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-lg);
  z-index: 30;
}
.menu-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  border: 0;
  background: transparent;
  font-size: 14px;
  color: var(--ink);
  text-align: left;
  transition: background-color .12s ease;
}
.menu-item:hover { background: var(--bg-card); }
.menu-item svg { color: var(--ink-muted); flex: none; }

.side-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.side-link {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 38px;
  padding: 0 16px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 500;
  color: var(--ink);
  transition: background-color .15s ease;
}
.side-link:hover { background: rgba(31, 31, 31, .06); }
.side-link.is-active {
  background: var(--bg-active);
  color: #001d35;
}
.side-link svg { color: var(--ink-muted); flex: none; }
.side-link.is-active svg { color: #001d35; }

.side-footer {
  margin-top: auto;
  padding-top: 16px;
}
.side-stats {
  padding: 14px 14px;
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, .65);
  border: 1px solid var(--border);
}
.side-stats-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--ink-muted);
  margin-bottom: 4px;
}
.side-stats-val {
  font-size: 13px;
  font-weight: 500;
  color: var(--ink);
}
.side-stats-hint {
  margin-top: 8px;
  font-size: 12px;
  line-height: 1.45;
  color: var(--ink-subtle);
}

/* Main White Sheet */
.sheet {
  position: relative;
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  background: var(--bg-surface);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border);
  overflow: hidden;
}

.toolbar {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 20px 12px;
  border-bottom: 1px solid var(--border);
  flex-wrap: wrap;
}
.crumb {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 2px;
  min-width: 0;
}
.crumb-link {
  display: inline-flex;
  align-items: center;
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 17px;
  font-weight: 400;
  color: var(--ink-muted);
  transition: background-color .15s ease, color .15s ease;
  max-width: 240px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.crumb-link:hover { background: var(--bg-card); color: var(--ink); }
.crumb-current {
  margin: 0;
  padding: 5px 10px;
  font-size: 20px;
  font-weight: 500;
  color: var(--ink);
  max-width: 340px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.crumb-sep {
  color: var(--ink-subtle);
  display: inline-flex;
  align-items: center;
}

.toolbar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.select {
  height: 36px;
  padding: 0 10px 0 14px;
  border-radius: 999px;
  border: 1px solid var(--border-strong);
  background: var(--bg-surface);
  font-size: 13px;
  color: var(--ink);
  cursor: pointer;
}
.select:hover { background: var(--bg-card); }

.view-toggle {
  display: inline-flex;
  border: 1px solid var(--border-strong);
  border-radius: 999px;
  overflow: hidden;
  height: 36px;
}
.seg-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 100%;
  border: 0;
  background: var(--bg-surface);
  color: var(--ink-muted);
  transition: background-color .15s ease, color .15s ease;
}
.seg-btn + .seg-btn { border-left: 1px solid var(--border-strong); }
.seg-btn:hover { background: var(--bg-card); color: var(--ink); }
.seg-btn[aria-pressed="true"] {
  background: var(--bg-active);
  color: #001d35;
}

.msg-bar {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 12px 20px 0;
  padding: 10px 12px 10px 16px;
  border-radius: var(--radius-md);
  background: var(--danger-bg);
  color: var(--danger);
  font-size: 13.5px;
}

/* Scrollable Workspace Content */
.content {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 18px 20px 36px;
  scroll-padding-top: 16px;
}
.sec-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 12px;
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-muted);
}
.sec-count {
  font-weight: 500;
  color: var(--ink-subtle);
}
.sec-block + .sec-block { margin-top: 26px; }

/* Folder Grid (Google Drive M3 Folder Pills) */
.folder-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
}
.folder-card {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 52px;
  padding: 0 10px 0 14px;
  border-radius: var(--radius-md);
  background: var(--bg-card);
  border: 1px solid transparent;
  cursor: pointer;
  transition: background-color .15s ease, border-color .15s ease;
  min-width: 0;
}
.folder-card:hover { background: var(--bg-card-hover); }
.folder-card:focus-within { border-color: var(--primary); }
.folder-link {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  height: 100%;
}
.folder-link:focus-visible { outline: none; }
.folder-name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  font-weight: 500;
  color: var(--ink);
}
.card-act {
  opacity: 0;
  flex: none;
  transition: opacity .15s ease, background-color .15s ease;
}
.folder-card:hover .card-act,
.folder-card:focus-within .card-act,
.file-card:hover .card-act,
.file-card:focus-within .card-act,
.list-row:hover .card-act,
.list-row:focus-within .card-act { opacity: 1; }

/* File Grid (Google Drive M3 Preview Cards) */
.file-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(228px, 1fr));
  gap: 16px;
}
.file-card {
  display: flex;
  flex-direction: column;
  background: var(--bg-card);
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  padding: 8px;
  cursor: pointer;
  transition: background-color .15s ease, box-shadow .15s ease, border-color .15s ease;
  min-width: 0;
}
.file-card:hover {
  background: var(--bg-card-hover);
}
.file-card:focus-within { border-color: var(--primary); }

.file-card-head {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 2px 6px 4px;
  min-width: 0;
}
.file-card-title {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 13.5px;
  font-weight: 500;
  color: var(--ink);
}
.file-card-btns {
  display: flex;
  align-items: center;
  gap: 2px;
  flex: none;
}

.thumb-box {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: var(--radius-sm);
  background: var(--bg-surface);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(0, 0, 0, .05);
}
.thumb-box.is-media { background: #14181f; }
.thumb-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  opacity: 0;
  transition: opacity .22s ease;
}
.thumb-img.is-ready { opacity: 1; }
.thumb-fallback {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: var(--ink-muted);
  padding: 12px;
}
.thumb-ext {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: .04em;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--bg-card);
  color: var(--ink-muted);
}
.play-badge {
  position: absolute;
  inset: 0;
  margin: auto;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(15, 23, 42, .68);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(4px);
  box-shadow: 0 2px 10px rgba(0, 0, 0, .28);
  pointer-events: none;
  transition: transform .18s ease, background-color .18s ease;
}
.file-card:hover .play-badge {
  transform: scale(1.06);
  background: rgba(11, 87, 208, .88);
}
.dur-badge {
  position: absolute;
  right: 8px;
  bottom: 8px;
  padding: 2px 7px;
  border-radius: 6px;
  background: rgba(15, 23, 42, .76);
  color: #fff;
  font-size: 11px;
  font-weight: 500;
  pointer-events: none;
}
.thumb-shimmer {
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, #1d2330 25%, #2a3242 50%, #1d2330 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite linear;
}
@keyframes shimmer {
  from { background-position: 200% 0; }
  to { background-position: -200% 0; }
}

.file-card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 4px 2px;
  font-size: 12px;
  color: var(--ink-muted);
}

/* List View */
.list-wrap {
  width: 100%;
  border-collapse: collapse;
}
.list-head, .list-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 132px 104px 100px;
  align-items: center;
  gap: 12px;
  padding: 0 12px;
}
.list-head {
  height: 38px;
  border-bottom: 1px solid var(--border);
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ink-muted);
}
.list-row {
  min-height: 54px;
  border-bottom: 1px solid #eef1f5;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: background-color .12s ease;
}
.list-row:hover { background: var(--bg-card); }
.list-name-cell {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding: 7px 0;
}
.list-thumb {
  position: relative;
  width: 38px;
  height: 38px;
  border-radius: 6px;
  flex: none;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-card);
}
.list-thumb.is-media { background: #14181f; }
.list-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.list-play-dot {
  position: absolute;
  inset: 0;
  margin: auto;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: rgba(15, 23, 42, .72);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}
.list-title {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 500;
  color: var(--ink);
}
.list-meta {
  font-size: 13px;
  color: var(--ink-muted);
  white-space: nowrap;
}
.list-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 2px;
}

/* Icons Color Semantics (Google Drive Palette) */
.ic { display: inline-flex; align-items: center; justify-content: center; flex: none; }
.ic-folder { color: #5f6368; }
.ic-image { color: #d93025; }
.ic-video { color: #d93025; }
.ic-pdf { color: #ea4335; }
.ic-audio { color: #9334e6; }
.ic-text { color: #1a73e8; }
.ic-file { color: #5f6368; }

/* Empty State & Skeleton */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 68px 20px;
  color: var(--ink-muted);
}
.empty-art {
  width: 88px;
  height: 88px;
  border-radius: 50%;
  background: var(--bg-card);
  color: var(--primary);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 18px;
}
.empty-state h2 {
  margin: 0 0 6px;
  font-size: 17px;
  font-weight: 500;
  color: var(--ink);
}
.empty-state p {
  margin: 0 0 22px;
  font-size: 13.5px;
  max-width: 340px;
}
.empty-actions { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; }

.skel-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(228px, 1fr));
  gap: 16px;
}
.skel-card {
  height: 182px;
  border-radius: var(--radius-md);
  background: linear-gradient(110deg, #f0f4f9 25%, #e5ebf3 50%, #f0f4f9 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite linear;
}

/* Dropzone Overlay */
.dropzone {
  position: absolute;
  inset: 10px;
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-lg);
  background: rgba(237, 242, 250, .92);
  border: 2px dashed var(--primary);
  backdrop-filter: blur(2px);
  pointer-events: none;
}
.dropzone-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  color: var(--primary);
  font-size: 16px;
  font-weight: 500;
}
.dropzone-box p { margin: 0; }

/* Upload Tray (Bottom Right) */
.upload-tray {
  position: fixed;
  right: 24px;
  bottom: 20px;
  width: min(360px, calc(100vw - 32px));
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg) var(--radius-lg) 12px 12px;
  box-shadow: var(--shadow-lg);
  z-index: 50;
  overflow: hidden;
}
.tray-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 10px 10px 16px;
  background: #f0f4f9;
  border-bottom: 1px solid var(--border);
  font-size: 13.5px;
}
.tray-controls { display: flex; gap: 2px; }
.tray-list {
  list-style: none;
  margin: 0;
  padding: 0;
  max-height: 240px;
  overflow-y: auto;
}
.tray-item {
  padding: 10px 16px;
  border-bottom: 1px solid #f0f2f5;
  display: grid;
  gap: 4px;
}
.tray-item:last-child { border-bottom: 0; }
.tray-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.tray-name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 13px;
  font-weight: 500;
}
.tray-state { font-size: 12px; color: var(--ink-muted); flex: none; }
.tray-state.is-ok { color: #137333; }
.tray-state.is-err { color: var(--danger); }
.tray-bar {
  height: 3px;
  border-radius: 99px;
  background: #e1e5ea;
  overflow: hidden;
}
.tray-fill {
  height: 100%;
  width: 35%;
  background: var(--primary);
  border-radius: 99px;
  animation: progress-slide 1.2s infinite ease-in-out;
}
@keyframes progress-slide {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(320%); }
}

/* Native Dialog Modals */
.modal {
  padding: 0;
  border: 0;
  border-radius: var(--radius-xl);
  width: min(400px, calc(100vw - 32px));
  background: var(--bg-surface);
  color: var(--ink);
  box-shadow: var(--shadow-lg);
}
.modal::backdrop {
  background: rgba(15, 23, 42, .42);
  backdrop-filter: blur(2px);
}
.modal-body {
  padding: 24px 24px 20px;
  display: grid;
  gap: 16px;
}
.modal-title {
  margin: 0;
  font-size: 19px;
  font-weight: 500;
}
.modal-desc {
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--ink-muted);
  word-break: break-word;
}
.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 4px;
}

/* Preview Lightbox (Google Drive Dark Scrim Viewer) */
.lightbox {
  width: 100vw;
  height: 100dvh;
  max-width: 100vw;
  max-height: 100dvh;
  margin: 0;
  padding: 0;
  border: 0;
  background: rgba(12, 15, 20, .92);
  color: #f1f3f4;
}
.lightbox[open] {
  display: flex;
  flex-direction: column;
}
.lightbox::backdrop { background: rgba(0, 0, 0, .6); }
.lb-bar {
  flex: none;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 0 16px 0 20px;
  background: linear-gradient(180deg, rgba(0, 0, 0, .55), rgba(0, 0, 0, 0));
}
.lb-info {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}
.lb-titles { min-width: 0; }
.lb-title {
  margin: 0;
  font-size: 15px;
  font-weight: 500;
  color: #fff;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.lb-meta { font-size: 12px; color: #bdc1c6; }
.lb-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
}
.lb-btn {
  display: inline-flex;
  align-items: center;
  height: 34px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, .2);
  background: rgba(255, 255, 255, .08);
  color: #fff;
  font-size: 13px;
  transition: background-color .15s ease;
}
.lb-btn:hover { background: rgba(255, 255, 255, .18); }
.lb-btn-danger:hover { background: rgba(179, 38, 30, .85); border-color: transparent; }
.lb-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: #e8eaed;
}
.lb-icon-btn:hover { background: rgba(255, 255, 255, .14); }

.lb-body {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px 68px 28px;
}
.lb-stage {
  max-width: 100%;
  max-height: 100%;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.lb-media {
  max-width: 100%;
  max-height: 100%;
  border-radius: 8px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, .5);
  object-fit: contain;
  background: #000;
}
.lb-text {
  width: min(860px, 100%);
  max-height: 100%;
  margin: 0;
  padding: 24px 28px;
  border-radius: var(--radius-md);
  background: #ffffff;
  color: #1f1f1f;
  font: 14px/1.65 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  overflow: auto;
  white-space: pre-wrap;
  word-break: break-word;
  box-shadow: var(--shadow-lg);
}
.lb-card {
  width: min(440px, 100%);
  padding: 32px 28px;
  border-radius: var(--radius-lg);
  background: #1f242d;
  border: 1px solid rgba(255, 255, 255, .12);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  text-align: center;
}
.lb-card p { margin: 0; font-size: 13.5px; color: #bdc1c6; }
.lb-card audio { width: 100%; margin-top: 6px; }
.lb-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 0;
  background: rgba(255, 255, 255, .12);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color .15s ease;
}
.lb-nav:hover { background: rgba(255, 255, 255, .24); }
.lb-prev { left: 16px; }
.lb-next { right: 16px; }

/* Toast Snackbar */
.toast {
  position: fixed;
  left: 50%;
  bottom: 24px;
  transform: translateX(-50%);
  z-index: 60;
  max-width: calc(100vw - 32px);
  padding: 11px 20px;
  border-radius: 999px;
  background: #303134;
  color: #f8f9fa;
  font-size: 13.5px;
  box-shadow: var(--shadow-md);
}

/* Mobile & Tablet Responsive */
.mobile-only { display: none; }
.scrim {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, .35);
  z-index: 35;
}

@media (hover: none) {
  .card-act { opacity: 1; }
}

@media (max-width: 860px) {
  .mobile-only { display: inline-flex; }
  .topbar { gap: 10px; padding: 0 12px; }
  .topbar-left { min-width: auto; }
  .brand-text small { display: none; }
  .shell { padding: 0; }
  .sheet { border-radius: 0; border-left: 0; border-right: 0; border-bottom: 0; }
  .sidebar {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    z-index: 40;
    width: 268px;
    padding-top: 18px;
    transform: translateX(-100%);
    transition: transform .22s ease;
    box-shadow: var(--shadow-lg);
  }
  .sidebar.is-open { transform: translateX(0); }
  .toolbar { padding: 12px 14px; }
  .content { padding: 14px 14px 32px; }
  .list-head, .list-row { grid-template-columns: minmax(0, 1fr) 82px 76px; }
  .list-col-date { display: none; }
  .lb-body { padding: 12px 12px 24px; }
  .lb-nav { width: 38px; height: 38px; }
  .lb-prev { left: 8px; }
  .lb-next { right: 8px; }
  .lb-btn { padding: 0 10px; font-size: 12.5px; }
}

@media (max-width: 540px) {
  .brand-text strong { font-size: 16px; }
  .search-wrap { height: 40px; padding: 0 8px 0 12px; }
  .folder-grid { grid-template-columns: repeat(auto-fill, minmax(154px, 1fr)); gap: 10px; }
  .file-grid { grid-template-columns: repeat(auto-fill, minmax(156px, 1fr)); gap: 10px; }
  .crumb-current { font-size: 17px; }
  .crumb-link { font-size: 15px; }
  #tb-folder span { display: none; }
  #tb-folder { padding: 0 10px; }
  .lb-bar { padding: 0 10px; }
  #pv-open { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
  }
}
`;

function browserApp() {
  const $ = (id) => document.getElementById(id);
  const SVG_NS = "http://www.w3.org/2000/svg";
  const MAX = 20_000_000;
  const IMG_EXTS = new Set(["png", "jpg", "jpeg", "webp", "gif", "avif"]);
  const VID_EXTS = new Set(["mp4", "m4v", "webm", "mov"]);
  const AUD_EXTS = new Set(["mp3", "m4a", "ogg", "wav"]);
  const TXT_EXTS = new Set(["txt", "md", "csv", "json"]);

  const login = $("login"),
    desk = $("desk"),
    content = $("content"),
    msgBar = $("msg-bar"),
    msg = $("msg"),
    searchInput = $("search"),
    searchClear = $("search-clear"),
    sortSelect = $("sort"),
    sidebar = $("sidebar"),
    scrim = $("scrim"),
    menuBtn = $("menu-btn"),
    newBtn = $("new-btn"),
    newMenu = $("new-menu"),
    picker = $("picker"),
    dropzone = $("dropzone"),
    uploadTray = $("upload-tray"),
    trayTitle = $("tray-title"),
    trayList = $("tray-list"),
    trayToggle = $("tray-toggle"),
    folderDialog = $("folder-dialog"),
    folderForm = $("folder-form"),
    folderNameInput = $("folder-name"),
    folderErr = $("folder-err"),
    confirmDialog = $("confirm-dialog"),
    confirmTitle = $("confirm-title"),
    confirmDesc = $("confirm-desc"),
    confirmOk = $("confirm-ok"),
    previewDialog = $("preview-dialog"),
    pvIcon = $("pv-icon"),
    pvTitle = $("pv-title"),
    pvMeta = $("pv-meta"),
    pvOpen = $("pv-open"),
    pvDl = $("pv-dl"),
    pvDel = $("pv-del"),
    pvStage = $("pv-stage"),
    pvPrev = $("pv-prev"),
    pvNext = $("pv-next"),
    toastEl = $("toast");

  let view = 0,
    uploadBusy = false,
    viewMode = localStorage.getItem("xz_view") === "list" ? "list" : "grid",
    sortMode = localStorage.getItem("xz_sort") || "name",
    activeDir = null,
    assigning = false,
    currentFolders = [],
    currentFiles = [],
    currentThumbs = {},
    toastTimer = null,
    videoQueue = [],
    videoActive = 0,
    videoObserver = null,
    videoDurations = new Map(),
    previewList = [],
    previewIdx = -1,
    trayCollapsed = false,
    dragDepth = 0;

  sortSelect.value = sortMode;

  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  function svgEl(paths, size = 20, cls = "") {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("aria-hidden", "true");
    if (cls) svg.setAttribute("class", cls);
    for (const def of paths) {
      const node = document.createElementNS(SVG_NS, def[0]);
      for (const [k, v] of Object.entries(def[1])) node.setAttribute(k, v);
      svg.append(node);
    }
    return svg;
  }

  function icon(kind, size = 20) {
    const wrap = el("span", "ic ic-" + kind);
    let defs;
    if (kind === "folder") {
      defs = [
        [
          "path",
          {
            d: "M10 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-8l-2-2Z",
            fill: "currentColor",
          },
        ],
      ];
    } else if (kind === "image") {
      defs = [
        [
          "rect",
          {
            x: "3",
            y: "4",
            width: "18",
            height: "16",
            rx: "2.5",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.9",
          },
        ],
        ["circle", { cx: "8.5", cy: "9.5", r: "1.5", fill: "currentColor" }],
        [
          "path",
          {
            d: "m21 16-4.5-4.5-5 5L8.5 13.5 3 19",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.9",
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
          },
        ],
      ];
    } else if (kind === "video") {
      defs = [
        [
          "rect",
          {
            x: "2.5",
            y: "4.5",
            width: "19",
            height: "15",
            rx: "2.5",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.9",
          },
        ],
        ["polygon", { points: "10,9 16,12 10,15", fill: "currentColor" }],
      ];
    } else if (kind === "pdf") {
      defs = [
        [
          "path",
          {
            d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.9",
            "stroke-linejoin": "round",
          },
        ],
        [
          "polyline",
          {
            points: "14 2 14 8 20 8",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.9",
            "stroke-linejoin": "round",
          },
        ],
        [
          "path",
          {
            d: "M8 14h8M8 17h5",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.9",
            "stroke-linecap": "round",
          },
        ],
      ];
    } else if (kind === "audio") {
      defs = [
        [
          "path",
          {
            d: "M9 18V5l12-2v13",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.9",
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
          },
        ],
        ["circle", { cx: "6", cy: "18", r: "3", fill: "none", stroke: "currentColor", "stroke-width": "1.9" }],
        ["circle", { cx: "18", cy: "16", r: "3", fill: "none", stroke: "currentColor", "stroke-width": "1.9" }],
      ];
    } else if (kind === "text") {
      defs = [
        [
          "path",
          {
            d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.9",
            "stroke-linejoin": "round",
          },
        ],
        [
          "polyline",
          {
            points: "14 2 14 8 20 8",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.9",
          },
        ],
        [
          "path",
          {
            d: "M8 13h8M8 17h6",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.9",
            "stroke-linecap": "round",
          },
        ],
      ];
    } else {
      defs = [
        [
          "path",
          {
            d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.9",
            "stroke-linejoin": "round",
          },
        ],
        [
          "polyline",
          {
            points: "14 2 14 8 20 8",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.9",
          },
        ],
      ];
    }
    wrap.append(svgEl(defs, size));
    return wrap;
  }

  function actionSvg(name, size = 16) {
    if (name === "download") {
      return svgEl(
        [
          ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round" }],
          ["polyline", { points: "7 10 12 15 17 10", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round" }],
          ["line", { x1: "12", y1: "15", x2: "12", y2: "3", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round" }],
        ],
        size,
      );
    }
    if (name === "trash") {
      return svgEl(
        [
          ["polyline", { points: "3 6 5 6 21 6", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round" }],
          ["path", { d: "M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round" }],
          ["path", { d: "M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round" }],
        ],
        size,
      );
    }
    if (name === "play") {
      return svgEl([["polygon", { points: "8,5 19,12 8,19", fill: "currentColor" }]], size);
    }
    if (name === "chevron") {
      return svgEl(
        [["polyline", { points: "9 18 15 12 9 6", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round" }]],
        size,
      );
    }
    return svgEl([], size);
  }

  const extOf = (name) => {
    const i = name.lastIndexOf(".");
    return i > 0 ? name.slice(i + 1).toLowerCase() : "";
  };
  const kindOf = (name) => {
    const ext = extOf(name);
    if (IMG_EXTS.has(ext)) return "image";
    if (VID_EXTS.has(ext)) return "video";
    if (ext === "pdf") return "pdf";
    if (AUD_EXTS.has(ext)) return "audio";
    if (TXT_EXTS.has(ext)) return "text";
    return "file";
  };
  const fileUrl = (key, download = false) =>
    "/api/file?" +
    new URLSearchParams(download ? { key, download: "1" } : { key });
  const thumbUrl = (key, ver) =>
    "/api/thumb?" + new URLSearchParams(ver ? { key, v: ver } : { key });
  const folderUrl = (path) => (path ? "#/" + encodeURIComponent(path) : "#");
  const dir = () => {
    try {
      return decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    } catch {
      return "";
    }
  };
  const join = (path, name) => (path ? path + "/" : "") + name;
  const levelNames = ["省份", "城市", "商场项目"];
  function syncDirectoryActions() {
    const shared = $("province-shared");
    shared.hidden = !activeDir?.sharedFolder;
    if (!shared.hidden) shared.href = folderUrl(join(activeDir.path, activeDir.sharedFolder));
    const label = activeDir?.label;
    const canCreate = activeDir && !activeDir.pendingList;
    for (const id of ["tb-folder", "act-folder"]) {
      const button = $(id);
      button.hidden = !canCreate;
      if (canCreate) {
        button.title = "新建" + label;
        button.querySelector("span").textContent = button.title;
      }
    }
    for (const id of ["tb-upload", "act-upload"]) $(id).hidden = !activeDir?.inProject;
    $("assign-city").hidden = !activeDir?.canAssign;
    newBtn.disabled = !canCreate;
  }

  function formatSize(bytes) {
    if (!Number.isFinite(bytes) || bytes < 0) return "0\u00a0B";
    if (bytes < 1024) return bytes + "\u00a0B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + "\u00a0KB";
    if (bytes < 1024 * 1024 * 1024)
      return (bytes / (1024 * 1024)).toFixed(bytes < 10 * 1024 * 1024 ? 2 : 1) + "\u00a0MB";
    return (bytes / (1024 * 1024 * 1024)).toFixed(2) + "\u00a0GB";
  }

  function formatDate(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleDateString("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  }

  function formatDuration(sec) {
    if (!Number.isFinite(sec) || sec <= 0) return "";
    const s = Math.round(sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m + ":" + String(r).padStart(2, "0");
  }

  function showError(text) {
    if (!text) {
      msgBar.hidden = true;
      msg.textContent = "";
      return;
    }
    msg.textContent = text;
    msgBar.hidden = false;
  }

  function showToast(text) {
    clearTimeout(toastTimer);
    toastEl.textContent = text;
    toastEl.hidden = false;
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  function closeSidebar() {
    sidebar.classList.remove("is-open");
    scrim.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
  }

  function closeNewMenu() {
    newMenu.hidden = true;
    newBtn.setAttribute("aria-expanded", "false");
  }

  function resetVideoJobs() {
    videoQueue = [];
    if (videoObserver) {
      videoObserver.disconnect();
      videoObserver = null;
    }
  }

  function signedOut() {
    ++view;
    activeDir = null;
    resetVideoJobs();
    if (previewDialog.open) previewDialog.close();
    if (folderDialog.open) folderDialog.close();
    if (confirmDialog.open) confirmDialog.close();
    login.hidden = false;
    desk.hidden = true;
    content.replaceChildren();
    $("login-err").hidden = true;
    $("login-name").focus();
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
        showError("");
        await fn(e);
      } catch (err) {
        showError(err.message);
      }
    };
  }

  /* Confirmation Dialog Helper */
  function askConfirm(title, desc, okText = "删除") {
    return new Promise((resolve) => {
      confirmTitle.textContent = title;
      confirmDesc.textContent = desc;
      confirmOk.textContent = okText;
      const done = (val) => {
        confirmDialog.removeEventListener("cancel", onCancel);
        $("confirm-cancel").onclick = null;
        confirmOk.onclick = null;
        if (confirmDialog.open) confirmDialog.close();
        resolve(val);
      };
      const onCancel = (e) => {
        e.preventDefault();
        done(false);
      };
      confirmDialog.addEventListener("cancel", onCancel);
      $("confirm-cancel").onclick = () => done(false);
      confirmOk.onclick = () => done(true);
      confirmDialog.showModal();
      $("confirm-cancel").focus();
    });
  }

  /* Client-side Thumbnail Extraction (Video First-Frame + Image Resize) */
  function canvasToJpeg(canvas, quality = 0.78) {
    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob || null), "image/jpeg", quality);
    });
  }

  async function extractImageThumb(file) {
    if (file.size <= 250_000 && file.size <= MAX) return null;
    try {
      let src, w, h, cleanup = () => {};
      if (window.createImageBitmap) {
        const bmp = await createImageBitmap(file);
        src = bmp;
        w = bmp.width;
        h = bmp.height;
        cleanup = () => bmp.close();
      } else {
        const url = URL.createObjectURL(file);
        const img = new Image();
        await new Promise((res, rej) => {
          img.onload = res;
          img.onerror = rej;
          img.src = url;
        });
        src = img;
        w = img.naturalWidth;
        h = img.naturalHeight;
        cleanup = () => URL.revokeObjectURL(url);
      }
      try {
        if (!w || !h) return null;
        const scale = Math.min(1, 480 / Math.max(w, h));
        const cw = Math.max(1, Math.round(w * scale));
        const ch = Math.max(1, Math.round(h * scale));
        const canvas = document.createElement("canvas");
        canvas.width = cw;
        canvas.height = ch;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(src, 0, 0, cw, ch);
        return await canvasToJpeg(canvas, 0.78);
      } finally {
        cleanup();
      }
    } catch {
      return null;
    }
  }

  function extractVideoThumb(src, isLocal) {
    return new Promise((resolve) => {
      const video = document.createElement("video");
      video.muted = true;
      video.playsInline = true;
      video.preload = isLocal ? "auto" : "metadata";
      let settled = false;
      const finish = (result) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        video.onloadedmetadata = null;
        video.onloadeddata = null;
        video.onseeked = null;
        video.onerror = null;
        video.pause();
        video.removeAttribute("src");
        video.load();
        resolve(result);
      };
      const capture = async () => {
        try {
          const vw = video.videoWidth,
            vh = video.videoHeight;
          if (!vw || !vh) return finish(null);
          const scale = Math.min(1, 480 / Math.max(vw, vh));
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(vw * scale));
          canvas.height = Math.max(1, Math.round(vh * scale));
          const ctx = canvas.getContext("2d");
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          const blob = await canvasToJpeg(canvas, 0.78);
          finish(blob ? { blob, duration: video.duration } : null);
        } catch {
          finish(null);
        }
      };
      const timer = setTimeout(() => finish(null), isLocal ? 7000 : 9000);
      video.onerror = () => finish(null);
      video.onloadedmetadata = () => {
        const target =
          Number.isFinite(video.duration) && video.duration > 0.25
            ? Math.min(0.4, video.duration * 0.1)
            : 0;
        if (target > 0) {
          video.onseeked = () => capture();
          try {
            video.currentTime = target;
          } catch {
            capture();
          }
        } else {
          video.onloadeddata = () => capture();
          if (video.readyState >= 2) capture();
        }
      };
      video.src = src;
    });
  }

  async function uploadThumbBlob(key, blob) {
    if (!blob || blob.size === 0 || blob.size > 512_000) return false;
    try {
      const r = await fetch("/api/thumb?" + new URLSearchParams({ key }), {
        method: "PUT",
        headers: { "Content-Type": blob.type || "image/jpeg" },
        body: blob,
      });
      return r.ok;
    } catch {
      return false;
    }
  }

  function pumpVideoQueue() {
    while (videoActive < 2 && videoQueue.length) {
      const job = videoQueue.shift();
      if (job.gen !== view) continue;
      videoActive++;
      extractVideoThumb(fileUrl(job.key), false)
        .then(async (res) => {
          if (job.gen !== view || !res) {
            if (job.shimmer) job.shimmer.remove();
            return;
          }
          const objUrl = URL.createObjectURL(res.blob);
          const img = job.img;
          img.onload = () => {
            img.classList.add("is-ready");
            URL.revokeObjectURL(objUrl);
          };
          img.src = objUrl;
          if (job.shimmer) job.shimmer.remove();
          if (res.duration) {
            const label = formatDuration(res.duration);
            if (label) {
              videoDurations.set(job.key, label);
              if (job.durEl) {
                job.durEl.textContent = label;
                job.durEl.hidden = false;
              }
            }
          }
          if (await uploadThumbBlob(job.key, res.blob) && job.gen === view) {
            currentThumbs[job.name] = String(Date.now());
          }
        })
        .finally(() => {
          videoActive--;
          pumpVideoQueue();
        });
    }
  }

  function scheduleVideoFrame(container, key, name, img, shimmer, durEl, gen) {
    if (!videoObserver) {
      videoObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const target = entry.target;
            videoObserver.unobserve(target);
            const job = target._videoJob;
            if (job && job.gen === view) {
              videoQueue.push(job);
              pumpVideoQueue();
            }
          }
        },
        { root: content, rootMargin: "160px" },
      );
    }
    container._videoJob = { key, name, img, shimmer, durEl, gen };
    videoObserver.observe(container);
  }

  /* View & Sort Controls */
  function syncViewButtons() {
    $("view-grid").setAttribute("aria-pressed", String(viewMode === "grid"));
    $("view-list").setAttribute("aria-pressed", String(viewMode === "list"));
  }

  function setViewMode(mode) {
    viewMode = mode;
    localStorage.setItem("xz_view", mode);
    syncViewButtons();
    renderCurrent();
  }

  /* Breadcrumbs & Stats */
  function renderBreadcrumbs(path) {
    const crumb = $("crumb");
    crumb.replaceChildren();
    const parts = path.split("/").filter(Boolean);
    $("nav-root").classList.toggle("is-active", parts.length === 0);

    if (parts.length === 0) {
      crumb.append(el("h1", "crumb-current", "全部资料"));
      $("dropzone-text").textContent = "松开即可上传到「全部资料」";
      return;
    }

    const rootLink = el("a", "crumb-link", "全部资料");
    rootLink.href = folderUrl("");
    crumb.append(rootLink);

    let acc = "";
    parts.forEach((part, idx) => {
      acc += (acc ? "/" : "") + part;
      const sep = el("span", "crumb-sep");
      sep.append(actionSvg("chevron", 16));
      crumb.append(sep);
      if (idx === parts.length - 1) {
        const cur = el("h1", "crumb-current", part);
        cur.title = part;
        crumb.append(cur);
      } else {
        const a = el("a", "crumb-link", part);
        a.href = folderUrl(acc);
        a.title = part;
        crumb.append(a);
      }
    });
    $("dropzone-text").textContent =
      "松开即可上传到「" + parts[parts.length - 1] + "」";
  }

  function updateStats() {
    const totalBytes = currentFiles.reduce((s, f) => s + (f.size || 0), 0);
    const parts = [];
    if (currentFolders.length) parts.push(currentFolders.length + " 个" + activeDir.label);
    parts.push(currentFiles.length + " 个文件");
    if (totalBytes > 0) parts.push(formatSize(totalBytes));
    $("dir-stats").textContent = parts.join(" · ");
  }

  /* Delete Actions */
  async function deleteFolder(name, key) {
    const ok = await askConfirm(
      "删除文件夹？",
      "将永久删除文件夹“" +
        name +
        "”及其中的所有子文件夹和文件，此操作无法撤销。",
      "删除文件夹",
    );
    if (!ok) return;
    await api("/api/folder?" + new URLSearchParams({ key }), {
      method: "DELETE",
    });
    showToast("已删除文件夹“" + name + "”");
    await refresh();
  }

  async function deleteFile(f, fromPreview = false) {
    const key = f.key;
    const ok = await askConfirm(
      "删除文件？",
      "将永久删除“" + f.name + "”（" + formatSize(f.size) + "），此操作无法撤销。",
      "删除",
    );
    if (!ok) return;
    await api(fileUrl(key), { method: "DELETE" });
    if (fromPreview && previewDialog.open) previewDialog.close();
    showToast("已删除“" + f.name + "”");
    await refresh();
  }

  /* Lightbox Preview */
  function openPreview(file) {
    const idx = previewList.findIndex((x) => x.name === file.name);
    if (idx === -1) {
      window.open(fileUrl(file.key), "_blank", "noopener");
      return;
    }
    previewIdx = idx;
    renderPreviewSlide();
    if (!previewDialog.open) previewDialog.showModal();
  }

  function renderPreviewSlide() {
    const f = previewList[previewIdx];
    if (!f) return;
    const key = f.key;
    const kind = kindOf(f.name);
    const url = fileUrl(key);
    const dlUrl = fileUrl(key, true);

    pvIcon.replaceChildren(icon(kind, 20));
    pvTitle.textContent = f.name;
    pvTitle.title = f.name;
    pvMeta.textContent =
      formatSize(f.size) +
      (f.date ? " · " + formatDate(f.date) : "") +
      (previewList.length > 1
        ? " · " + (previewIdx + 1) + " / " + previewList.length
        : "");
    pvOpen.href = url;
    pvDl.href = dlUrl;
    pvDel.onclick = guard(() => deleteFile(f, true));

    pvPrev.hidden = previewList.length <= 1 || previewIdx <= 0;
    pvNext.hidden =
      previewList.length <= 1 || previewIdx >= previewList.length - 1;

    pvStage.replaceChildren();
    if (kind === "image") {
      const img = el("img", "lb-media");
      img.alt = f.name;
      img.src = url;
      pvStage.append(img);
    } else if (kind === "video") {
      const vid = el("video", "lb-media");
      vid.controls = true;
      vid.autoplay = true;
      vid.playsInline = true;
      const tVer = currentThumbs[f.name];
      if (tVer) vid.poster = thumbUrl(key, tVer);
      vid.src = url;
      pvStage.append(vid);
    } else if (kind === "audio") {
      const card = el("div", "lb-card");
      card.append(icon("audio", 44));
      card.append(el("strong", "", f.name));
      card.append(el("p", "", formatSize(f.size)));
      const audio = document.createElement("audio");
      audio.controls = true;
      audio.autoplay = true;
      audio.src = url;
      card.append(audio);
      pvStage.append(card);
    } else if (kind === "text" && f.size <= 512_000) {
      const pre = el("pre", "lb-text", "正在加载文本内容…");
      pvStage.append(pre);
      const slideIdx = previewIdx;
      fetch(url)
        .then((r) => (r.ok ? r.text() : Promise.reject(Error("加载失败"))))
        .then((txt) => {
          if (previewIdx === slideIdx && previewDialog.open)
            pre.textContent = txt;
        })
        .catch(() => {
          if (previewIdx === slideIdx && previewDialog.open)
            pre.textContent = "无法预览文本，请点击右上角下载查看。";
        });
    } else {
      const card = el("div", "lb-card");
      card.append(icon(kind, 48));
      card.append(el("strong", "", f.name));
      card.append(
        el(
          "p",
          "",
          kind === "pdf"
            ? "PDF 文件建议在新窗口中以浏览器内置阅读器打开查看。"
            : "此文件格式暂不支持页内预览，可直接下载查看。",
        ),
      );
      const btns = el("div", "empty-actions");
      if (kind === "pdf") {
        const openBtn = el("a", "btn btn-primary", "在新窗口打开 PDF");
        openBtn.href = url;
        openBtn.target = "_blank";
        openBtn.rel = "noopener";
        btns.append(openBtn);
      }
      const dlBtn = el(
        "a",
        kind === "pdf" ? "btn btn-tonal" : "btn btn-primary",
        "下载文件",
      );
      dlBtn.href = dlUrl;
      btns.append(dlBtn);
      card.append(btns);
      pvStage.append(card);
    }
  }

  function stopPreviewMedia() {
    for (const m of pvStage.querySelectorAll("video, audio")) {
      m.pause();
      m.removeAttribute("src");
      m.load();
    }
    pvStage.replaceChildren();
  }

  /* Rendering Grid & List Views */
  function buildMediaThumb(f, key, kind, isList, gen) {
    const tVer = currentThumbs[f.name];
    const box = el(
      "div",
      (isList ? "list-thumb" : "thumb-box") +
        (kind === "image" || kind === "video" ? " is-media" : ""),
    );

    if (kind === "image") {
      if (tVer || !f.chunked) {
        const img = el("img", "thumb-img");
        img.loading = "lazy";
        img.decoding = "async";
        img.alt = f.name;
        img.onload = () => img.classList.add("is-ready");
        img.onerror = () => {
          box.classList.remove("is-media");
          box.replaceChildren(icon("image", isList ? 20 : 38));
        };
        img.src = tVer ? thumbUrl(key, tVer) : fileUrl(key);
        box.append(img);
      } else {
        box.classList.remove("is-media");
        box.append(icon("image", isList ? 20 : 38));
      }
      return box;
    }

    if (kind === "video") {
      const img = el("img", "thumb-img");
      img.alt = f.name;
      const cachedDur = videoDurations.get(key);
      if (tVer) {
        img.loading = "lazy";
        img.decoding = "async";
        img.onload = () => img.classList.add("is-ready");
        img.src = thumbUrl(key, tVer);
        box.append(img);
        if (!isList && cachedDur) box.append(el("span", "dur-badge", cachedDur));
      } else if (!f.chunked) {
        const shimmer = el("div", "thumb-shimmer");
        const durEl = isList ? null : el("span", "dur-badge");
        if (durEl) durEl.hidden = true;
        box.append(shimmer, img);
        if (durEl) box.append(durEl);
        scheduleVideoFrame(box, key, f.name, img, shimmer, durEl, gen);
      } else {
        const fb = el("div", "thumb-fallback");
        fb.append(icon("video", isList ? 18 : 34));
        box.append(fb);
      }
      const play = el("span", isList ? "list-play-dot" : "play-badge");
      play.append(actionSvg("play", isList ? 10 : 20));
      box.append(play);
      return box;
    }

    if (isList) {
      box.append(icon(kind, 20));
    } else {
      const fb = el("div", "thumb-fallback");
      fb.append(icon(kind, 40));
      const ext = extOf(f.name).toUpperCase().slice(0, 6);
      if (ext) fb.append(el("span", "thumb-ext", ext));
      box.append(fb);
    }
    return box;
  }

  function makeDownloadLink(key, name) {
    const a = el("a", "icon-btn icon-btn-sm card-act");
    a.href = fileUrl(key, true);
    a.title = "下载 " + name;
    a.setAttribute("aria-label", "下载 " + name);
    a.onclick = (e) => e.stopPropagation();
    a.append(actionSvg("download", 15));
    return a;
  }

  function makeDeleteBtn(label, onClick) {
    const btn = el("button", "icon-btn icon-btn-sm icon-btn-danger card-act");
    btn.type = "button";
    btn.title = label;
    btn.setAttribute("aria-label", label);
    btn.onclick = (e) => {
      e.stopPropagation();
      guard(onClick)(e);
    };
    btn.append(actionSvg("trash", 15));
    return btn;
  }

  function sortItems(folders, files) {
    const cmpName = (a, b) => a.localeCompare(b, "zh-CN");
    const sortedFolders = [...folders].sort(cmpName);
    const sortedFiles = [...files].sort((a, b) => {
      if (sortMode === "date") {
        const diff = new Date(b.date || 0) - new Date(a.date || 0);
        return diff || cmpName(a.name, b.name);
      }
      if (sortMode === "size") {
        const diff = (b.size || 0) - (a.size || 0);
        return diff || cmpName(a.name, b.name);
      }
      return cmpName(a.name, b.name);
    });
    return { sortedFolders, sortedFiles };
  }

  function renderCurrent() {
    if (!activeDir) return;
    const listing = activeDir;
    resetVideoJobs();
    const gen = view;
    const query = searchInput.value.trim().toLowerCase();
    searchClear.hidden = !query;

    const { sortedFolders, sortedFiles } = sortItems(
      query
        ? currentFolders.filter((n) => n.toLowerCase().includes(query))
        : currentFolders,
      query
        ? currentFiles.filter((f) => f.name.toLowerCase().includes(query))
        : currentFiles,
    );

    previewList = sortedFiles;
    content.replaceChildren();

    if (!sortedFolders.length && !sortedFiles.length) {
      const empty = el("div", "empty-state");
      const art = el("div", "empty-art");
      art.append(icon("folder", 40));
      empty.append(art);
      if (query) {
        empty.append(el("h2", "", "未找到匹配的内容"));
        empty.append(
          el("p", "", "当前目录中没有名称包含“" + searchInput.value.trim() + "”的文件夹或文件。"),
        );
        const clearBtn = el("button", "btn btn-tonal", "清除搜索");
        clearBtn.type = "button";
        clearBtn.onclick = () => {
          searchInput.value = "";
          renderCurrent();
          searchInput.focus();
        };
        empty.append(clearBtn);
      } else {
        empty.append(el("h2", "", listing.inProject ? "这个文件夹还是空的" : "暂无" + listing.label));
        const acts = el("div", "empty-actions");
        if (!listing.pendingList) {
          const create = el("button", "btn btn-tonal", "新建" + listing.label);
          create.type = "button";
          create.onclick = () => openFolderDialog();
          acts.append(create);
        }
        if (listing.inProject) {
          const upload = el("button", "btn btn-primary", "上传文件");
          upload.type = "button";
          upload.onclick = () => picker.click();
          acts.append(upload);
        }
        empty.append(acts);
      }
      content.append(empty);
      return;
    }

    if (viewMode === "list") {
      const wrap = el("div", "list-wrap");
      const head = el("div", "list-head");
      head.append(
        el("span", "", "名称"),
        el("span", "list-col-date", "修改日期"),
        el("span", "", "大小"),
        el("span", "", ""),
      );
      wrap.append(head);

      for (const name of sortedFolders) {
        const row = el("div", "list-row");
        row.tabIndex = 0;
        row.setAttribute("role", "button");
        row.setAttribute("aria-label", "打开文件夹 " + name);
        row.onclick = () => {
          location.hash = folderUrl(join(listing.path, name));
        };
        row.onkeydown = (e) => {
          if (e.target !== row) return;
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            location.hash = folderUrl(join(listing.path, name));
          }
        };
        const nameCell = el("div", "list-name-cell");
        const thumb = el("div", "list-thumb");
        thumb.append(icon("folder", 22));
        const title = el("span", "list-title", name);
        title.title = name;
        nameCell.append(thumb, title);

        const acts = el("div", "list-actions");
        if (listing.inProject) acts.append(makeDeleteBtn("删除文件夹 " + name, () => deleteFolder(name, join(listing.storage, name))));
        row.append(
          nameCell,
          el("span", "list-meta list-col-date", "—"),
          el("span", "list-meta", listing.label),
          acts,
        );
        wrap.append(row);
      }

      for (const f of sortedFiles) {
        const key = f.key;
        const kind = kindOf(f.name);
        const row = el("div", "list-row");
        row.tabIndex = 0;
        row.setAttribute("role", "button");
        row.setAttribute("aria-label", "预览 " + f.name);
        row.onclick = () => openPreview(f);
        row.onkeydown = (e) => {
          if (e.target !== row) return;
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openPreview(f);
          }
        };
        const nameCell = el("div", "list-name-cell");
        const thumb = buildMediaThumb(f, key, kind, true, gen);
        const title = el("span", "list-title", f.name);
        title.title = f.name;
        nameCell.append(thumb, title);

        const acts = el("div", "list-actions");
        acts.append(
          makeDownloadLink(key, f.name),
          makeDeleteBtn("删除 " + f.name, () => deleteFile(f)),
        );
        row.append(
          nameCell,
          el("span", "list-meta list-col-date", formatDate(f.date) || "—"),
          el("span", "list-meta", formatSize(f.size)),
          acts,
        );
        wrap.append(row);
      }
      content.append(wrap);
      return;
    }

    /* Grid View */
    if (sortedFolders.length) {
      const sec = el("section", "sec-block");
      const h = el("h2", "sec-head", listing.label + " ");
      h.append(el("span", "sec-count", "(" + sortedFolders.length + ")"));
      const grid = el("div", "folder-grid");
      for (const name of sortedFolders) {
        const card = el("div", "folder-card");
        const a = el("a", "folder-link");
        a.href = folderUrl(join(listing.path, name));
        a.append(icon("folder", 22));
        const label = el("span", "folder-name", name);
        label.title = name;
        a.append(label);
        card.append(a);
        if (listing.inProject) card.append(makeDeleteBtn("删除文件夹 " + name, () => deleteFolder(name, join(listing.storage, name))));
        grid.append(card);
      }
      sec.append(h, grid);
      content.append(sec);
    }

    if (sortedFiles.length) {
      const sec = el("section", "sec-block");
      const h = el("h2", "sec-head", "文件 ");
      h.append(el("span", "sec-count", "(" + sortedFiles.length + ")"));
      const grid = el("div", "file-grid");
      for (const f of sortedFiles) {
        const key = f.key;
        const kind = kindOf(f.name);
        const card = el("article", "file-card");
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", "预览 " + f.name);
        card.onclick = () => openPreview(f);
        card.onkeydown = (e) => {
          if (e.target !== card) return;
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openPreview(f);
          }
        };

        const head = el("div", "file-card-head");
        head.append(icon(kind, 18));
        const title = el("span", "file-card-title", f.name);
        title.title = f.name;
        const btns = el("div", "file-card-btns");
        btns.append(
          makeDownloadLink(key, f.name),
          makeDeleteBtn("删除 " + f.name, () => deleteFile(f)),
        );
        head.append(title, btns);

        const thumb = buildMediaThumb(f, key, kind, false, gen);
        const foot = el("div", "file-card-foot");
        foot.append(
          el("span", "", formatSize(f.size)),
          el("span", "", formatDate(f.date)),
        );

        card.append(head, thumb, foot);
        grid.append(card);
      }
      sec.append(h, grid);
      content.append(sec);
    }
  }

  function renderSkeleton() {
    const grid = el("div", "skel-grid");
    for (let i = 0; i < 6; i++) grid.append(el("div", "skel-card"));
    content.replaceChildren(grid);
  }

  async function refresh() {
    const gen = ++view;
    try {
      await loadDirectory(gen);
    } catch (err) {
      if (gen !== view || desk.hidden) return;
      $("dir-stats").textContent = "加载失败";
      const retry = el("button", "btn btn-tonal", "重新加载");
      retry.onclick = () => refresh();
      const empty = el("div", "empty-state");
      empty.append(el("p", "", err.message), retry);
      content.replaceChildren(empty);
    }
  }

  async function loadDirectory(gen) {
    const path = dir();
    const parts = path ? path.split("/") : [];
    activeDir = null;
    currentFiles = [];
    currentFolders = [];
    previewList = [];
    if (previewDialog.open) previewDialog.close();
    if (folderDialog.open) folderDialog.close();
    resetVideoJobs();
    syncDirectoryActions();
    renderBreadcrumbs(path);
    closeSidebar();
    renderSkeleton();
    $("dir-stats").textContent = "加载中…";
    const params = new URLSearchParams({ dir: path });
    if (path && !location.hash.startsWith("#/")) params.set("legacy", "1");
    const entry = await api("/api/catalog?" + params);
    if (gen !== view) return;
    if (entry.redirect) {
      location.replace(folderUrl(entry.redirect));
      return;
    }
    const inProject = parts.length >= 3 || entry.shared === true;
    const folders = new Set(entry.folders), files = [], thumbs = {};
    if (entry.storage !== null) {
      let cursor = "";
      do {
        const j = await api("/api/list?" + new URLSearchParams({ dir: entry.storage, cursor }));
        if (gen !== view) return;
        if (inProject) for (const d of j.folders) folders.add(d);
        files.push(...j.files.map(f => ({ ...f, key: join(entry.storage, f.name) })));
        if (j.thumbs) Object.assign(thumbs, j.thumbs);
        cursor = j.cursor;
      } while (cursor);
    }
    activeDir = { path, storage: entry.storage, inProject,
      sharedFolder: entry.sharedFolder,
      label: entry.shared ? "文件夹" : levelNames[parts.length] || "文件夹",
      pendingList: parts.length === 2 && parts[1] === "待归类",
      canAssign: !entry.shared && parts.length === 3,
    };
    currentFolders = [...folders];
    currentFiles = files;
    currentThumbs = thumbs;
    syncDirectoryActions();
    updateStats();
    renderCurrent();
  }

  async function openDesk() {
    await api("/api/me");
    login.hidden = true;
    desk.hidden = false;
    syncViewButtons();
    await refresh();
  }

  /* New Folder Modal */
  function openFolderDialog(assign = false) {
    if (!activeDir) return;
    assigning = assign;
    const label = assign ? "城市" : activeDir.label;
    $("folder-dialog-title").textContent = assign ? "将项目归入城市" : "新建" + label;
    $("folder-label").textContent = label + "名称";
    folderNameInput.placeholder = { "省份": "例如：浙江省", "城市": "例如：杭州市",
      "商场项目": "例如：万象城", "文件夹": "例如：现场照片" }[label];
    $("folder-submit").textContent = assign ? "确认归类" : "创建";
    closeNewMenu();
    closeSidebar();
    folderErr.hidden = true;
    folderNameInput.value = "";
    folderDialog.showModal();
    folderNameInput.focus();
  }

  folderForm.onsubmit = async (e) => {
    e.preventDefault();
    const name = folderNameInput.value.trim();
    if (
      !name ||
      name === "." ||
      name === ".." ||
      /[\/\\\x00-\x1f\x7f]/.test(name)
    ) {
      folderErr.textContent = "文件夹名称不能包含斜杠或特殊控制字符";
      folderErr.hidden = false;
      return;
    }
    const submitBtn = $("folder-submit");
    submitBtn.disabled = true;
    folderErr.hidden = true;
    try {
      const listing = activeDir;
      if (!listing) return;
      if (assigning) {
        const result = await post("/api/catalog", { path: listing.path, assignCity: name });
        folderDialog.close();
        showToast("已归入“" + name + "”");
        if (activeDir === listing) location.replace(folderUrl(result.path));
        return;
      }
      if (listing.inProject) await post("/api/folder", { key: join(listing.storage, name) });
      else await post("/api/catalog", { path: join(listing.path, name) });
      folderDialog.close();
      showToast("已创建" + listing.label + "“" + name + "”");
      await refresh();
    } catch (err) {
      folderErr.textContent = err.message;
      folderErr.hidden = false;
    } finally {
      submitBtn.disabled = false;
    }
  };
  $("assign-city").onclick = () => openFolderDialog(true);
  $("folder-cancel").onclick = () => folderDialog.close();

  /* Upload Pipeline with Thumbnail Generation & Floating Tray */
  async function handleFiles(fileList) {
    const files = [...fileList].filter((f) => f && f.name);
    if (!files.length) return;
    if (!activeDir?.inProject) {
      showToast("请先进入商场项目再上传");
      return;
    }
    if (uploadBusy) {
      showToast("已有上传任务正在进行，请稍候");
      return;
    }
    uploadBusy = true;
    picker.disabled = true;
    const path = activeDir.storage;

    uploadTray.hidden = false;
    trayCollapsed = false;
    trayList.hidden = false;
    trayList.replaceChildren();
    trayTitle.textContent = "正在上传 0 / " + files.length;

    const rows = files.map((f) => {
      const li = el("li", "tray-item");
      const top = el("div", "tray-row");
      const name = el("span", "tray-name", f.name);
      name.title = f.name;
      const state = el("span", "tray-state", "等待中");
      top.append(name, state);
      const bar = el("div", "tray-bar");
      bar.append(el("div", "tray-fill"));
      bar.hidden = true;
      li.append(top, bar);
      trayList.append(li);
      return { f, state, bar };
    });

    let okCount = 0;
    try {
      for (let idx = 0; idx < rows.length; idx++) {
        const { f, state, bar } = rows[idx];
        const key = (path ? path + "/" : "") + f.name;
        const kind = kindOf(f.name);
        bar.hidden = false;
        try {
          let thumbBlob = null;
          if (kind === "video") {
            state.textContent = "提取首帧…";
            const localUrl = URL.createObjectURL(f);
            try {
              const res = await extractVideoThumb(localUrl, true);
              thumbBlob = res?.blob || null;
            } finally {
              URL.revokeObjectURL(localUrl);
            }
          } else if (kind === "image") {
            thumbBlob = await extractImageThumb(f);
          }

          if (f.size <= MAX) {
            state.textContent = "上传中…";
            await api(fileUrl(key), { method: "PUT", body: f });
          } else {
            state.textContent = "无损压缩…";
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
              state.textContent = "分片 " + (i + 1) + "/" + count;
              await api("/api/part?" + new URLSearchParams({ id, i }), {
                method: "PUT",
                body,
              });
            }
            state.textContent = "合并中…";
            await post("/api/finish?id=" + id, {});
          }

          if (thumbBlob) {
            state.textContent = "保存预览…";
            await uploadThumbBlob(key, thumbBlob);
          }
          okCount++;
          bar.hidden = true;
          state.textContent = "已完成";
          state.className = "tray-state is-ok";
        } catch (err) {
          bar.hidden = true;
          state.textContent = err.message;
          state.className = "tray-state is-err";
        }
        trayTitle.textContent =
          "正在上传 " + (idx + 1) + " / " + files.length;
      }
    } finally {
      picker.value = "";
      picker.disabled = false;
      uploadBusy = false;
    }

    trayTitle.textContent =
      okCount === files.length
        ? "已完成 " + okCount + " 项上传"
        : "已上传 " + okCount + " / " + files.length + " 项";
    if (okCount > 0) await refresh();
  }

  /* Event Wiring */
  $("signin").onsubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const btn = $("login-submit");
    const errEl = $("login-err");
    btn.disabled = true;
    errEl.hidden = true;
    try {
      await post("/api/login", Object.fromEntries(new FormData(form)));
      form.reset();
      await openDesk();
    } catch (err) {
      errEl.textContent = err.message;
      errEl.hidden = false;
    } finally {
      btn.disabled = false;
    }
  };

  $("logout").onclick = guard(async () => {
    await post("/api/logout", {});
    signedOut();
  });

  $("msg-close").onclick = () => showError("");

  menuBtn.onclick = () => {
    const open = !sidebar.classList.contains("is-open");
    sidebar.classList.toggle("is-open", open);
    scrim.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
  };
  scrim.onclick = closeSidebar;

  newBtn.onclick = (e) => {
    e.stopPropagation();
    const open = newMenu.hidden;
    newMenu.hidden = !open;
    newBtn.setAttribute("aria-expanded", String(open));
  };
  document.addEventListener("click", (e) => {
    if (!newMenu.hidden && !newMenu.contains(e.target) && e.target !== newBtn) {
      closeNewMenu();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeNewMenu();
      closeSidebar();
    }
    if (
      e.key === "/" &&
      !desk.hidden &&
      !folderDialog.open &&
      !confirmDialog.open &&
      !previewDialog.open &&
      document.activeElement?.tagName !== "INPUT"
    ) {
      e.preventDefault();
      searchInput.focus();
    }
  });

  $("act-folder").onclick = () => openFolderDialog();
  $("act-upload").onclick = () => {
    closeNewMenu();
    closeSidebar();
    picker.click();
  };
  $("tb-folder").onclick = () => openFolderDialog();
  $("tb-upload").onclick = () => picker.click();

  picker.onchange = () => handleFiles(picker.files);

  $("view-grid").onclick = () => setViewMode("grid");
  $("view-list").onclick = () => setViewMode("list");
  sortSelect.onchange = () => {
    sortMode = sortSelect.value;
    localStorage.setItem("xz_sort", sortMode);
    renderCurrent();
  };
  searchInput.oninput = () => renderCurrent();
  searchClear.onclick = () => {
    searchInput.value = "";
    renderCurrent();
    searchInput.focus();
  };

  trayToggle.onclick = () => {
    trayCollapsed = !trayCollapsed;
    trayList.hidden = trayCollapsed;
  };
  $("tray-close").onclick = () => {
    uploadTray.hidden = true;
  };

  /* Preview Dialog Controls */
  $("pv-close").onclick = () => previewDialog.close();
  previewDialog.addEventListener("close", stopPreviewMedia);
  previewDialog.addEventListener("click", (e) => {
    if (e.target === previewDialog || e.target === pvStage) previewDialog.close();
  });
  pvPrev.onclick = () => {
    if (previewIdx > 0) {
      previewIdx--;
      renderPreviewSlide();
    }
  };
  pvNext.onclick = () => {
    if (previewIdx < previewList.length - 1) {
      previewIdx++;
      renderPreviewSlide();
    }
  };
  previewDialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" && previewIdx > 0) {
      e.preventDefault();
      previewIdx--;
      renderPreviewSlide();
    } else if (e.key === "ArrowRight" && previewIdx < previewList.length - 1) {
      e.preventDefault();
      previewIdx++;
      renderPreviewSlide();
    }
  });

  /* Drag & Drop Upload */
  window.addEventListener("dragenter", (e) => {
    if (desk.hidden || !e.dataTransfer?.types?.includes("Files")) return;
    e.preventDefault();
    if (!activeDir?.inProject) return;
    dragDepth++;
    dropzone.hidden = false;
  });
  window.addEventListener("dragover", (e) => {
    if (desk.hidden || !e.dataTransfer?.types?.includes("Files")) return;
    e.preventDefault();
  });
  window.addEventListener("dragleave", (e) => {
    if (desk.hidden) return;
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) dropzone.hidden = true;
  });
  window.addEventListener("drop", (e) => {
    if (desk.hidden) return;
    e.preventDefault();
    dragDepth = 0;
    dropzone.hidden = true;
    if (e.dataTransfer?.files?.length) handleFiles(e.dataTransfer.files);
  });

  window.addEventListener(
    "hashchange",
    guard(async () => {
      if (!desk.hidden) {
        searchInput.value = "";
        await refresh();
      }
    }),
  );

  openDesk().catch((err) => {
    signedOut();
    if (err.message !== "请登录") {
      $("login-err").textContent = err.message;
      $("login-err").hidden = false;
    }
  });
}

export const client = "(" + browserApp.toString() + ")();";
