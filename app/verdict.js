// Verdicts and money maths for DealDrop.
// One job: turn a deal's two prices into an honest, checkable signal.

export const VERDICTS = {
  newlow:  { label: "NEW LOW",      rank: 0, hint: "Lowest price found this year" },
  strong:  { label: "STRONG DEAL",  rank: 1, hint: "A real cut worth buying" },
  routine: { label: "ROUTINE",      rank: 2, hint: "A small, ordinary cut" },
  notdeal: { label: "NOT A DEAL",   rank: 3, hint: "Priced above its usual price" },
};

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function savedAmount(d) {
  return d.was - d.price;
}

// Discount percent of the usual price. Negative when the sale price is
// above the usual price (an inflated "deal").
export function discountPct(d) {
  return Math.round(((d.was - d.price) / d.was) * 100);
}

export function verdictOf(d) {
  return VERDICTS[d.verdict] || VERDICTS.routine;
}

// Sort key: verdict first (new lows on top), then biggest percent off.
export function dealScore(d) {
  return verdictOf(d).rank * 1000 - discountPct(d);
}
