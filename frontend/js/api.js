// ══════════════════════════════════════════════════════════════════════
//  API HELPERS
// ══════════════════════════════════════════════════════════════════════
async function apiFetch(path, options = {}) {
    try {
    const res = await fetch(`${API}${path}`, {
    ...options,
    headers: {
        "Content-Type": "application/json",
        ...(accessToken ? {"Authorization": `Bearer ${accessToken}`} : {}),
        ...(options.headers || {}),
    },
    });
    if (res.status === 401) {
      // Try to refresh
      const refreshed = await tryRefresh();
      if (refreshed) {
        return apiFetch(path, options); // retry once
      }
      doLogout(); return null;
    }
    return await res.json();
  } catch (e) {
    console.error("API error:", e);
    showToast("Cannot connect to server. Is Flask running?", "error");
    return null;
  }
}

async function tryRefresh() {
  if (!refreshToken) return false;
  try {
    const res  = await fetch(`${API}/auth/refresh`, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({refresh_token: refreshToken}),
    });
    const json = await res.json();
    if (json.success) {
      accessToken  = json.data.tokens.access_token;
      refreshToken = json.data.tokens.refresh_token;
      localStorage.setItem("spendly_refresh", refreshToken);
      return true;
    }
  } catch(e) {}
  return false;
}