// ══════════════════════════════════════════════════════════════════════
//  BILLS
// ══════════════════════════════════════════════════════════════════════
async function loadBills() {
  const json = await apiFetch("/bills");
  if (!json?.success) return;
  const bills = json.data.bills;
  document.getElementById("billsList").innerHTML = bills.length
    ? bills.map(b=>`
        <div class="tx-item">
          <div class="tx-icon" style="background:rgba(124,106,255,.1)">${b.icon}</div>
          <div class="tx-info">
            <div class="tx-name">${b.name}</div>
            <div class="tx-meta">${b.frequency} · Due: ${b.due_date} · ${b.auto_pay?"🤖 Auto Pay":"⚠️ Manual"}</div>
          </div>
          <div style="text-align:right">
            <div class="tx-amount">${fmt(b.amount)}</div>
            <div class="tx-meta">${b.category}</div>
          </div>
          <span class="tx-status ${b.status==='due'||b.status==='overdue'?'pending':'completed'}">${b.status}</span>
          <button class="btn btn-ghost btn-sm" onclick="payBill(${b.id},this,'${b.name}')">Pay Now</button>
        </div>`).join("")
    : emptyState("No bills added yet");
}

async function payBill(id, btn, name) {
  btn.disabled=true; btn.textContent="Paying...";
  const json = await apiFetch(`/bills/${id}/pay`, {method:"POST"});
  if (!json?.success) { btn.disabled=false; btn.textContent="Pay Now"; showToast(json?.error||"Failed","error"); return; }
  btn.textContent="✓ Paid"; btn.style.color="var(--green)";
  showToast(`${name} paid!`,"success");
}

async function createBill() {
  const btn  = document.getElementById("addBillBtn");
  const name = document.getElementById("billName").value.trim();
  const amt  = document.getElementById("billAmount").value;
  const due  = document.getElementById("billDue").value;
  if (!name||!amt||!due) { showToast("Fill all fields","error"); return; }
  btn.disabled=true; btn.textContent="Adding...";
  const json = await apiFetch("/bills", {
    method:"POST",
    body: JSON.stringify({name, amount:parseFloat(amt), due_date:due,
                          frequency:document.getElementById("billFreq").value,
                          auto_pay:document.getElementById("billAuto").value==="true"}),
  });
  btn.disabled=false; btn.textContent="Add Bill";
  if (!json?.success) { showToast(json?.error||"Failed","error"); return; }
  closeModal("addBill");
  document.getElementById("billName").value="";
  document.getElementById("billAmount").value="";
  loadBills(); showToast("Bill added!","success");
}