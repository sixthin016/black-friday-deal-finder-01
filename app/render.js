// Rendering for DealDrop.
// One job: turn deals into HTML. No data fetching, no filtering here.

import { money, savedAmount, discountPct, verdictOf } from "./verdict.js";
import { CHECKED_LABEL } from "./deals.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function dealCard(d) {
  const v = verdictOf(d);
  const pct = discountPct(d);
  const pctText = pct >= 0 ? "−" + pct + "%" : "+" + Math.abs(pct) + "% over";
  const saveText = savedAmount(d) >= 0 ? "You save " + money(savedAmount(d)) : "Costs " + money(-savedAmount(d)) + " more than usual";
  const per = d.per ? esc(d.per) : "";
  return (
    '<article class="card v-' + d.verdict + '">' +
    '<div class="card-top"><span class="badge">' + v.label + '</span>' +
    '<span class="pct">' + pctText + '</span></div>' +
    '<div class="meta">' + esc(d.category) + ' · ' + esc(d.store) + '</div>' +
    '<h3>' + esc(d.title) + '</h3>' +
    '<div class="prices"><span class="now">' + money(d.price) + per + '</span>' +
    '<span class="was">' + money(d.was) + per + '</span></div>' +
    '<div class="save">' + saveText + '</div>' +
    '<p class="why">' + esc(d.why) + '</p>' +
    '<p class="src">Checked ' + CHECKED_LABEL + ' · Source: ' + esc(d.source) + '</p>' +
    '<a class="cta" href="' + esc(d.url) + '" target="_blank" rel="noopener">View deal at ' + esc(d.store) + ' →</a>' +
    '</article>'
  );
}

export function renderGrid(list, el) {
  el.innerHTML = list.length
    ? list.map(dealCard).join("")
    : '<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>';
}

export function renderStats(deals, el) {
  const stores = new Set(deals.map((d) => d.store)).size;
  const pcts = deals.map(discountPct).filter((p) => p > 0);
  const avg = pcts.length ? Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length) : 0;
  const total = deals.reduce((a, d) => a + Math.max(0, savedAmount(d)), 0);
  const lows = deals.filter((d) => d.verdict === "newlow").length;
  el.innerHTML =
    '<div class="stat"><b>' + deals.length + '</b><span>verified deals</span></div>' +
    '<div class="stat"><b>' + stores + '</b><span>stores</span></div>' +
    '<div class="stat"><b>' + avg + '%</b><span>average discount</span></div>' +
    '<div class="stat"><b>' + money(total) + '</b><span>total savings</span></div>' +
    '<div class="stat"><b>' + lows + '</b><span>new lowest prices</span></div>';
}

export function renderCompare(rows, el) {
  el.innerHTML = rows.map((c) => {
    const best = Math.min(...c.rows.map((r) => r.price));
    const cells = c.rows.map((r) =>
      '<div class="cmp-row' + (r.price === best ? " best" : "") + '">' +
      '<span class="cmp-store">' + esc(r.store) + '</span>' +
      '<span class="cmp-price">' + money(r.price) + '</span>' +
      '<span class="cmp-note">' + esc(r.note) + '</span></div>'
    ).join("");
    return '<div class="cmp-card"><h3>' + esc(c.title) + '</h3>' + cells + '</div>';
  }).join("");
}
