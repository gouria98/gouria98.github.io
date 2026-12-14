/* Keep the publication summary and individual citation counts in agreement. */
(function () {
  "use strict";
  const summary = document.getElementById("publication-statistics");
  if (!summary) return;
  const articles = Array.from(document.querySelectorAll(".publications [data-publication-article]"));
  if (!articles.length) return;
  const byId = (id) => document.getElementById(id);
  byId("publication-count").textContent = articles.length;
  byId("publication-first-author").textContent = articles.filter((article) => article.dataset.publicationFirstAuthor === "true").length;
  const years = articles.map((article) => Number(article.dataset.publicationYear)).filter((year) => Number.isInteger(year) && year > 1900);
  if (years.length) {
    const latestYear = Math.max(...years);
    byId("publication-recent-count").textContent = years.filter((year) => year === latestYear).length;
    byId("publication-recent-label").textContent = "Published in " + latestYear;
  }

  const cacheKey = "publication-crossref-v1";
  const maxAge = 6 * 60 * 60 * 1000;
  let cache = {};
  try {
    const stored = JSON.parse(localStorage.getItem(cacheKey) || "{}");
    if (stored && typeof stored === "object") cache = stored;
  } catch (_) {
    // The citation counts also work when browser storage is unavailable.
  }

  async function citationCount(doi) {
    const cached = cache[doi];
    if (cached && Number.isInteger(cached.count) && cached.count >= 0 && Date.now() - cached.time < maxAge) return cached.count;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);
    try {
      const response = await fetch("https://api.crossref.org/works/" + encodeURIComponent(doi), { signal: controller.signal });
      if (!response.ok) throw new Error("Citation lookup failed");
      const result = await response.json();
      const count = result.message["is-referenced-by-count"];
      if (!Number.isInteger(count) || count < 0) throw new Error("Missing citation count");
      cache[doi] = { count: count, time: Date.now() };
      return count;
    } finally {
      clearTimeout(timer);
    }
  }

  async function updateCitations() {
    const counts = new Map();
    let incomplete = false;
    for (const article of articles) {
      const doi = (article.dataset.publicationDoi || "").trim().toLowerCase();
      const label = article.querySelector("[data-crossref-citations]");
      if (!doi || !label) {
        incomplete = true;
        continue;
      }
      try {
        const count = counts.has(doi) ? counts.get(doi) : await citationCount(doi);
        counts.set(doi, count);
        label.textContent = count.toLocaleString() + (count === 1 ? " citation" : " citations") + " (Crossref)";
        label.hidden = false;
        // Retain the existing Dimensions badge as a fallback if Crossref is unavailable.
        article.querySelectorAll(".__dimensions_badge_embed__").forEach((badge) => {
          badge.style.display = "none";
        });
      } catch (_) {
        incomplete = true;
      }
    }
    try {
      localStorage.setItem(cacheKey, JSON.stringify(cache));
    } catch (_) {
      // Storage is optional.
    }
    if (!incomplete && counts.size) {
      const total = Array.from(counts.values()).reduce((sum, count) => sum + count, 0);
      byId("publication-citation-total").textContent = total.toLocaleString();
    } else {
      byId("publication-citation-total").textContent = "—";
      byId("publication-citation-source").append(document.createTextNode(" Total temporarily unavailable; individual Dimensions badges may be shown as a fallback."));
    }
  }
  updateCitations();
})();
