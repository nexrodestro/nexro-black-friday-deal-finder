// Search, filter and sort. Pure functions over the deals list, so the
// list view, the detail view and the screenshot states all share one
// behavior. State lives in the URL hash, so a filtered view is a link.

export function uniqueValues(all, key) {
  return [...new Set(all.map((deal) => deal[key]))].sort();
}

export function applyFilters(all, state) {
  const query = (state.query || "").trim().toLowerCase();
  return all.filter((deal) => {
    if (query) {
      const haystack = (deal.title + " " + deal.store + " " + deal.category).toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    if (state.category && state.category !== "all" && deal.category !== state.category) return false;
    if (state.store && state.store !== "all" && deal.store !== state.store) return false;
    if (state.verdict && state.verdict !== "all" && deal.verdict !== state.verdict) return false;
    if (state.minDiscount && deal.price / deal.was > 1 - state.minDiscount / 100) return false;
    return true;
  });
}

export function sortDeals(all, sortKey) {
  const list = [...all];
  const pct = (deal) => 1 - deal.price / deal.was;
  switch (sortKey) {
    case "biggest-saving":
      return list.sort((a, b) => b.was - b.price - (a.was - a.price));
    case "biggest-percent":
      return list.sort((a, b) => pct(b) - pct(a));
    case "price-low":
      return list.sort((a, b) => a.price - b.price);
    case "price-high":
      return list.sort((a, b) => b.price - a.price);
    case "new-low-first":
      return list.sort((a, b) => {
        const rank = (v) => ({ "new-low": 0, strong: 1, good: 2, routine: 3 })[v];
        return rank(a.verdict) - rank(b.verdict) || pct(b) - pct(a);
      });
    default:
      return list;
  }
}

// Parse "#/deal/<id>" or "#/?query=...&category=...&store=...&verdict=...&min=...&sort=..."
export function parseHash(hash) {
  const raw = (hash || "").replace(/^#/, "");
  if (raw.startsWith("/deal/")) {
    return { view: "deal", id: decodeURIComponent(raw.slice(6).split("?")[0]) };
  }
  const params = new URLSearchParams(raw.replace(/^\/?\?/, ""));
  return {
    view: "list",
    query: params.get("query") || "",
    category: params.get("category") || "all",
    store: params.get("store") || "all",
    verdict: params.get("verdict") || "all",
    minDiscount: Number(params.get("min") || 0),
    sort: params.get("sort") || "biggest-percent",
  };
}

export function buildHash(state) {
  const params = new URLSearchParams();
  if (state.query) params.set("query", state.query);
  if (state.category && state.category !== "all") params.set("category", state.category);
  if (state.store && state.store !== "all") params.set("store", state.store);
  if (state.verdict && state.verdict !== "all") params.set("verdict", state.verdict);
  if (state.minDiscount) params.set("min", String(state.minDiscount));
  if (state.sort && state.sort !== "biggest-percent") params.set("sort", state.sort);
  const query = params.toString();
  return query ? "#/?" + query : "#/";
}
