// ══════════════════════════════════════════════════════════════════════
//  ANALYTICS
// ══════════════════════════════════════════════════════════════════════
async function loadAnalytics() {
  const [summaryJson, catJson] = await Promise.all([
    apiFetch("/transactions/summary?months=6"),
    apiFetch("/transactions/categories"),
  ]);
  if (summaryJson?.success) {
    renderChart("analyticsChart", summaryJson.data.summary);
    const last = summaryJson.data.summary.slice(-1)[0] || {};
    document.getElementById("insightCards").innerHTML = `
      <div class="insight-card"><div class="insight-icon">📊</div><div class="insight-title">Last Month Income</div><div class="insight-value">${fmt(last.income||0)}</div></div>
      <div class="insight-card"><div class="insight-icon">💸</div><div class="insight-title">Last Month Expense</div><div class="insight-value">${fmt(last.expense||0)}</div></div>
      <div class="insight-card"><div class="insight-icon">💰</div><div class="insight-title">Net Savings</div><div class="insight-value">${fmt((last.income||0)-(last.expense||0))}</div></div>
      <div class="insight-card"><div class="insight-icon">📅</div><div class="insight-title">Avg Monthly Spend</div><div class="insight-value">${fmt(summaryJson.data.summary.reduce((s,r)=>s+(r.expense||0),0)/Math.max(1,summaryJson.data.summary.length))}</div></div>
      <div class="insight-card"><div class="insight-icon">📈</div><div class="insight-title">Avg Monthly Income</div><div class="insight-value">${fmt(summaryJson.data.summary.reduce((s,r)=>s+(r.income||0),0)/Math.max(1,summaryJson.data.summary.length))}</div></div>
      <div class="insight-card"><div class="insight-icon">🎯</div><div class="insight-title">Months Tracked</div><div class="insight-value">${summaryJson.data.summary.length}</div></div>`;
  }
  if (catJson?.success) {
    const cats = catJson.data.categories;
    document.getElementById("catBreakdown").innerHTML = cats.length
      ? cats.map(c=>`<div style="margin-bottom:14px">
          <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px">
            <span>${c.category}</span>
            <span style="font-weight:600">${fmt(c.amount)} <span style="color:var(--text2);font-size:11px">${c.percent}%</span></span>
          </div>
          <div class="budget-bar-track"><div class="budget-bar-fill" style="width:${c.percent}%;background:var(--accent)"></div></div>
        </div>`).join("")
      : emptyState("No expense data this month");
  }
}