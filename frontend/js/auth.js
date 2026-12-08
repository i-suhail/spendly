// ══════════════════════════════════════════════════════════════════════
//  AUTH
// ══════════════════════════════════════════════════════════════════════
function switchAuthTab(tab) {
  document.querySelectorAll(".auth-tab").forEach((t,i) =>
    t.classList.toggle("active", (tab==="login"&&i===0)||(tab==="signup"&&i===1)));
  document.getElementById("loginForm").classList.toggle("active", tab==="login");
  document.getElementById("signupForm").classList.toggle("active", tab==="signup");
}

function togglePwd(id, icon) {
  const el = document.getElementById(id);
  el.type = el.type === "password" ? "text" : "password";
  icon.textContent = el.type === "password" ? "👁️" : "🙈";
}

function fillDemo() {
  document.getElementById("loginEmail").value    = "demo@spendly.app";
  document.getElementById("loginPassword").value = "Demo@123";
  showToast("Demo credentials filled!", "info");
}

async function doLogin() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;
  const errEl = document.getElementById("loginError");
  errEl.classList.remove("show");

  if (!email || !password) {
    errEl.textContent = "Please enter email and password.";
    errEl.classList.add("show"); return;
  }

  const btn = document.getElementById("loginBtn");
  btn.innerHTML = '<span class="auth-loading"></span>Signing in...';
  btn.disabled  = true;

  const json = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({email, password}),
  }).then(r => r.json()).catch(() => null);

  btn.innerHTML = "Sign In"; btn.disabled = false;

  if (!json) {
    errEl.textContent = "Cannot connect to server. Make sure Flask is running on port 5000.";
    errEl.classList.add("show"); return;
  }
  if (!json.success) {
    errEl.textContent = json.error || "Invalid credentials";
    errEl.classList.add("show"); return;
  }
  loginSuccess(json.data.user, json.data.tokens);
}

async function doSignup() {
  const name     = document.getElementById("signupName").value.trim();
  const email    = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value;
  const confirm  = document.getElementById("signupConfirm").value;
  const errEl    = document.getElementById("signupError");
  const sucEl    = document.getElementById("signupSuccess");
  errEl.classList.remove("show"); sucEl.classList.remove("show");

  if (!name||!email||!password||!confirm) { errEl.textContent="Fill all fields"; errEl.classList.add("show"); return; }
  if (password.length < 6)  { errEl.textContent="Password min 6 chars"; errEl.classList.add("show"); return; }
  if (password !== confirm)  { errEl.textContent="Passwords don't match"; errEl.classList.add("show"); return; }

  const btn = document.getElementById("signupBtn");
  btn.innerHTML = '<span class="auth-loading"></span>Creating...'; btn.disabled = true;

  const json = await fetch(`${API}/auth/register`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({name, email, password}),
  }).then(r => r.json()).catch(() => null);

  btn.innerHTML = "Create Account"; btn.disabled = false;

  if (!json) { errEl.textContent = "Cannot connect to server."; errEl.classList.add("show"); return; }
  if (!json.success) { errEl.textContent = json.error || "Registration failed"; errEl.classList.add("show"); return; }

  sucEl.classList.add("show");
  setTimeout(() => loginSuccess(json.data.user, json.data.tokens), 1000);
}

function loginSuccess(user, tokens) {
  currentUser  = user;
  accessToken  = tokens.access_token;
  refreshToken = tokens.refresh_token;
  localStorage.setItem("spendly_refresh", refreshToken);

  const initials = user.name.split(" ").map(n=>n[0]).join("").toUpperCase().slice(0,2);
  document.getElementById("sidebarAvatar").textContent = initials;
  document.getElementById("sidebarName").textContent   = user.name;
  document.getElementById("settingsName").value  = user.name;
  document.getElementById("settingsEmail").value = user.email;

  document.getElementById("authScreen").classList.add("hidden");
  document.getElementById("mainApp").style.display = "flex";

  document.getElementById("txDate").value   = new Date().toISOString().split("T")[0];
  document.getElementById("billDue").value  = new Date().toISOString().split("T")[0];
  loadDashboard();
  showToast(`Welcome back, ${user.name.split(" ")[0]}! 👋`, "success");
}

async function doLogout() {
  closeModal("logout");
  if (refreshToken) {
    await apiFetch("/auth/logout", {method:"POST", body: JSON.stringify({refresh_token: refreshToken})});
  }
  accessToken = null; refreshToken = null; currentUser = null;
  localStorage.removeItem("spendly_refresh");
  document.getElementById("mainApp").style.display = "none";
  document.getElementById("authScreen").classList.remove("hidden");
  document.getElementById("loginEmail").value    = "";
  document.getElementById("loginPassword").value = "";
  document.getElementById("loginError").classList.remove("show");
  switchAuthTab("login");
  showToast("Signed out successfully", "info");
}

// Auto-login with refresh token
window.addEventListener("DOMContentLoaded", async () => {
  if (refreshToken) {
    const ok = await tryRefresh();
    if (ok) {
      const json = await apiFetch("/auth/me");
      if (json?.success) {
        loginSuccess(json.data.user, {access_token: accessToken, refresh_token: refreshToken});
        return;
      }
    }
    localStorage.removeItem("spendly_refresh");
  }
});