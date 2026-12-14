---
layout: page
permalink: /publications/
title: publications
nav: true
nav_order: 2
---

<!-- _pages/publications.md -->

<section aria-label="Publication statistics" class="mb-4" id="publication-statistics">
  <div class="row no-gutters text-center rounded" style="border: 1px solid var(--global-divider-color); background: var(--global-card-bg-color);">
    <div class="col-6 col-md-3 py-3 px-1">
      <div id="publication-count" style="color: var(--global-theme-color); font-size: 1.7rem; font-weight: 600;">4</div>
      <small>Journal articles</small>
    </div>
    <div class="col-6 col-md-3 py-3 px-1">
      <div id="publication-citation-total" aria-live="polite" style="color: var(--global-theme-color); font-size: 1.7rem; font-weight: 600;">&mdash;</div>
      <small>Total citations</small>
    </div>
    <div class="col-6 col-md-3 py-3 px-1">
      <div id="publication-first-author" style="color: var(--global-theme-color); font-size: 1.7rem; font-weight: 600;">1</div>
      <small>First-author papers</small>
    </div>
    <div class="col-6 col-md-3 py-3 px-1">
      <div id="publication-recent-count" style="color: var(--global-theme-color); font-size: 1.7rem; font-weight: 600;">3</div>
      <small id="publication-recent-label">Published in 2026</small>
    </div>
  </div>
  <p class="small mt-2 mb-0" id="publication-citation-source" style="color: var(--global-text-color-light);">
    Citation totals cover the journal articles listed here and use <a href="https://www.crossref.org/documentation/cited-by/">Crossref</a> data. <a href="https://scholar.google.com/citations?user=091Div0AAAAJ">Google Scholar profile</a>.
  </p>
</section>

<script defer src="{{ '/assets/js/publication-stats.js' | relative_url }}"></script>

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<div class="publications">

{% bibliography %}

</div>
