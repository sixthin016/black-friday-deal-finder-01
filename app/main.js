// Wiring for DealDrop.
// One job: connect the controls to the filters and keep the URL in sync.

import { DEALS, COMPARE } from "./deals.js";
import { CATEGORIES, defaultState, stateFromUrl, applyFilters } from "./filters.js";
import { renderGrid, renderStats, renderCompare } from "./render.js";

const state = stateFromUrl();
const grid = document.getElementById("grid");
const count = document.getElementById("count");
const search = document.getElementById("search");
const storeSel = document.getElementById("store");
const minSel = document.getElementById("minoff");
const sortSel = document.getElementById("sort");
const chips = document.getElementById("chips");

function refresh() {
  const list = applyFilters(DEALS, state);
  renderGrid(list, grid);
  count.textContent = list.length + " of " + DEALS.length + " deals";
  const p = new URLSearchParams();
  if (state.q) p.set("q", state.q);
  if (state.category !== "All") p.set("cat", state.category);
  if (state.store !== "All") p.set("store", state.store);
  if (state.minOff) p.set("min", String(state.minOff));
  if (state.sort !== "best") p.set("sort", state.sort);
  const qs = p.toString();
  history.replaceState(null, "", qs ? "?" + qs : location.pathname);
}

function buildChips() {
  const all = ["All", ...CATEGORIES];
  chips.innerHTML = all.map((c) =>
    '<button type="button" data-cat="' + c + '"' + (state.category === c ? ' class="on" aria-pressed="true"' : "") + '>' + c + '</button>'
  ).join("");
  chips.querySelectorAll("button").forEach((b) => {
    b.addEventListener("click", () => {
      state.category = b.dataset.cat;
      buildChips();
      refresh();
    });
  });
}

function buildStores() {
  const stores = [...new Set(DEALS.map((d) => d.store))].sort();
  storeSel.innerHTML = '<option>All</option>' + stores.map((s) => '<option>' + s + '</option>').join("");
  storeSel.value = state.store;
}

search.value = state.q;
minSel.value = String(state.minOff);
sortSel.value = state.sort;
search.addEventListener("input", () => { state.q = search.value; refresh(); });
storeSel.addEventListener("change", () => { state.store = storeSel.value; refresh(); });
minSel.addEventListener("change", () => { state.minOff = Number(minSel.value); refresh(); });
sortSel.addEventListener("change", () => { state.sort = sortSel.value; refresh(); });

buildChips();
buildStores();
renderStats(DEALS, document.getElementById("stats"));
renderCompare(COMPARE, document.getElementById("compare"));
refresh();

// Countdown to the end of Cyber Monday (US Eastern, 30 Nov 2026 23:59).
const end = new Date("2026-12-01T04:59:59Z").getTime();
const cd = document.getElementById("countdown");
function tick() {
  const ms = end - Date.now();
  if (ms <= 0) { cd.textContent = "Sale ended — prices may have changed."; return; }
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  cd.textContent = "Cyber Monday ends in " + h + "h " + String(m).padStart(2, "0") + "m " + String(s).padStart(2, "0") + "s";
}
tick();
setInterval(tick, 1000);
