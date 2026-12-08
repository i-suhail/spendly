// ══════════════════════════════════════════════════════════════════════
//  SETTINGS
// ══════════════════════════════════════════════════════════════════════
async function saveProfile() {
  const json = await apiFetch("/auth/me", {
    method:"PUT",
    body: JSON.stringify({
      name:     document.getElementById("settingsName").value,
      currency: document.getElementById("settingsCurrency").value,
    }),
  });
  if (!json?.success) { showToast(json?.error||"Failed","error"); return; }
  currentUser = json.data.user;
  document.getElementById("sidebarName").textContent = json.data.user.name;
  showToast("Profile saved!","success");
}

async function changePassword() {
  const json = await apiFetch("/auth/change-password", {
    method:"PUT",
    body: JSON.stringify({
      current_password: document.getElementById("curPwd").value,
      new_password:     document.getElementById("newPwd").value,
    }),
  });
  if (!json?.success) { showToast(json?.error||"Failed","error"); return; }
  document.getElementById("curPwd").value="";
  document.getElementById("newPwd").value="";
  showToast("Password changed!","success");
}

function exportData() {
  showToast("Export feature coming soon!","info");
}