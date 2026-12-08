// ══════════════════════════════════════════════════════════════════════
//  TRANSACTIONS
// ══════════════════════════════════════════════════════════════════════
async function loadTransactions() {
  document.getElementById("allTxList").innerHTML = '<div class="page-loading"><div class="spinner"></div></div>';
  let url = `/transactions?per_page=50&sort_by=date&sort_dir=desc`;
  if (txFilterType !== "all" && txFilterType !== "pending") url += `&type=${txFilterType}`;
  if (txFilterType === "pending") url += `&status=pending`;
  if (txFilterCat) url += `&category=${encodeURIComponent(txFilterCat)}`;
  const json = await apiFetch(url);
  if (!json?.success) return;
  const txs = json.data.transactions;
  document.getElementById("allTxList").innerHTML =
    txs.length ? txs.map(txHTML).join("") : emptyState("No transactions found");
}

function filterTx(type, el) {
  document.querySelectorAll("#page-transactions .tab").forEach(t=>t.classList.remove("active"));
  el.classList.add("active");
  txFilterType = type;
  loadTransactions();
}

function filterTxCat(val) {
  txFilterCat = val;
  loadTransactions();
}

async function onSearch(val) {
  if (!accessToken) return;
  if (val.length < 2 && val.length > 0) return;
  const url = val ? `/transactions?search=${encodeURIComponent(val)}&per_page=30` : `/transactions?per_page=30`;
  const json = await apiFetch(url);
  if (!json?.success) return;
  const txs = json.data.transactions;
  const el  = document.getElementById("allTxList");
  if (el) el.innerHTML = txs.length ? txs.map(txHTML).join("") : emptyState("No results");
}

async function addTransaction() {
  const btn   = document.getElementById("addTxBtn");
  const amount = document.getElementById("txAmount").value;
  const desc   = document.getElementById("txDesc").value.trim();
  if (!amount || !desc) { showToast("Fill in all fields", "error"); return; }

  btn.disabled = true; btn.textContent = "Adding...";
  const json = await apiFetch("/transactions", {
    method: "POST",
    body: JSON.stringify({
      type:           currentTxType,
      amount:         parseFloat(amount),
      description:    desc,
      category:       document.getElementById("txCategory").value,
      payment_method: document.getElementById("txMethod").value,
      date:           document.getElementById("txDate").value,
    }),
  });
  btn.disabled = false; btn.textContent = "Add Transaction";
  if (!json?.success) { showToast(json?.error || "Failed", "error"); return; }
  closeModal("addTransaction");
  document.getElementById("txAmount").value = "";
  document.getElementById("txDesc").value   = "";
  loadDashboard();
  loadTransactions();
  showToast("Transaction added!", "success");
}