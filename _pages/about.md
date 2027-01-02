---
layout: about
title: About
permalink: /
subtitle: 'Assistant Professor<span class="sep">·</span><a href="https://www.tamu.edu/">Texas A&amp;M University</a>'
contact_info: >- # one line under the name (email and office)
  <span class="contact-item"><i class="fa-solid fa-envelope" aria-hidden="true"></i><a href="mailto:kbn397@tamu.edu">kbn397@tamu.edu</a></span>
  <span class="contact-item"><i class="fa-solid fa-location-dot" aria-hidden="true"></i><span>450G Blocker Building, 3143 TAMU, College Station, TX 77843-3143</span></span>

profile:
  align: right
  image: khai_nguyen.jpg
  image_circular: false # crops the image to make it circular

  more_info: >

[comment]: <> (    <p>555 your office number</p>)

[comment]: <> (    <p>123 your address street</p>)

[comment]: <> (    <p>Your City, State 12345</p>)

news: true # includes a list of news items
selected_papers: true # includes a list of papers marked as "selected={true}"
social: false # social icons now sit in the contact line under the name
---

I develop scalable optimal transport methods for statistics and machine learning, with applications to geometric and biological data. I'm an Assistant Professor in the [Department of Statistics and Data Science](https://artsci.tamu.edu/statistics/index.html) at <a href="https://www.tamu.edu/index.html"><img class="org-logo" src="{{ '/assets/logos/tamu.png' | relative_url }}" alt="" width="18" height="18">Texas A&amp;M University</a>.

I received my Ph.D. in Statistics from the <a href="https://www.utexas.edu/" class="org-link org-utexas"><img class="org-logo" src="{{ '/assets/logos/utexas.png' | relative_url }}" alt="" width="18" height="18">University of Texas at Austin</a> and my Bachelor's degree in Computer Science from <a href="https://soict.hust.edu.vn/" class="org-link org-hust"><img class="org-logo" src="{{ '/assets/logos/hust.png' | relative_url }}" alt="" width="18" height="18">Hanoi University of Science and Technology</a>. Before graduate school, I was an AI Research Resident at VinAI Research (acquired by <a href="https://www.qualcomm.com/research/artificial-intelligence/ai-residency-program" class="org-link org-qualcomm"><img class="org-logo" src="{{ '/assets/logos/qualcomm.png' | relative_url }}" alt="" width="18" height="18">Qualcomm AI Research</a>). During my Ph.D., I also interned at <a href="https://www.amazon.science/" class="org-link org-short org-amazon"><img class="org-logo" src="{{ '/assets/logos/amazon.png' | relative_url }}" alt="" width="18" height="18">Amazon</a>, <a href="https://www.tri.global/" class="org-link org-short org-toyota"><img class="org-logo org-logo-light" src="{{ '/assets/logos/toyota.png' | relative_url }}" alt="" width="18" height="18">Toyota</a>, and <a href="https://about.att.com/sites/labs" class="org-link org-short org-att"><img class="org-logo" src="{{ '/assets/logos/att.png' | relative_url }}" alt="" width="18" height="18">AT&amp;T</a>.

<div class="recruit" markdown="1">
**Prospective Ph.D. students:** Please consider applying to the Ph.D. program in [Statistics at Texas A&M University](https://artsci.tamu.edu/statistics/academics/graduate/statistics-doctoral-admissions.html). Admission decisions are made by a graduate admissions committee.
</div>

<figure class="intro-figure">
  <video autoplay muted loop playsinline preload="auto" width="900" height="150"
         poster="{{ '/assets/intro-poster.webp' | relative_url }}"
         aria-label="3D animation of dots moving between the phrases Computational Optimal Transport, Statistical Machine Learning, and Bayesian Statistics">
    <source src="{{ '/assets/intro.mp4' | relative_url }}" type="video/mp4">
  </video>
  <figcaption>This animation is created with my proposed <a href="https://arxiv.org/abs/2604.23944">sliced-regularized optimal transport (SROT)</a>.</figcaption>
</figure>

## Research

My research focuses on both fundamental problems and applied problems in statistics, statistical machine learning, and deep learning.

<div class="research-areas" markdown="0">
  <details class="research-card" id="optimal-transport">
    <summary>
      <span class="research-num">01</span>
      <span class="research-titlerow"><span class="research-icon" aria-hidden="true"><svg viewBox="0 0 40 40" width="40" height="40" focusable="false"><g class="ri-soft" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 2.2" stroke-linecap="round"><path d="M10 9 Q20 6 30 12"/><path d="M10 20 Q20 18 30 23"/><path d="M10 31 Q20 31 30 33"/></g><circle class="ri-gold" cx="31" cy="12" r="3.2"/><circle class="ri-gold" cx="31" cy="23" r="3.2"/><circle class="ri-gold" cx="31" cy="33" r="3.2"/><circle class="ri-move ri-m1" cx="9" cy="9" r="3.2" fill="currentColor"/><circle class="ri-move ri-m2" cx="9" cy="20" r="3.2" fill="currentColor"/><circle class="ri-move ri-m3" cx="9" cy="31" r="3.2" fill="currentColor"/></svg></span><span class="research-title">Computational Optimal Transport</span></span>
      <span class="research-summary">Scalable optimal transport through slicing: Monte Carlo methods, Radon transforms, and one-dimensional estimation, from theory to applications.</span>
      <span class="research-more"><span class="more-closed">Read more &rarr;</span><span class="more-open">Show less</span></span>
    </summary>
    <div class="research-detail">
      <p>My research makes <a href="https://en.wikipedia.org/wiki/Transportation_theory_(mathematics)">Optimal Transport</a> scalable for statistical inference (with low time complexity, space complexity, and sample complexity) through a random projection approach known as sliced optimal transport (SOT). My work focuses on three key sub-domains of SOT: Monte Carlo methods for slicing distributions, generalized and weighted Radon transform, and one-dimensional optimal transport estimation. In addition, I contribute to variational problems in SOT, such as the sliced Wasserstein barycenter, sliced Wasserstein kernels, and improving optimal transport using SOT. Finally, I broaden the applications of SOT across machine learning, statistics, and computer graphics and vision. I wrote a monograph on <a href="https://arxiv.org/pdf/2508.12519">SOT</a>, providing a synthesized introduction to the topic.</p>
    </div>
  </details>
  <details class="research-card" id="statistical-machine-learning">
    <summary>
      <span class="research-num">02</span>
      <span class="research-titlerow"><span class="research-icon" aria-hidden="true"><svg viewBox="0 0 40 40" width="40" height="40" focusable="false"><path class="ri-soft" d="M4 32 H36" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" fill="none"/><path class="ri-draw" pathLength="1" d="M4 31.5 C9 31.5 9.5 9 14 9 C18.5 9 18 24 21 24 C24 24 24.5 15.5 28 15.5 C32 15.5 32 31.5 36 31.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><g class="ri-gold"><circle cx="11" cy="36" r="1.5"/><circle cx="13.5" cy="36" r="1.5"/><circle cx="15.5" cy="36" r="1.5"/><circle cx="17.5" cy="36" r="1.5"/><circle cx="25" cy="36" r="1.5"/><circle cx="28" cy="36" r="1.5"/><circle cx="30.5" cy="36" r="1.5"/></g></svg></span><span class="research-title">Statistical Machine Learning</span></span>
      <span class="research-summary">New inference problems, from density-density regression to repulsive mixtures, and optimal transport tools for generative and representation learning.</span>
      <span class="research-more"><span class="more-closed">Read more &rarr;</span><span class="more-open">Show less</span></span>
    </summary>
    <div class="research-detail">
      <p>I formulate new inference problems, such as Bayesian multivariate density-density regression, vertical consensus inference, distributional determinantal point process mixture models, and random partition summarization with a decision-theoretic approach. I also leverage OT and SOT to improve the scalability and accuracy of statistical estimation in machine learning applications, including generative modeling, representation learning, and domain adaptation.</p>
    </div>
  </details>
  <details class="research-card" id="geometric-and-biological-data">
    <summary>
      <span class="research-num">03</span>
      <span class="research-titlerow"><span class="research-icon" aria-hidden="true"><svg viewBox="0 0 40 40" width="40" height="40" focusable="false"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="0 3.6"><circle cx="20" cy="20" r="15"/><ellipse class="ri-soft" cx="20" cy="20" rx="15" ry="5.5"/><ellipse class="ri-spin" cx="20" cy="20" rx="6" ry="15" vector-effect="non-scaling-stroke"/></g><g class="ri-gold"><circle cx="16.5" cy="17" r="1.8"/><circle cx="23" cy="15.5" r="1.8"/><circle cx="21.5" cy="24" r="1.8"/></g></svg></span><span class="research-title">Geometric and Biological Data</span></span>
      <span class="research-summary">Models for data where each observation is a cloud of points: 3D shapes and surfaces, single-cell, and other bioinformatic data.</span>
      <span class="research-more"><span class="more-closed">Read more &rarr;</span><span class="more-open">Show less</span></span>
    </summary>
    <div class="research-detail">
      <p>Many modern datasets are collections of distributions: a 3D shape is a cloud of points in space, and a single-cell sample is a cloud of cells in gene-expression space. I develop scalable statistical models for such data. For geometric data, such as 3D point clouds and meshes, I develop models for deforming, reconstructing, and matching 3D shapes, enabling applications in medical imaging (e.g., cortical surface reconstruction) as well as computer graphics and vision. For biological data, I develop methods for clustering and comparing single-cell gene expression data and other biomedical data, such as patients' seizure diaries.</p>
    </div>
  </details>
</div>

## Software

<div class="software-list" markdown="0">
  <div class="software-card">
    <a class="software-logo" href="https://sliced-transport.github.io/python-sliced-transport/" aria-hidden="true" tabindex="-1">
      <img class="software-logo-light" src="{{ '/assets/software/pst-icon.svg' | relative_url }}" alt="" width="64" height="64">
      <img class="software-logo-dark" src="{{ '/assets/software/pst-icon-dark.svg' | relative_url }}" alt="" width="64" height="64">
    </a>
    <div class="software-body">
      <h3 class="software-name"><a href="https://sliced-transport.github.io/python-sliced-transport/">PST: Python Sliced Transport</a></h3>
      <p class="software-desc">A Python library for sliced optimal transport and exact one-dimensional optimal transport, with NumPy, PyTorch and JAX on CPU and GPU. It provides distances, transport plans, barycenters, kernels and streaming versions.</p>
      <p class="software-desc">In PST, a sliced method consists of four steps: project, solve, evaluate, and reduce. You can change one step and keep the others.</p>
      <p class="software-install"><button type="button" class="software-copy" data-copy="pip install sliced-transport" title="Click to copy"><code><span class="software-prompt" aria-hidden="true">$</span> pip install sliced-transport</code><i class="fa-regular fa-copy" aria-hidden="true"></i></button><span class="copied-tip" role="status"></span></p>
      <p class="software-links">
        <a class="software-link" href="https://sliced-transport.github.io/python-sliced-transport/"><i class="fa-solid fa-globe" aria-hidden="true"></i> Website</a>
        <a class="software-link" href="https://github.com/Sliced-Transport/python-sliced-transport"><i class="fa-brands fa-github" aria-hidden="true"></i> Code</a>
        <a class="software-link" href="https://pypi.org/project/sliced-transport/"><i class="fa-brands fa-python" aria-hidden="true"></i> PyPI</a>
      </p>
    </div>
    <figure class="software-video">
      <video controls muted loop playsinline preload="none" width="720" height="720"
             poster="{{ '/assets/software/pst-video-poster.webp' | relative_url }}"
             aria-label="Video of PST without sound: a 3D bunny turns into an armadillo, a daytime photo takes the colors of a sunset, lines match two discrete measures, a simulated crescent is fitted to an observed one, and points are projected on lines and matched in sorted order">
        <source src="{{ '/assets/software/pst-video.mp4' | relative_url }}" type="video/mp4">
      </video>
    </figure>
  </div>
</div>
