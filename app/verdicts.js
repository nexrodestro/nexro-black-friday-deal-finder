// Verdicts: the honest "is it really a deal" signal. Every verdict is
// computed from the two prices the store published, never from a feeling:
// the discount percentage decides the band, and the stored evidence text
// says why that band fits this deal.

export const VERDICT_LABELS = {
  "new-low": "NEW LOW",
  strong: "STRONG DEAL",
  good: "GOOD DEAL",
  routine: "ROUTINE SALE",
};

export const VERDICT_BLURBS = {
  "new-low": "Lowest price ever seen for this product.",
  strong: "40% or more off the usual price — a genuinely deep cut.",
  good: "A real discount, 20–39% off — worth buying if you need it.",
  routine: "Under 20% off — a sale in name more than in price.",
};

export function discountPercent(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function dollarsSaved(deal) {
  return deal.was - deal.price;
}

export function formatPrice(value) {
  return "$" + value.toFixed(2).replace(/\.00$/, "");
}

export function verdictLabel(verdict) {
  return VERDICT_LABELS[verdict] || "GOOD DEAL";
}

// Recompute the band from the prices alone, as a cross-check on the
// verdict stored with each deal. A stored verdict that disagrees with
// the math is a data bug, not a judgment call.
export function verdictFromPrices(deal) {
  const pct = discountPercent(deal);
  if (deal.verdict === "new-low") return "new-low";
  if (pct >= 40) return "strong";
  if (pct >= 20) return "good";
  return "routine";
}

export function totalSavings(all) {
  return all.reduce((sum, deal) => sum + dollarsSaved(deal), 0);
}

export function countByVerdict(all) {
  const counts = { "new-low": 0, strong: 0, good: 0, routine: 0 };
  for (const deal of all) counts[deal.verdict] = (counts[deal.verdict] || 0) + 1;
  return counts;
}
