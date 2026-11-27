// Entry point: wires the controls to the list, renders the list or one
// deal page from the URL hash, and keeps the hash in sync with the
// controls so every view is a shareable link.

import { CHECKED_LABEL, deals } from "./deals.js";
import { applyFilters, buildHash, parseHash, sortDeals, uniqueValues } from "./filters.js";
import { renderDeal, renderList } from "./views.js";

const app = document.getElementById("app");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const storeSelect = document.getElementById("store");
const verdictSelect = document.getElementById("verdict");
const minSelect = document.getElementById("min-discount");
const sortSelect = document.getElementById("sort");
const countLine = document.getElementById("count-line");

function fillOptions(select, values, label) {
  select.innerHTML =
    '<option value="all">All ' + label + "</option>" +
    values.map((value) => '<option value="' + value + '">' + value + "</option>").join("");
}

fillOptions(categorySelect, uniqueValues(deals, "category"), "categories");
fillOptions(storeSelect, uniqueValues(deals, "store"), "stores");
fillOptions(
  verdictSelect,
  ["new-low", "strong", "good", "routine"],
  "verdicts"
);

function readStateFromControls() {
  return {
    query: searchInput.value,
    category: categorySelect.value,
    store: storeSelect.value,
    verdict: verdictSelect.value,
    minDiscount: Number(minSelect.value),
    sort: sortSelect.value,
  };
}

function render() {
  const route = parseHash(location.hash);
  if (route.view === "deal") {
    const deal = deals.find((item) => item.id === route.id);
    app.innerHTML = deal
      ? renderDeal(deal)
      : '<p class="empty-note">That deal is not on the board. <a href="#/">Back to all deals</a></p>';
    countLine.textContent = CHECKED_LABEL;
    window.scrollTo(0, 0);
    return;
  }
  searchInput.value = route.query;
  categorySelect.value = route.category;
  storeSelect.value = route.store;
  verdictSelect.value = route.verdict;
  minSelect.value = String(route.minDiscount);
  sortSelect.value = route.sort;
  const visible = sortDeals(applyFilters(deals, route), route.sort);
  app.innerHTML = renderList(visible, route);
  countLine.textContent =
    visible.length + " of " + deals.length + " deals shown · " + CHECKED_LABEL;
}

function pushState() {
  const next = buildHash(readStateFromControls());
  if (next !== location.hash) history.replaceState(null, "", next);
  render();
}

for (const control of [searchInput, categorySelect, storeSelect, verdictSelect, minSelect, sortSelect]) {
  control.addEventListener("input", pushState);
  control.addEventListener("change", pushState);
}
document.getElementById("clear-filters").addEventListener("click", () => {
  history.replaceState(null, "", "#/");
  render();
});
window.addEventListener("hashchange", render);

render();
