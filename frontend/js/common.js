// ══════════════════════════════════════════════════════════════════════
//  CONFIG — change to your Flask server address
// ══════════════════════════════════════════════════════════════════════
// ══════════════════════════════════════════════════════════════════════
//  STATE
// ══════════════════════════════════════════════════════════════════════
let accessToken  = null;
let currentUser  = null;
let refreshToken = localStorage.getItem("spendly_refresh") || null;
let currentTxType = "expense";
let currentTransferMethod = "upi";
let txFilterType = "all";
let txFilterCat  = "";

// ══════════════════════════════════════════════════════════════════════
//  NAVIGATION
// ══════════════════════════════════════════════════════════════════════
function navigate(page, el) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
  document.getElementById("page-"+page).classList.add("active");
  const titles = {dashboard:"Dashboard",transactions:"Transactions",analytics:"Analytics",
                  budgets:"Budgets",payments:"Payment Cards",transfer:"Transfer Money",
                  bills:"Bills & Recurring",settings:"Settings"};
  document.getElementById("pageTitle").textContent = titles[page] || page;
  if (el) el.classList.add("active");
  // Lazy load page data
  if (page==="transactions")  loadTransactions();
  if (page==="analytics")     loadAnalytics();
  if (page==="budgets")       loadBudgets();
  if (page==="payments")      loadCards();
  if (page==="bills")         loadBills();
  if (page==="dashboard")     loadDashboard();
}

// ══════════════════════════════════════════════════════════════════════
//  CHART & DONUT RENDERERS
// ══════════════════════════════════════════════════════════════════════
function renderChart(id, data) {
  const el = document.getElementById(id);
  if (!el || !data || !data.length) { if(el) el.innerHTML='<div class="page-loading" style="height:140px"><span style="color:var(--text2);font-size:13px">No data yet</span></div>'; return; }
  const maxVal = Math.max(...data.map(d=>Math.max(d.income||0,d.expense||0)), 1);
  el.innerHTML = data.map(d=>{
    const ih = Math.round(((d.income||0)/maxVal)*120);
    const eh = Math.round(((d.expense||0)/maxVal)*120);
    const label = d.month ? d.month.slice(5) : "";
    return `<div class="chart-col">
      <div class="bar-wrap">
        <div class="bar income" style="height:${ih}px" title="Income: ${fmt(d.income||0)}"></div>
        <div class="bar expense" style="height:${eh}px" title="Expense: ${fmt(d.expense||0)}"></div>
      </div>
      <div class="bar-label">${label}</div>
    </div>`;
  }).join("");
}

const CAT_COLORS = ["#7c6aff","#ff6eb4","#4dc4ff","#22d3a0","#ffb84d","#ff5c7a","#a594ff"];

function renderDonut(categories) {
  if (!categories || !categories.length) {
    document.getElementById("donutChart").innerHTML="";
    document.getElementById("donutTotal").textContent="₹0";
    document.getElementById("donutLegend").innerHTML='<div style="color:var(--text2);font-size:13px">No data this month</div>';
    return;
  }
  const total = categories.reduce((s,c)=>s+c.amount,0);
  const cx=75,cy=75,r=55,stroke=22,circ=2*Math.PI*r;
  let offset=0, paths="";
  categories.slice(0,5).forEach((c,i)=>{
    const pct  = c.amount/total;
    const dash = pct*circ;
    paths += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${CAT_COLORS[i%CAT_COLORS.length]}" stroke-width="${stroke}" stroke-dasharray="${dash} ${circ-dash}" stroke-dashoffset="${-offset}" transform="rotate(-90 ${cx} ${cy})" opacity=".9"/>`;
    offset += dash;
  });
  document.getElementById("donutChart").innerHTML = paths;
  document.getElementById("donutTotal").textContent = fmt(total);
  document.getElementById("donutLegend").innerHTML = categories.slice(0,5).map((c,i)=>`
    <div class="donut-legend-item">
      <div class="donut-legend-left">
        <div class="donut-legend-dot" style="background:${CAT_COLORS[i%CAT_COLORS.length]}"></div>
        <span class="donut-legend-name">${c.category}</span>
      </div>
      <span style="font-weight:600">${fmt(c.amount)}</span>
    </div>`).join("");
}

// ══════════════════════════════════════════════════════════════════════
//  HTML HELPERS
// ══════════════════════════════════════════════════════════════════════
const CAT_ICONS = {"Food & Dining":"🍔","Shopping":"🛍️","Transport":"🚗","Housing":"🏠",
                   "Healthcare":"💊","Entertainment":"🎬","Education":"📚","Income":"💰",
                   "Utilities":"⚡","Transfer":"↔️","Payment":"💳","Business":"💼"};

function txHTML(t) {
  const credit = t.type==="income";
  const amt    = `${credit?"+":""}${fmt(t.amount)}`;
  const icon   = CAT_ICONS[t.category] || "💸";
  const bg     = credit?"rgba(34,211,160,.12)":"rgba(124,106,255,.1)";
  return `<div class="tx-item">
    <div class="tx-icon" style="background:${bg}">${icon}</div>
    <div class="tx-info">
      <div class="tx-name">${t.description}</div>
      <div class="tx-meta">${t.category} · ${t.date}</div>
    </div>
    <div style="text-align:right">
      <div class="tx-amount ${credit?'credit':''}">${amt}</div>
      <div class="tx-meta">${t.payment_method}</div>
    </div>
    <div class="tx-status ${t.status}">${t.status}</div>
  </div>`;
}

function budgetRow(b) {
  const color = b.percent>=100?"var(--red)":b.percent>=80?"var(--yellow)":"var(--green)";
  return `<div class="budget-item">
    <div class="budget-header">
      <div class="budget-name">
        <div class="dot" style="background:${b.color};box-shadow:0 0 6px ${b.color}"></div>
        ${b.icon} ${b.category}
      </div>
      <div style="color:var(--text2);font-size:12px"><span style="color:var(--text);font-weight:600">${fmt(b.spent)}</span> / ${fmt(b.limit)}</div>
    </div>
    <div class="budget-bar-track"><div class="budget-bar-fill" style="width:${b.percent}%;background:${color}"></div></div>
  </div>`;
}

function emptyState(msg) {
  return `<div style="text-align:center;padding:40px 20px;color:var(--text2)"><div style="font-size:36px;margin-bottom:12px">📭</div><div style="font-size:14px">${msg}</div></div>`;
}

function fmt(n) {
  const num = parseFloat(n)||0;
  if (num>=100000) return "₹"+(num/100000).toFixed(1)+"L";
  if (num>=1000)   return "₹"+(num/1000).toFixed(1)+"k";
  return "₹"+num.toFixed(0);
}

// ══════════════════════════════════════════════════════════════════════
//  MODAL & UI HELPERS
// ══════════════════════════════════════════════════════════════════════
function openModal(id)  { document.getElementById("modal-"+id).classList.add("open"); }
function closeModal(id) { document.getElementById("modal-"+id).classList.remove("open"); }
document.querySelectorAll(".modal-overlay").forEach(m =>
  m.addEventListener("click", e => { if (e.target===m) m.classList.remove("open"); }));

function setType(type, el) {
  currentTxType = type;
  document.querySelectorAll(".type-btn").forEach(b=>b.classList.remove("active"));
  el.classList.add("active");
}

function selectPM(el) {
  el.closest(".payment-methods").querySelectorAll(".payment-method-btn").forEach(b=>b.classList.remove("active"));
  el.classList.add("active");
  currentTransferMethod = el.querySelector(".pm-name").textContent.toLowerCase();
}

// ══════════════════════════════════════════════════════════════════════
//  TOAST
// ══════════════════════════════════════════════════════════════════════
function showToast(msg, type="info") {
  const c = document.getElementById("toastContainer");
  const t = document.createElement("div");
  t.className = `toast ${type}`;
  const icons = {success:"✅",error:"❌",info:"ℹ️"};
  t.innerHTML = `<span style="font-size:16px">${icons[type]}</span><span>${msg}</span>`;
  c.appendChild(t);
  setTimeout(()=>{ t.style.opacity="0"; t.style.transform="translateX(100px)"; t.style.transition=".3s"; setTimeout(()=>t.remove(),300); }, 3500);
}