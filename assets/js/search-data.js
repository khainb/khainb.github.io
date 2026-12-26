// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-students",
          title: "Students",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/students/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-2-papers-distributional-sliced-wasserstein-and-applications-to-generative-modeling-spotlight-presentation-and-improving-relational-regularized-autoencoders-with-spherical-sliced-fused-gromov-wasserstein-are-accepted-at-iclr-2021",
          title: '2 papers Distributional Sliced-Wasserstein and Applications to Generative Modeling - Spotlight Presentation and...',
          description: "",
          section: "News",},{id: "news-2-papers-improving-mini-batch-optimal-transport-via-partial-transportation-and-on-transportation-of-mini-batches-a-hierarchical-approach-are-accepted-at-icml-2022",
          title: '2 papers Improving Mini-batch Optimal Transport via Partial Transportation and On Transportation of...',
          description: "",
          section: "News",},{id: "news-4-papers-revisiting-sliced-wasserstein-on-images-from-vectorization-to-convolution-amortized-projection-optimization-for-sliced-wasserstein-generative-models-improving-transformer-with-an-admixture-of-attention-heads-and-fourierformer-transformer-meets-generalized-fourier-integral-theorem-are-accepted-at-neurips-2022",
          title: '4 papers Revisiting Sliced Wasserstein on Images: From Vectorization to Convolution, Amortized Projection...',
          description: "",
          section: "News",},{id: "news-1-paper-hierarchical-sliced-wasserstein-distance-is-accepted-at-iclr-2023",
          title: '1 paper Hierarchical Sliced Wasserstein Distance is accepted at ICLR 2023.',
          description: "",
          section: "News",},{id: "news-1-paper-self-attention-amortized-distributional-projection-optimization-for-sliced-wasserstein-point-cloud-reconstruction-is-accepted-at-icml-2023",
          title: '1 paper Self-Attention Amortized Distributional Projection Optimization for Sliced Wasserstein Point-Cloud Reconstruction is...',
          description: "",
          section: "News",},{id: "news-4-papers-energy-based-sliced-wasserstein-distance-markovian-sliced-wasserstein-distances-beyond-independent-projections-designing-robust-transformers-using-robust-kernel-density-estimation-and-minimax-optimal-rate-for-parameter-estimation-in-multivariate-deviated-models-are-accepted-at-neurips-2023",
          title: '4 papers Energy-Based Sliced Wasserstein Distance, Markovian sliced Wasserstein distances: Beyond independent projections,...',
          description: "",
          section: "News",},{id: "news-4-papers-quasi-monte-carlo-for-3d-sliced-wasserstein-spotlight-presentation-sliced-wasserstein-estimation-with-control-variates-diffeomorphic-deformation-via-sliced-wasserstein-distance-optimization-for-cortical-surface-reconstruction-and-revisiting-deep-audio-text-retrieval-through-the-lens-of-transportation-are-accepted-at-iclr-2024",
          title: '4 papers Quasi-Monte Carlo for 3D Sliced Wasserstein - Spotlight Presentation, Sliced Wasserstein...',
          description: "",
          section: "News",},{id: "news-2-papers-towards-convergence-rates-for-parameter-estimation-in-gaussian-gated-mixture-of-experts-on-parameter-estimation-in-deviated-gaussian-mixture-of-experts-are-accepted-at-aistats-2024",
          title: '2 papers Towards Convergence Rates for Parameter Estimation in Gaussian-gated Mixture of Experts,...',
          description: "",
          section: "News",},{id: "news-1-paper-integrating-efficient-optimal-transport-and-functional-maps-for-unsupervised-shape-correspondence-learning-is-accepted-at-cvpr-2024",
          title: '1 paper Integrating Efficient Optimal Transport and Functional Maps For Unsupervised Shape Correspondence...',
          description: "",
          section: "News",},{id: "news-1-paper-sliced-wasserstein-with-random-path-projecting-directions-is-accepted-at-icml-2024",
          title: '1 paper Sliced Wasserstein with Random-Path Projecting Directions is accepted at ICML 2024....',
          description: "",
          section: "News",},{id: "news-1-paper-hierarchical-hybrid-sliced-wasserstein-a-scalable-metric-for-heterogeneous-joint-distributions-is-accepted-at-neurips-2024",
          title: '1 paper Hierarchical Hybrid Sliced Wasserstein: A Scalable Metric for Heterogeneous Joint Distributions...',
          description: "",
          section: "News",},{id: "news-1-paper-towards-marginal-fairness-sliced-wasserstein-barycenter-is-accepted-at-iclr-2025",
          title: '1 paper Towards Marginal Fairness Sliced Wasserstein Barycenter is accepted at ICLR 2025....',
          description: "",
          section: "News",},{id: "news-my-proposal-summarizing-bayesian-nonparametric-mixture-posterior-sliced-optimal-transport-metrics-for-gaussian-mixtures-is-accepted-at-14th-international-conference-on-bayesian-nonparametrics-as-a-contributed-talk",
          title: 'My proposal Summarizing Bayesian Nonparametric Mixture Posterior - Sliced Optimal Transport Metrics for...',
          description: "",
          section: "News",},{id: "news-our-paper-towards-marginal-fairness-sliced-wasserstein-barycenter-is-selected-as-a-spotlight-at-iclr-2025",
          title: 'Our paper Towards Marginal Fairness Sliced Wasserstein Barycenter is selected as a spotlight...',
          description: "",
          section: "News",},{id: "news-i-m-thrilled-to-be-awarded-a-ut-austin-outstanding-graduate-research-fellowship-which-is-a-merit-based-fellowship-awarded-based-on-academic-achievements-research-accomplishments-and-potential-for-future-contributions",
          title: 'I’m thrilled to be awarded a UT Austin Outstanding Graduate Research Fellowship which...',
          description: "",
          section: "News",},{id: "news-i-m-thrilled-to-be-awarded-a-travel-grant-for-international-conference-on-bayesian-nonparametrics-bnp-14",
          title: 'I’m thrilled to be awarded a travel grant for International Conference on Bayesian...',
          description: "",
          section: "News",},{id: "news-my-proposal-summarizing-bayesian-nonparametric-mixture-posterior-sliced-optimal-transport-metrics-for-gaussian-mixtures-is-accepted-at-the-bayesian-young-statisticians-meeting-2025-as-a-talk-in-a-session-with-discussion",
          title: 'My proposal Summarizing Bayesian Nonparametric Mixture Posterior - Sliced Optimal Transport Metrics for...',
          description: "",
          section: "News",},{id: "news-1-paper-lightspeed-geometric-dataset-distance-via-sliced-optimal-transport-is-accepted-at-icml-2025",
          title: '1 paper Lightspeed Geometric Dataset Distance via Sliced Optimal Transport is accepted at...',
          description: "",
          section: "News",},{id: "news-1-paper-unbiased-sliced-wasserstein-kernels-for-high-quality-audio-captioning-is-accepted-at-neurips-2025",
          title: '1 paper Unbiased Sliced Wasserstein Kernels for High-Quality Audio Captioning is accepted at...',
          description: "",
          section: "News",},{id: "news-i-m-honored-to-have-been-invited-to-participate-in-the-inaugural-meta-phd-forum-joining-80-ph-d-students-from-around-the-world",
          title: 'I’m honored to have been invited to participate in the inaugural Meta PhD...',
          description: "",
          section: "News",},{id: "news-my-monograph-an-introduction-to-sliced-optimal-transport-is-published-at-foundations-and-trends-in-computer-graphics-and-vision",
          title: 'My monograph An Introduction to Sliced Optimal Transport is published at Foundations and...',
          description: "",
          section: "News",},{id: "news-1-paper-fast-estimation-of-wasserstein-distances-via-regression-on-sliced-wasserstein-distances-is-accepted-at-iclr-2026",
          title: '1 paper Fast Estimation of Wasserstein Distances via Regression on Sliced Wasserstein Distances...',
          description: "",
          section: "News",},{id: "news-1-paper-summarizing-nonparametric-bayesian-mixture-posterior-sliced-optimal-transport-metrics-for-gaussian-mixtures-is-accepted-at-journal-of-computational-and-graphical-statistics",
          title: '1 paper Summarizing Nonparametric Bayesian Mixture Posterior–Sliced Optimal Transport Metrics for Gaussian Mixtures...',
          description: "",
          section: "News",},{id: "news-i-m-honored-to-have-been-selected-as-a-schmidt-science-fellows-finalist",
          title: 'I’m honored to have been selected as a Schmidt Science Fellows Finalist.',
          description: "",
          section: "News",},{id: "news-i-m-honored-to-receive-the-bartroff-family-award-for-research-excellence-from-department-of-statistics-and-data-sciences-at-ut-austin",
          title: 'I’m honored to receive the Bartroff Family Award for Research Excellence from Department...',
          description: "",
          section: "News",},{id: "news-1-paper-streaming-sliced-optimal-transport-is-accepted-at-icml-2026",
          title: '1 paper Streaming Sliced Optimal Transport is accepted at ICML 2026.',
          description: "",
          section: "News",},{id: "news-i-m-thrilled-to-share-that-i-successfully-defended-my-phd-dissertation",
          title: 'I’m thrilled to share that I successfully defended my PhD dissertation.',
          description: "",
          section: "News",},{id: "news-2-papers-sliced-regularized-optimal-transport-and-vertical-consensus-inference-for-high-dimensional-random-partition-are-accepted-at-stai-x-2026-poster-track",
          title: '2 papers Sliced-Regularized Optimal Transport and Vertical Consensus Inference for High-Dimensional Random Partition...',
          description: "",
          section: "News",},{id: "news-our-paper-vertical-consensus-inference-for-high-dimensional-random-partition-received-the-stellar-abstract-award-at-stai-x-2026-poster-track",
          title: 'Our paper Vertical Consensus Inference for High-Dimensional Random Partition received the Stellar Abstract...',
          description: "",
          section: "News",},{id: "news-i-will-serve-as-an-area-chair-for-iclr-2027",
          title: 'I will serve as an Area Chair for ICLR 2027.',
          description: "",
          section: "News",},{id: "news-1-paper-amortized-optimal-transport-from-sliced-potentials-is-accepted-at-neurips-2026",
          title: '1 paper Amortized Optimal Transport from Sliced Potentials is accepted at NeurIPS 2026....',
          description: "",
          section: "News",},{id: "news-i-will-serve-as-an-area-chair-for-aistats-2027",
          title: 'I will serve as an Area Chair for AISTATS 2027.',
          description: "",
          section: "News",},{id: "news-i-will-serve-as-an-area-chair-for-icml-2027",
          title: 'I will serve as an Area Chair for ICML 2027.',
          description: "",
          section: "News",},{id: "news-1-paper-sliced-orlicz-wasserstein-is-accepted-at-iclr-2027",
          title: '1 paper Sliced Orlicz-Wasserstein is accepted at ICLR 2027.',
          description: "",
          section: "News",},{id: "news-i-released-pst-python-sliced-transport-a-python-library-for-sliced-optimal-transport-website-code-pypi",
          title: 'I released PST: Python Sliced Transport, a Python library for sliced optimal transport...',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6B%62%6E%33%39%37@%74%61%6D%75.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/khainb", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/khai-nguyen-307895155", "_blank");
        },
      },{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Socials',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Khai-Nguyen-37/", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=im5fNaQAAAAJ", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/khainb_ml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
