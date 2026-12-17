---
layout: page
permalink: /publications/
title: Publications
description: 
nav: true
nav_order: 1
---

<!-- _pages/publications.md -->

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<!-- Filter chips (built by assets/js/effects.js from the venues on this page) -->
<div class="pub-filters" role="group" aria-label="Filter publications"></div>
<p class="pub-legend"><span class="legend-item"><span class="student-mark" aria-hidden="true"></span> Student advisee</span><span class="legend-item"><sup class="legend-star">*</sup> Equal contribution</span></p>

<div class="publications">

{% bibliography %}

</div>
