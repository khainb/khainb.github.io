// Interaction effects for the site. Styles live in _sass/_custom.scss
// ("Interaction effects" section). Everything here is optional polish: if the
// script does not run, the page looks and works as before.
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  ready(function () {
    navbarShadow();
    navbarMarker();
    scrollReveal();
    smoothPanels();
    copyEmail();
  });

  // Soft shadow under the navbar once the page is scrolled.
  function navbarShadow() {
    var nav = document.getElementById("navbar");
    if (!nav) return;
    var update = function () {
      nav.classList.toggle("navbar-scrolled", window.scrollY > 8);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  // A marker under the current page that slides to the hovered menu item.
  function navbarMarker() {
    var list = document.querySelector("#navbar .navbar-nav");
    if (!list) return;
    var marker = document.createElement("span");
    marker.className = "nav-marker";
    marker.setAttribute("aria-hidden", "true");
    list.appendChild(marker);

    var desktop = window.matchMedia("(min-width: 576px)");
    var links = list.querySelectorAll(":scope > .nav-item > a.nav-link");

    function activeLink() {
      return list.querySelector(":scope > .nav-item.active > a.nav-link");
    }

    function moveTo(link) {
      if (!link || !desktop.matches) {
        marker.classList.remove("is-visible");
        return;
      }
      var cs = getComputedStyle(link);
      var padL = parseFloat(cs.paddingLeft) || 0;
      var padR = parseFloat(cs.paddingRight) || 0;
      var lr = link.getBoundingClientRect();
      var pr = list.getBoundingClientRect();
      marker.style.width = lr.width - padL - padR + "px";
      marker.style.transform = "translateX(" + (lr.left - pr.left + padL) + "px)";
      marker.classList.add("is-visible");
    }

    // Place it under the current page without animating from the left edge.
    function placeAtRest() {
      marker.style.transition = "none";
      moveTo(activeLink());
      void marker.offsetWidth;
      marker.style.transition = "";
    }

    links.forEach(function (link) {
      link.addEventListener("mouseenter", function () {
        moveTo(link);
      });
      link.addEventListener("focus", function () {
        moveTo(link);
      });
    });
    list.addEventListener("mouseleave", function () {
      moveTo(activeLink());
    });

    placeAtRest();
    window.addEventListener("load", placeAtRest); // after web fonts change the widths
    window.addEventListener("resize", placeAtRest);
  }

  // Items fade in as they scroll into view; heading accent bars grow in.
  // Only things below the first screen are touched, so nothing visible flickers.
  function scrollReveal() {
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    var fold = window.innerHeight;
    var below = function (el) {
      var r = el.getBoundingClientRect();
      return r.height > 0 && r.top > fold;
    };

    var items = document.querySelectorAll(
      ".news tr, .publications ol.bibliography > li, .students li.student-item, .teaching .course-list li"
    );
    var headings = document.querySelectorAll(".post article > h2");

    function finish(el) {
      el.classList.remove("reveal", "in-view");
      el.style.removeProperty("--reveal-delay");
    }

    var io = new IntersectionObserver(
      function (entries) {
        var n = 0;
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          io.unobserve(el);
          if (el.classList.contains("reveal")) {
            // Items that arrive together come in one after another.
            el.style.setProperty("--reveal-delay", Math.min(n++, 4) * 0.07 + "s");
            el.classList.add("in-view");
            // Drop the classes afterwards so the item's own hover effects work.
            setTimeout(function () {
              finish(el);
            }, 1100);
          }
          el.classList.remove("accent-pending");
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );

    items.forEach(function (el) {
      if (!below(el)) return;
      el.classList.add("reveal");
      io.observe(el);
    });
    headings.forEach(function (el) {
      if (!below(el)) return;
      el.classList.add("accent-pending");
      io.observe(el);
    });
  }

  // Abstract / Bib panels: animate to their real height, so closing is immediate.
  // common.js toggles the "open" class; this runs right after it.
  function smoothPanels() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest(".publications a.abstract, .publications a.bibtex, .publications a.award");
      if (!btn) return;
      var entry = btn.closest("li");
      if (!entry) return;
      entry.querySelectorAll(".hidden").forEach(function (panel) {
        panel.style.maxHeight = panel.classList.contains("open") ? panel.scrollHeight + 2 + "px" : "0px";
      });
    });
  }

  // Clicking the email in the header copies it and shows "Copied".
  // Ctrl/Cmd/Shift-click still opens the mail app.
  function copyEmail() {
    var link = document.querySelector('.post-header .contact-item a[href^="mailto:"]');
    if (!link || !navigator.clipboard) return;
    var item = link.closest(".contact-item");
    var tip = document.createElement("span");
    tip.className = "copied-tip";
    tip.setAttribute("role", "status");
    item.appendChild(tip);
    link.title = "Click to copy";

    var timer;
    link.addEventListener("click", function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      var address = link.getAttribute("href").replace(/^mailto:/, "");
      navigator.clipboard.writeText(address).then(
        function () {
          tip.textContent = "Copied ✓";
          tip.classList.add("is-shown");
          clearTimeout(timer);
          timer = setTimeout(function () {
            tip.classList.remove("is-shown");
          }, 1600);
        },
        function () {
          window.location.href = link.href; // clipboard blocked: open the mail app
        }
      );
    });
  }
})();
