// Cross-store comparison: the same product at two or three stores, side
// by side, with the cheapest row highlighted. Renders into a <section>
// on the list page, below the deal grid.

import { formatPrice } from "./verdicts.js";

export function renderComparisons(comparisons) {
  return comparisons
    .map((group) => {
      const cheapest = Math.min(...group.rows.map((row) => row.price));
      const rows = group.rows
        .map((row) => {
          const best = row.price === cheapest;
          return (
            '<tr class="' + (best ? "best-row" : "") + '">' +
            "<td>" + row.store + (best ? ' <span class="best-tag">CHEAPEST</span>' : "") + "</td>" +
            '<td class="price-cell">' + formatPrice(row.price) + "</td>" +
            "<td>" + row.note + "</td>" +
            '<td><a href="' + row.url + '" target="_blank" rel="noopener">Shop at ' + row.store + " &rarr;</a></td>" +
            "</tr>"
          );
        })
        .join("");
      return (
        '<article class="compare-card"><h3>' + group.product + "</h3>" +
        '<table class="compare-table"><thead><tr><th>Store</th><th>Price</th><th>Note</th><th></th></tr></thead>' +
        "<tbody>" + rows + "</tbody></table>" +
        '<p class="compare-verdict">' + group.verdict + "</p></article>"
      );
    })
    .join("");
}
