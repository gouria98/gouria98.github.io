---
layout: page
permalink: /publications/
title: publications
nav: true
nav_order: 2
---

<!-- _pages/publications.md -->

<section aria-label="Citation count" class="mb-3" id="publication-statistics">
  <p class="mb-1">
    <strong>Total citations: <span id="publication-citation-total" aria-live="polite" style="color: var(--global-theme-color);">&mdash;</span></strong>
    <small style="color: var(--global-text-color-light);">(<a href="https://www.crossref.org/documentation/cited-by/">Crossref</a>)</small>
    <span aria-hidden="true"> · </span>
    <a href="https://scholar.google.com/citations?user=091Div0AAAAJ">Google Scholar profile</a>
  </p>
  <p class="small mb-0" id="publication-citation-source" style="color: var(--global-text-color-light);">Citations across the journal articles listed below.</p>
</section>

<script defer src="{{ '/assets/js/publication-stats.js' | relative_url }}"></script>

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<div class="publications">

{% bibliography %}

</div>
