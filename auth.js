/* 学习打卡登录层：邮箱+密码登录后，才允许读写 Supabase。 */
(function () {
  const SB_URL = "https://thtdzlvjgrhpzomyktlr.supabase.co";
  const SB_KEY = "sb_publishable_SR2kVXH0peBVONqTelCV-w_YFdnBXG2";
  const TOKEN_KEY = "study_sb_access";
  const REFRESH_KEY = "study_sb_refresh";
  let loginResolve = null;
  let loginPromise = null;

  function token() { return localStorage.getItem(TOKEN_KEY) || ""; }
  function headers() {
    const t = token();
    return {
      "apikey": SB_KEY,
      "Authorization": "Bearer " + (t || SB_KEY),
      "Content-Type": "application/json"
    };
  }
  function saveSession(data) {
    if (data && data.access_token) localStorage.setItem(TOKEN_KEY, data.access_token);
    if (data && data.refresh_token) localStorage.setItem(REFRESH_KEY, data.refresh_token);
  }
  function clearSession() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_KEY);
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  }
  function showLogin() {
    if (document.getElementById("study-auth-overlay")) return;
    const box = document.createElement("div");
    box.id = "study-auth-overlay";
    box.innerHTML = `
      <div class="study-auth-card">
        <div class="study-auth-brand">🔐 学习打卡</div>
        <p class="study-auth-sub">登录后查看记录、提交作业。账号只给你自己用。</p>
        <label>邮箱</label>
        <input id="study-auth-email" type="email" autocomplete="username" placeholder="你的邮箱">
        <label>密码</label>
        <input id="study-auth-password" type="password" autocomplete="current-password" placeholder="密码">
        <button id="study-auth-submit">登录</button>
        <div id="study-auth-msg" class="study-auth-msg"></div>
      </div>`;
    document.body.appendChild(box);
    const btn = document.getElementById("study-auth-submit");
    const msg = document.getElementById("study-auth-msg");
    async function submit() {
      const email = document.getElementById("study-auth-email").value.trim();
      const password = document.getElementById("study-auth-password").value;
      if (!email || !password) { msg.textContent = "请输入邮箱和密码"; return; }
      btn.disabled = true; btn.textContent = "登录中…";
      try {
        const r = await fetch(SB_URL + "/auth/v1/token?grant_type=password", {
          method: "POST",
          headers: { "apikey": SB_KEY, "Content-Type": "application/json" },
          body: JSON.stringify({ email: email, password: password })
        });
        const j = await r.json();
        if (!r.ok) throw new Error(j.error_description || j.msg || "邮箱或密码不对");
        saveSession(j);
        box.remove();
        if (loginResolve) { loginResolve(true); loginResolve = null; loginPromise = null; }
        window.dispatchEvent(new Event("study-auth-ready"));
      } catch (e) {
        msg.textContent = e.message || "登录失败";
        btn.disabled = false; btn.textContent = "登录";
      }
    }
    btn.onclick = submit;
    document.getElementById("study-auth-password").addEventListener("keydown", e => { if (e.key === "Enter") submit(); });
  }
  async function refresh() {
    const rt = localStorage.getItem(REFRESH_KEY);
    if (!rt) return false;
    try {
      const r = await fetch(SB_URL + "/auth/v1/token?grant_type=refresh_token", {
        method: "POST",
        headers: { "apikey": SB_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ refresh_token: rt })
      });
      const j = await r.json();
      if (!r.ok) return false;
      saveSession(j); return true;
    } catch (e) { return false; }
  }
  function ready() {
    if (token()) return Promise.resolve(true);
    if (!loginPromise) {
      loginPromise = new Promise(resolve => { loginResolve = resolve; });
      showLogin();
    }
    return loginPromise;
  }
  async function authFetch(url, opts) {
    await ready();
    let res = await fetch(url, Object.assign({}, opts || {}, { headers: Object.assign({}, headers(), (opts && opts.headers) || {}) }));
    if (res.status === 401) {
      if (await refresh()) {
        res = await fetch(url, Object.assign({}, opts || {}, { headers: Object.assign({}, headers(), (opts && opts.headers) || {}) }));
      }
      if (res.status === 401) {
        clearSession();
        showLogin();
        throw new Error("登录已过期，请重新登录");
      }
    }
    return res;
  }
  window.studyAuth = { ready, authFetch, headers, signOut: clearSession, showLogin };
  // 每个页面初始化时只创建一次登录层
  document.addEventListener("DOMContentLoaded", () => {
    if (!token()) showLogin();
  });
})();
