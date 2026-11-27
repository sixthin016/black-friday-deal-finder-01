// Filtering and sorting for DealDrop.
// One job: given the deal list and a filter state, return the deals to show.

import { discountPct, dealScore, savedAmount } from "./verdict.js";

export const CATEGORIES = ["Audio", "Tech", "TV", "Gaming", "Smart Home", "Home", "Kitchen", "Beauty", "Toys", "Fashion", "Streaming"];

export function defaultState() {
  return { q: "", category: "All", store: "All", minOff: 0, sort: "best" };
}

export function stateFromUrl() {
  const s = defaultState();
  const p = new URLSearchParams(location.search);
  if (p.get("q")) s.q = p.get("q");
  if (p.get("cat")) s.category = p.get("cat");
  if (p.get("store")) s.store = p.get("store");
  if (p.get("min")) s.minOff = Number(p.get("min")) || 0;
  if (p.get("sort")) s.sort = p.get("sort");
  return s;
}

export function applyFilters(deals, s) {
  const q = s.q.trim().toLowerCase();
  let out = deals.filter((d) => {
    if (s.category !== "All" && d.category !== s.category) return false;
    if (s.store !== "All" && d.store !== s.store) return false;
    if (s.minOff > 0 && discountPct(d) < s.minOff) return false;
    if (q && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  if (s.sort === "best") out = out.slice().sort((a, b) => dealScore(a) - dealScore(b));
  else if (s.sort === "pct") out = out.slice().sort((a, b) => discountPct(b) - discountPct(a));
  else if (s.sort === "save") out = out.slice().sort((a, b) => savedAmount(b) - savedAmount(a));
  else if (s.sort === "low") out = out.slice().sort((a, b) => a.price - b.price);
  else if (s.sort === "high") out = out.slice().sort((a, b) => b.price - a.price);
  return out;
}
