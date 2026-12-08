---
layout: about
title: About
permalink: /
subtitle: 'Assistant Professor of Statistics<span class="sep">·</span><a href="https://www.tamu.edu/">Texas A&amp;M University</a>'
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

I'm an Assistant Professor in the  [Department of Statistics](https://artsci.tamu.edu/statistics/index.html)  at [Texas A&M University](https://www.tamu.edu/index.html). I received my Ph.D. in Statistics from <a href="https://www.utexas.edu/" style="color: #bf5700;">University of Texas at Austin</a>. I graduated from  <a href="https://soict.hust.edu.vn/" style="color: #CD1628;">Hanoi University of Science and Technology</a> with a Computer Science Bachelor's degree.
Before graduate school, I was an AI Research Resident at VinAI Research (acquired by <a href="https://www.qualcomm.com/research/artificial-intelligence/ai-residency-program" style="color: #3253DC;"> Qualcomm AI Research</a>). During my PhD, I have also spent time working at <a href="https://www.amazon.science/" style="color: #FF9900;">Amazon</a>, <a href="https://www.tri.global/" style="color: #EB0A1E;">Toyota</a>, and  <a href="https://about.att.com/sites/labs" style="color: #009FDB;">AT&T</a>.

<div class="recruit" markdown="1">
**Prospective PhD students:** Please consider applying to [Statistics at Texas A&M University](https://artsci.tamu.edu/statistics/academics/graduate/statistics-doctoral-admissions.html). Admission decision is made by a graduate admissions committee.
</div>

<figure class="intro-figure">
  <video autoplay muted loop playsinline preload="auto" width="900" height="150"
         poster="{{ '/assets/intro-poster.webp' | relative_url }}"
         aria-label="3D animation of dots moving between the phrases Computational Optimal Transport, Statistical Machine Learning, and Bayesian Statistics">
    <source src="{{ '/assets/intro.mp4' | relative_url }}" type="video/mp4">
  </video>
  <figcaption>This animation is created with my proposed <a href="https://arxiv.org/abs/2604.23944">sliced-regularized optimal transport (SROT)</a>.</figcaption>
</figure>

**Research:** My research focuses on both fundamental problems and applied problems in statistics, statistical machine learning, and deep learning.

<div class="research-areas" markdown="0">
  <details class="research-card" id="optimal-transport">
    <summary>
      <span class="research-num">01</span>
      <span class="research-title">Computational Optimal Transport</span>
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
      <span class="research-title">Statistical Machine Learning</span>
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
      <span class="research-title">Geometric and Biological Data</span>
      <span class="research-summary">Models for data where each observation is a cloud of points: 3D shapes and surfaces, single-cell, and other bioinformatic data.</span>
      <span class="research-more"><span class="more-closed">Read more &rarr;</span><span class="more-open">Show less</span></span>
    </summary>
    <div class="research-detail">
      <p>Many modern datasets are collections of distributions: a 3D shape is a cloud of points in space, and a single-cell sample is a cloud of cells in gene-expression space. I develop scalable statistical models for such data. For geometric data, such as 3D point clouds and meshes, I develop models for deforming, reconstructing, and matching 3D shapes, enabling applications in medical imaging (e.g., cortical surface reconstruction) as well as computer graphics and vision. For biological data, I develop methods for clustering and comparing single-cell gene expression data and other biomedical data, such as patients' seizure diaries.</p>
    </div>
  </details>
</div>
