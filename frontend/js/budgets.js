// ══════════════════════════════════════════════════════════════════════
//  BUDGETS
// ══════════════════════════════════════════════════════════════════════
async function loadBudgets() {
  const json = await apiFetch("/budgets");
  if (!json?.success) return;
  const { budgets, total_limit, total_spent } = json.data;
  document.getElementById("budgetSummary").innerHTML =
    `Monthly budget limit: <strong style="color:var(--text)">${fmt(total_limit)}</strong> · Spent: <strong style="color:var(--red)">${fmt(total_spent)}</strong>`;
  document.getElementById("budgetCards").innerHTML = budgets.length
    ? budgets.map(b=>{
        const color = b.percent>=100?"var(--red)":b.percent>=80?"var(--yellow)":"var(--green)";
        return `<div class="card">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
            <div style="font-size:28px">${b.icon}</div>
            <span class="tx-status ${b.percent>=100?'failed':b.percent>=80?'pending':'completed'}">${b.percent>=100?"Over":b.percent>=80?"Warning":"On Track"}</span>
          </div>
          <div style="font-family:'Syne',sans-serif;font-size:15px;font-weight:700;margin-bottom:4px">${b.category}</div>
          <div style="font-size:12px;color:var(--text2);margin-bottom:16px">${fmt(b.remaining)} remaining</div>
          <div class="budget-bar-track" style="height:8px;margin-bottom:12px">
            <div class="budget-bar-fill" style="width:${b.percent}%;background:${color}"></div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:12px">
            <span style="color:var(--text2)">Spent: <strong style="color:var(--text)">${fmt(b.spent)}</strong></span>
            <span style="color:var(--text2)">Limit: <strong style="color:var(--text)">${fmt(b.limit)}</strong></span>
          </div>
        </div>`;
      }).join("")
    : `<div class="card" style="grid-column:1/-1">${emptyState("No budgets yet. Add one to start tracking!")}</div>`;
}

async function createBudget() {
  const btn = document.getElementById("addBudgetBtn");
  const limit = document.getElementById("budgetLimit").value;
  if (!limit) { showToast("Enter a budget limit", "error"); return; }
  btn.disabled=true; btn.textContent="Creating...";
  const json = await apiFetch("/budgets", {
    method: "POST",
    body: JSON.stringify({
      category: document.getElementById("budgetCat").value,
      limit: parseFloat(limit),
      period: document.getElementById("budgetPeriod").value,
    }),
  });
  btn.disabled=false; btn.textContent="Create Budget";
  if (!json?.success) { showToast(json?.error||"Failed","error"); return; }
  closeModal("addBudget");
  document.getElementById("budgetLimit").value="";
  loadBudgets(); showToast("Budget created!","success");
}