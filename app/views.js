// Views: the HTML for the list page and the single-deal page. The list
// shows every matching deal as a card; the deal page shows one deal with
// its full verdict evidence, the discount math and the store link.

import { CHECKED_LABEL, comparisons, deals } from "./deals.js";
import { countByVerdict, discountPercent, dollarsSaved, formatPrice, totalSavings, verdictLabel, VERDICT_BLURBS } from "./verdicts.js";
import { renderComparisons } from "./compare.js";

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function dealCard(deal) {
  const pct = discountPercent(deal);
  return (
    '<article class="deal-card verdict-' + deal.verdict + '">' +
    '<div class="card-top"><span class="category">' + escapeHtml(deal.category) + "</span>" +
    '<span class="verdict-pill">' + verdictLabel(deal.verdict) + "</span></div>" +
    '<h3><a href="#/deal/' + deal.id + '">' + escapeHtml(deal.title) + "</a></h3>" +
    '<p class="store-line">' + escapeHtml(deal.store) + ' &middot; <span class="discount-badge">-' + pct + "%</span></p>" +
    '<p class="price-line"><span class="sale-price">' + formatPrice(deal.price) + '</span> <span class="was-price">' + formatPrice(deal.was) + "</span></p>" +
    '<p class="save-line">You save ' + formatPrice(dollarsSaved(deal)) + "</p>" +
    '<p class="evidence">' + escapeHtml(deal.evidence) + "</p>" +
    '<p class="checked-line">' + CHECKED_LABEL + " &middot; " + escapeHtml(deal.source) + "</p>" +
    '<a class="store-link" href="' + deal.url + '" target="_blank" rel="noopener">Check it at ' + escapeHtml(deal.store) + " &rarr;</a>" +
    "</article>"
  );
}

export function renderStats(all) {
  const counts = countByVerdict(all);
  const saved = totalSavings(all);
  return (
    '<section class="stats-bar" aria-label="Board totals">' +
    "<div><strong>" + all.length + "</strong><span>real deals checked</span></div>" +
    "<div><strong>" + counts["new-low"] + "</strong><span>new all-time lows</span></div>" +
    "<div><strong>" + counts.strong + "</strong><span>strong deals (40%+ off)</span></div>" +
    "<div><strong>" + formatPrice(saved) + "</strong><span>total savings if you bought one of each</span></div>" +
    "</section>"
  );
}

export function renderList(visible, state) {
  const cards = visible.map(dealCard).join("");
  const empty =
    '<p class="empty-note">No deals match those filters. Clear the search or loosen a filter to see the full board.</p>';
  return (
    renderStats(deals) +
    '<section class="results-head"><h2>' +
    visible.length + " deal" + (visible.length === 1 ? "" : "s") +
    (state.query ? ' matching &ldquo;' + escapeHtml(state.query) + "&rdquo;" : "") +
    "</h2></section>" +
    '<section class="deal-grid">' + (cards || empty) + "</section>" +
    '<section class="compare-section"><h2>Same product, different stores — who is really cheapest?</h2>' +
    renderComparisons(comparisons) +
    "</section>"
  );
}

export function renderDeal(deal) {
  const pct = discountPercent(deal);
  const same = comparisons.find((group) =>
    group.rows.some((row) => row.url === deal.url) ||
    deal.title.startsWith(group.product.slice(0, 20))
  );
  return (
    '<article class="deal-page">' +
    '<p class="back-link"><a href="#/">&larr; Back to all deals</a></p>' +
    '<div class="card-top"><span class="category">' + escapeHtml(deal.category) + "</span>" +
    '<span class="verdict-pill">' + verdictLabel(deal.verdict) + "</span></div>" +
    "<h2>" + escapeHtml(deal.title) + "</h2>" +
    '<p class="store-line">Sold by ' + escapeHtml(deal.store) + "</p>" +
    '<p class="price-line big"><span class="sale-price">' + formatPrice(deal.price) + '</span> <span class="was-price">' + formatPrice(deal.was) + "</span> " +
    '<span class="discount-badge">-' + pct + "%</span></p>" +
    '<p class="save-line">You save ' + formatPrice(dollarsSaved(deal)) + " (" + pct + "% off the usual price)</p>" +
    '<section class="evidence-box"><h3>Is it really a deal?</h3>' +
    "<p><strong>" + verdictLabel(deal.verdict) + ".</strong> " + VERDICT_BLURBS[deal.verdict] + "</p>" +
    "<p>" + escapeHtml(deal.evidence) + "</p>" +
    "<ul><li>Sale price: <strong>" + formatPrice(deal.price) + "</strong></li>" +
    "<li>Usual price: <strong>" + formatPrice(deal.was) + "</strong></li>" +
    "<li>Discount: <strong>" + pct + "% — " + formatPrice(dollarsSaved(deal)) + " saved</strong></li>" +
    "<li>" + CHECKED_LABEL + "</li>" +
    "<li>Price read from: " + escapeHtml(deal.source) + "</li></ul></section>" +
    (same
      ? '<section class="compare-section"><h3>Same product elsewhere</h3>' + renderComparisons([same]) + "</section>"
      : "") +
    '<p><a class="store-link big" href="' + deal.url + '" target="_blank" rel="noopener">Check it at ' + escapeHtml(deal.store) + " &rarr;</a></p>" +
    '<p class="checked-line">Prices change during Black Friday week — the store page is the final word. ' + CHECKED_LABEL + ".</p>" +
    "</article>"
  );
}
