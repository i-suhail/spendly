// ══════════════════════════════════════════════════════════════════════
//  TRANSFER
// ══════════════════════════════════════════════════════════════════════
async function doTransfer() {
  const recipient = document.getElementById("transferRecipient").value.trim();
  const amount    = document.getElementById("transferAmount").value;
  if (!recipient||!amount) { showToast("Fill recipient and amount","error"); return; }
  const json = await apiFetch("/payments/transfer", {
    method:"POST",
    body: JSON.stringify({recipient, amount:parseFloat(amount),
                          method:currentTransferMethod,
                          note:document.getElementById("transferNote").value}),
  });
  if (!json?.success) { showToast(json?.error||"Transfer failed","error"); return; }
  document.getElementById("transferRecipient").value="";
  document.getElementById("transferAmount").value="";
  document.getElementById("transferNote").value="";
  showToast(json.message||"Transfer initiated!","success");
}

async function doSendMoney() {
  const btn       = document.getElementById("sendBtn");
  const recipient = document.getElementById("sendRecipient").value.trim();
  const amount    = document.getElementById("sendAmount").value;
  if (!recipient||!amount) { showToast("Fill all fields","error"); return; }
  btn.disabled=true; btn.textContent="Sending...";
  const json = await apiFetch("/payments/transfer", {
    method:"POST",
    body: JSON.stringify({recipient, amount:parseFloat(amount),
                          method:"upi",
                          note:document.getElementById("sendNote").value}),
  });
  btn.disabled=false; btn.textContent="Send 🔒";
  if (!json?.success) { showToast(json?.error||"Failed","error"); return; }
  closeModal("sendMoney");
  showToast("Money sent successfully! 🎉","success");
}