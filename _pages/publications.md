---
layout: page
permalink: /publications/
title: Publications
description: 
nav: true
nav_order: 2
---

<!-- _pages/publications.md -->

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<!-- Filter chips (built by assets/js/effects.js from the venues on this page) -->
<div class="pub-filters" role="group" aria-label="Filter publications"></div>
<p class="pub-legend"><span class="student-mark" aria-hidden="true"></span> Student advisee</p>

<div class="publications">

{% bibliography %}

</div>
