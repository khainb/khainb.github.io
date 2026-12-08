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
    publicationFilters();
    calmBanner();
  });

  // The homepage banner is a looping video; hold it on its first frame for
  // visitors whose system asks for reduced motion.
  function calmBanner() {
    if (!reduceMotion) return;
    document.querySelectorAll(".intro-figure video").forEach(function (v) {
      v.removeAttribute("autoplay");
      v.pause();
    });
  }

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

  // Publications page: filter chips (All, every venue on the page, Preprints,
  // Awards). Works alongside the theme's text search: typing resets the chips,
  // and picking a chip clears the search.
  function publicationFilters() {
    var bar = document.querySelector(".pub-filters");
    if (!bar) return;
    var search = document.getElementById("bibsearch");
    var items = Array.prototype.slice.call(document.querySelectorAll(".publications ol.bibliography > li"));
    if (!items.length) return;

    function venueOf(li) {
      var v = li.querySelector(".venue-name");
      return v ? v.textContent.trim() : "";
    }
    function hasAward(li) {
      return !!li.querySelector(".abbr .award");
    }

    var counts = {};
    var colors = {};
    items.forEach(function (li) {
      var v = venueOf(li);
      if (!v) return;
      counts[v] = (counts[v] || 0) + 1;
      if (!colors[v]) {
        var badge = li.querySelector("abbr.venue-badge");
        colors[v] = badge ? badge.style.getPropertyValue("--venue").trim() : "";
      }
    });

    var filters = [{ label: "All", count: items.length, test: function () { return true; } }];
    Object.keys(counts)
      .filter(function (v) { return v !== "Preprint"; })
      .sort(function (a, b) { return counts[b] - counts[a] || a.localeCompare(b); })
      .forEach(function (v) {
        filters.push({ label: v, color: colors[v], count: counts[v], test: function (li) { return venueOf(li) === v; } });
      });
    if (counts.Preprint) {
      filters.push({ label: "Preprints", color: colors.Preprint, count: counts.Preprint, test: function (li) { return venueOf(li) === "Preprint"; } });
    }
    var awards = items.filter(hasAward).length;
    if (awards) {
      filters.push({ label: "Awards", color: "#e0b000", count: awards, test: hasAward });
    }

    var buttons = filters.map(function (f, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "pub-chip";
      if (f.color) {
        var dot = document.createElement("span");
        dot.className = "chip-dot";
        dot.style.setProperty("--chip-color", f.color);
        b.appendChild(dot);
      }
      b.appendChild(document.createTextNode(f.label));
      var count = document.createElement("span");
      count.className = "chip-count";
      count.textContent = f.count;
      b.appendChild(count);
      b.addEventListener("click", function () {
        apply(i);
      });
      bar.appendChild(b);
      return b;
    });

    function setActive(i) {
      buttons.forEach(function (b, j) {
        b.classList.toggle("is-active", j === i);
        b.setAttribute("aria-pressed", j === i ? "true" : "false");
      });
    }

    function apply(i) {
      setActive(i);
      if (search) search.value = "";
      if (location.hash) history.replaceState(null, "", location.pathname + location.search);
      if (window.CSS && CSS.highlights) CSS.highlights.clear();
      document.querySelectorAll(".bibliography, .unloaded").forEach(function (el) {
        el.classList.remove("unloaded");
      });
      items.forEach(function (li) {
        li.classList.toggle("unloaded", !filters[i].test(li));
      });
      // Hide a year when none of its papers are left.
      document.querySelectorAll("h2.bibliography").forEach(function (h) {
        var ol = h.nextElementSibling;
        while (ol && ol.tagName !== "OL" && ol.tagName !== "H2") ol = ol.nextElementSibling;
        if (!ol || ol.tagName !== "OL") return;
        var empty = !ol.querySelector(":scope > li:not(.unloaded)");
        h.classList.toggle("unloaded", empty);
        ol.classList.toggle("unloaded", empty);
      });
    }

    setActive(location.hash ? -1 : 0);
    if (search) {
      search.addEventListener("input", function () {
        setActive(search.value ? -1 : 0);
      });
    }
    window.addEventListener("hashchange", function () {
      setActive(location.hash ? -1 : 0);
    });
  }
})();
