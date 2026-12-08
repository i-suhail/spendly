// ══════════════════════════════════════════════════════════════════════
//  CARDS
// ══════════════════════════════════════════════════════════════════════
async function loadCards() {
  const json = await apiFetch("/payments/cards");
  if (!json?.success) return;
  const cards = json.data.cards;
  document.getElementById("paymentCardsList").innerHTML = cards.length
    ? cards.map(c=>`
        <div class="payment-card ${c.card_type}">
          <div class="card-chip"></div>
          <div class="card-number">•••• •••• •••• ${c.last_four}</div>
          <div class="card-footer">
            <div>
              <div class="card-name">${c.cardholder}</div>
              <div class="card-expiry">Exp: ${c.expiry}${c.bank_name?" · "+c.bank_name:""}</div>
            </div>
            <div style="font-weight:800;font-family:'Syne',sans-serif;font-size:14px;color:rgba(255,255,255,.7)">${c.card_type.toUpperCase()}</div>
          </div>
        </div>`).join("")
    : '<div style="color:var(--text2);font-size:14px;padding:20px">No cards added yet</div>';

  // Card limits
  document.getElementById("cardLimits").innerHTML = cards.filter(c=>c.credit_limit).map(c=>{
    const pct = 0; // would need transaction data per card
    return `<div style="margin-bottom:18px">
      <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:8px">
        <span>${c.bank_name||c.card_type} ••••${c.last_four}</span>
        <span style="color:var(--text2)">Limit: ${fmt(c.credit_limit)}</span>
      </div>
      <div class="budget-bar-track" style="height:8px"><div class="budget-bar-fill" style="width:${pct}%;background:var(--accent)"></div></div>
    </div>`;
  }).join("") || '<div style="color:var(--text2);font-size:13px">No credit limits set</div>';

  // Recent txs for cards page
  const txJson = await apiFetch("/transactions?per_page=6");
  if (txJson?.success) {
    document.getElementById("cardTxList").innerHTML = txJson.data.transactions.map(txHTML).join("");
  }
}

async function addCard() {
  const btn   = document.getElementById("addCardBtn");
  const last4 = document.getElementById("cardLast4").value;
  const ch    = document.getElementById("cardHolder").value.trim();
  const month = document.getElementById("cardMonth").value;
  const year  = document.getElementById("cardYear").value;
  if (!last4||!ch||!month||!year) { showToast("Fill all required fields","error"); return; }
  btn.disabled=true; btn.textContent="Adding...";
  const json = await apiFetch("/payments/cards", {
    method:"POST",
    body: JSON.stringify({last_four:last4, cardholder:ch,
                          expiry_month:parseInt(month), expiry_year:parseInt(year),
                          card_type:document.getElementById("cardType").value,
                          bank_name:document.getElementById("cardBank").value,
                          credit_limit:document.getElementById("cardLimit").value||null}),
  });
  btn.disabled=false; btn.textContent="Add Card 🔒";
  if (!json?.success) { showToast(json?.error||"Failed","error"); return; }
  closeModal("addCard");
  document.getElementById("cardLast4").value="";
  document.getElementById("cardHolder").value="";
  loadCards(); showToast("Card added!","success");
}