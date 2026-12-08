// ══════════════════════════════════════════════════════════════════════
//  DASHBOARD
// ══════════════════════════════════════════════════════════════════════
async function loadDashboard() {
  const json = await apiFetch("/dashboard/summary");
  if (!json?.success) return;
  const d = json.data;

  // Stats
  document.getElementById("statsGrid").innerHTML = `
    <div class="stat-card blue"><div class="stat-icon blue">💰</div><div class="stat-label">Monthly Income</div><div class="stat-value">${fmt(d.stats.income)}</div><div class="stat-change ${d.stats.income_change>=0?'up':'down'}">${d.stats.income_change!=null?(d.stats.income_change>=0?'↑':'↓')+Math.abs(d.stats.income_change)+'% vs last month':'—'}</div></div>
    <div class="stat-card green"><div class="stat-icon green">📈</div><div class="stat-label">Total Savings</div><div class="stat-value">${fmt(d.stats.savings)}</div><div class="stat-change up">↑ ${d.stats.savings_rate}% savings rate</div></div>
    <div class="stat-card red"><div class="stat-icon red">📉</div><div class="stat-label">Monthly Expenses</div><div class="stat-value">${fmt(d.stats.expense)}</div><div class="stat-change ${d.stats.expense_change>=0?'down':'up'}">${d.stats.expense_change!=null?(d.stats.expense_change>=0?'↑':'↓')+Math.abs(d.stats.expense_change)+'% vs last month':'—'}</div></div>
    <div class="stat-card yellow"><div class="stat-icon yellow">🎯</div><div class="stat-label">Savings Rate</div><div class="stat-value">${d.stats.savings_rate}%</div><div class="stat-change up">This month</div></div>`;

  // Chart
  loadChartSummary("mainChart");

  // Donut
  renderDonut(d.top_categories);

  // Recent TXs
  document.getElementById("recentTxList").innerHTML =
    d.recent_transactions.length ? d.recent_transactions.map(txHTML).join("") : emptyState("No transactions yet");

  // Budgets
  document.getElementById("dashBudgetList").innerHTML =
    d.budgets.length ? d.budgets.map(budgetRow).join("") : "<div style='color:var(--text2);font-size:13px;padding:12px 0'>No budgets set up yet</div>";
}

async function loadChartSummary(elId) {
  const json = await apiFetch("/transactions/summary?months=6");
  if (!json?.success) return;
  renderChart(elId, json.data.summary);
}