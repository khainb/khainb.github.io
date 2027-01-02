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
    copyInstall();
    softwareVideo();
    publicationFilters();
    calmBanner();
    researchCards();
    themeCircle();
    cardSpotlight();
    scrollProgress();
    newsPulse();
    sharpZoom();
    analytics();
  });

  // Google Analytics events (only when gtag is on the page; see _includes/scripts.liquid).
  // One delegated listener, so nothing here changes how the page behaves.
  //   paper_link      a PDF / arXiv / Code / BibTeX / Abstract / ... button on a paper
  //   email_click     the email address in the header (copy or mail app)
  //   cv_open         the CV page or PDF
  //   phd_apply_click the "Prospective PhD students" link
  //   profile_click   Scholar, GitHub, LinkedIn, ... icons in the header
  //   research_area   a research card opened on the homepage
  //   pub_filter      a venue chip on the Publications page
  //   search          a search typed into the Publications search box
  function analytics() {
    function track(name, params) {
      if (typeof window.gtag === "function") window.gtag("event", name, params || {});
    }
    function clean(text) {
      return (text || "").replace(/\s+/g, " ").trim().slice(0, 100);
    }

    document.addEventListener(
      "click",
      function (e) {
        var el = e.target.closest("a, summary, button");
        if (!el) return;

        var paper = el.closest(".publications ol.bibliography > li");
        if (paper && el.closest(".links")) {
          var entry = paper.querySelector("[id]");
          var venue = paper.querySelector(".venue-name");
          track("paper_link", {
            link_type: clean(el.textContent) || "link",
            paper_id: entry ? entry.id : "",
            paper_title: clean((paper.querySelector(".title") || {}).textContent),
            venue: venue ? clean(venue.textContent) : "",
            page_section: el.closest(".post article") && location.pathname === "/" ? "homepage" : "publications",
          });
          return;
        }

        var href = el.getAttribute("href") || "";
        if (href.indexOf("mailto:") === 0) return track("email_click", { location: el.closest("header") ? "header" : "page" });
        if (/\/cv\/?$|cv\.pdf$/i.test(href)) return track("cv_open", { link_url: href });
        if (el.closest(".recruit")) return track("phd_apply_click", { link_url: href });
        if (el.closest(".contact-icons, .social, .contact-info") && /^https?:/.test(href)) {
          return track("profile_click", { profile: el.getAttribute("title") || el.getAttribute("aria-label") || new URL(href).hostname });
        }

        var card = el.closest(".research-card");
        if (card && el.tagName === "SUMMARY" && !card.classList.contains("is-active")) {
          return track("research_area", { area: clean((card.querySelector(".research-title") || {}).textContent) });
        }

        if (el.classList.contains("pub-chip")) {
          return track("pub_filter", { filter: el.getAttribute("data-filter") });
        }
      },
      true
    );

    var search = document.getElementById("bibsearch");
    if (search) {
      var timer;
      search.addEventListener("input", function () {
        clearTimeout(timer);
        timer = setTimeout(function () {
          var q = clean(search.value);
          if (q.length >= 3) track("search", { search_term: q });
        }, 1500);
      });
    }
  }

  // Research cards on the homepage. Each card is a <details> (works without JS).
  // With JS, a click opens a full-width panel under the card's row, with a caret
  // pointing at the card; switching cards slides the caret and swaps the text.
  function researchCards() {
    var grid = document.querySelector(".research-areas");
    if (!grid) return;
    var cards = Array.prototype.slice.call(grid.querySelectorAll("details.research-card"));
    if (!cards.length) return;
    var EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";
    var active = null;

    grid.classList.add("research-js");
    var panel = document.createElement("div");
    panel.className = "research-panel";
    panel.id = "research-panel";
    panel.setAttribute("role", "region");
    panel.hidden = true;
    panel.innerHTML =
      '<div class="research-panel-box"><button type="button" class="research-close" aria-label="Close">&times;</button>' +
      '<div class="research-panel-text"></div></div>';
    var box = panel.querySelector(".research-panel-box");
    var text = panel.querySelector(".research-panel-text");

    function lastInRow(card) {
      var top = card.offsetTop;
      var last = card;
      cards.forEach(function (c) {
        if (c.offsetTop === top && c.compareDocumentPosition(last) & Node.DOCUMENT_POSITION_PRECEDING) last = c;
      });
      return last;
    }

    function placeCaret(card) {
      var x = card.getBoundingClientRect().left + card.offsetWidth / 2 - grid.getBoundingClientRect().left;
      box.style.setProperty("--caret-x", x + "px");
    }

    function setActive(card) {
      cards.forEach(function (c) {
        var on = c === card;
        c.classList.toggle("is-active", on);
        c.querySelector("summary").setAttribute("aria-expanded", on ? "true" : "false");
      });
      active = card;
    }

    function open(card) {
      var wasOpen = !panel.hidden;
      var h0 = wasOpen ? panel.offsetHeight : 0;
      var rowEnd = lastInRow(card);
      var moving = wasOpen && rowEnd.nextElementSibling !== panel;
      setActive(card);
      text.innerHTML = card.querySelector(".research-detail").innerHTML;
      panel.setAttribute("aria-label", card.querySelector(".research-title").textContent);
      if (moving || !wasOpen) rowEnd.after(panel);
      panel.hidden = false;
      placeCaret(card);
      if (reduceMotion || !panel.animate) return;
      var h1 = panel.offsetHeight;
      var from = moving ? 0 : h0;
      panel.animate(
        [
          { height: from + "px", marginTop: from ? "0px" : "-1rem", opacity: from ? 1 : 0 },
          { height: h1 + "px", marginTop: "0px", opacity: 1 },
        ],
        { duration: 420, easing: EASE }
      );
      text.animate(
        [
          { opacity: 0, transform: "translateY(6px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 320, delay: wasOpen ? 60 : 140, easing: "ease-out", fill: "backwards" }
      );
      var r = panel.getBoundingClientRect();
      var bottom = r.top + h1;
      if (bottom > window.innerHeight - 16) {
        window.scrollBy({ top: Math.min(bottom - window.innerHeight + 32, card.getBoundingClientRect().top - 80), behavior: "smooth" });
      }
    }

    function close() {
      setActive(null);
      if (reduceMotion || !panel.animate) {
        panel.hidden = true;
        return;
      }
      var anim = panel.animate(
        [
          { height: panel.offsetHeight + "px", marginTop: "0px", opacity: 1 },
          { height: "0px", marginTop: "-1rem", opacity: 0 },
        ],
        { duration: 320, easing: EASE }
      );
      anim.onfinish = function () {
        if (!active) panel.hidden = true;
      };
    }

    cards.forEach(function (card) {
      var summary = card.querySelector("summary");
      summary.setAttribute("aria-controls", "research-panel");
      summary.setAttribute("aria-expanded", "false");
      summary.addEventListener("click", function (e) {
        e.preventDefault();
        if (active === card) close();
        else open(card);
      });
    });
    panel.querySelector(".research-close").addEventListener("click", function () {
      var card = active;
      close();
      if (card) card.querySelector("summary").focus();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && active) close();
    });
    window.addEventListener("resize", function () {
      if (!active) return;
      var rowEnd = lastInRow(active);
      if (rowEnd.nextElementSibling !== panel) rowEnd.after(panel);
      placeCaret(active);
    });
  }


  // Light/dark switch: the new theme grows as a circle from the toggle button.
  // Needs View Transitions (Chrome, Edge, Safari 18+); elsewhere theme.js runs alone.
  function themeCircle() {
    var btn = document.getElementById("light-toggle");
    if (!btn || reduceMotion || !document.startViewTransition) return;
    var root = document.documentElement;
    document.addEventListener(
      "click",
      function (e) {
        if (!e.target.closest || !e.target.closest("#light-toggle")) return;
        if (typeof toggleThemeSetting !== "function") return; // from theme.js
        e.stopImmediatePropagation(); // theme.js's own listener would toggle a second time
        var r = btn.getBoundingClientRect();
        var x = r.left + r.width / 2;
        var y = r.top + r.height / 2;
        var radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
        root.classList.add("theme-vt");
        var vt = document.startViewTransition(function () {
          toggleThemeSetting();
          root.classList.remove("transition"); // no color fade on top of the circle
        });
        vt.ready.then(function () {
          root.animate(
            { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + radius + "px at " + x + "px " + y + "px)"] },
            { duration: 600, easing: "cubic-bezier(0.4, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" }
          );
        });
        vt.finished.then(
          function () { root.classList.remove("theme-vt"); },
          function () { root.classList.remove("theme-vt"); }
        );
      },
      true
    );
  }

  // Research cards: a soft spotlight follows the mouse and the card tilts slightly
  // toward it. Mouse/trackpad only.
  function cardSpotlight() {
    if (reduceMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    document.querySelectorAll(".research-areas .research-card").forEach(function (card) {
      var frame = 0;
      var last;
      card.addEventListener("pointermove", function (e) {
        last = e;
        if (frame) return;
        frame = requestAnimationFrame(function () {
          frame = 0;
          var r = card.getBoundingClientRect();
          var px = Math.min(1, Math.max(0, (last.clientX - r.left) / r.width));
          var py = Math.min(1, Math.max(0, (last.clientY - r.top) / r.height));
          card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
          card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
          card.style.setProperty("--tilt-x", ((0.5 - py) * 5).toFixed(2) + "deg");
          card.style.setProperty("--tilt-y", ((px - 0.5) * 5).toFixed(2) + "deg");
          card.classList.add("is-tilting");
        });
      });
      card.addEventListener("pointerleave", function () {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        card.classList.remove("is-tilting");
      });
    });
  }

  // A thin maroon-to-gold bar under the navbar shows how far down the page you are.
  // Hidden on short pages.
  function scrollProgress() {
    var nav = document.getElementById("navbar");
    if (!nav) return;
    var bar = document.createElement("span");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    nav.appendChild(bar);
    var ticking = false;
    function update() {
      ticking = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > window.innerHeight * 0.75 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = "scaleX(" + p.toFixed(4) + ")";
    }
    function request() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    window.addEventListener("load", request);
  }

  // A pulsing gold dot before news from the last 60 days.
  function newsPulse() {
    var DAYS = 60;
    var now = Date.now();
    document.querySelectorAll(".news th").forEach(function (th) {
      var t = Date.parse(th.textContent.trim());
      if (isNaN(t) || now - t > DAYS * 864e5 || t - now > 864e5) return;
      var dot = document.createElement("span");
      dot.className = "news-new";
      dot.title = "New";
      dot.setAttribute("role", "img");
      dot.setAttribute("aria-label", "New");
      th.insertBefore(dot, th.firstChild);
    });
  }

  // Clicking a paper thumbnail zooms it (medium-zoom, see assets/js/zoom.js). Give the
  // zoom the sharpest copy the build made (up to 1400px wide, not the 480px thumbnail),
  // and show the paper title under the zoomed figure.
  function sharpZoom() {
    var imgs = document.querySelectorAll(".publications img.preview[data-zoomable]");
    if (!imgs.length) return;
    var caption = null;
    imgs.forEach(function (img) {
      var source = img.closest("picture") && img.closest("picture").querySelector("source[srcset]");
      var set = (source && source.getAttribute("srcset")) || img.getAttribute("srcset") || "";
      var best = "";
      var bestW = 0;
      set.split(",").forEach(function (part) {
        var bits = part.trim().split(/\s+/);
        var w = parseInt(bits[1], 10);
        if (bits[0] && w > bestW) {
          bestW = w;
          best = bits[0];
        }
      });
      if (best) img.setAttribute("data-zoom-src", best);

      img.addEventListener("medium-zoom:open", function () {
        var li = img.closest("li");
        var title = li && li.querySelector(".title");
        if (!title) return;
        caption = document.createElement("div");
        caption.className = "zoom-caption";
        caption.textContent = title.textContent.replace(/\s+/g, " ").trim();
        document.body.appendChild(caption);
        requestAnimationFrame(function () {
          if (caption) caption.classList.add("is-shown");
        });
      });
      img.addEventListener("medium-zoom:close", function () {
        if (!caption) return;
        var c = caption;
        caption = null;
        c.classList.remove("is-shown");
        setTimeout(function () {
          c.remove();
        }, 300);
      });
    });
  }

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

  // Software card: clicking the install command copies it.
  function copyInstall() {
    if (!navigator.clipboard) return;
    document.querySelectorAll(".software-copy").forEach(function (btn) {
      var tip = btn.parentNode.querySelector(".copied-tip");
      var timer;
      btn.addEventListener("click", function () {
        navigator.clipboard.writeText(btn.getAttribute("data-copy")).then(function () {
          if (!tip) return;
          tip.textContent = "Copied ✓";
          tip.classList.add("is-shown");
          clearTimeout(timer);
          timer = setTimeout(function () {
            tip.classList.remove("is-shown");
          }, 1600);
        }, function () {
          // clipboard blocked: select the command so it can be copied by hand
          var range = document.createRange();
          range.selectNodeContents(btn.querySelector("code"));
          var sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
        });
      });
    });
  }

  // Software video: plays while it is on screen, and stays paused once the
  // visitor pauses it. With reduced motion it waits for the play button.
  // The controls cover much of a small video, so they show on hover, tap or focus.
  function softwareVideo() {
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    document.querySelectorAll(".software-video video").forEach(function (v) {
      var visible = false;
      var stopped = false;
      v.controls = false;
      v.tabIndex = 0;
      ["pointerenter", "focus"].forEach(function (type) {
        v.addEventListener(type, function () {
          v.controls = true;
        });
      });
      v.addEventListener("pointerleave", function (event) {
        if (event.pointerType === "mouse" && !v.paused) v.controls = false;
      });
      v.addEventListener("pause", function () {
        if (visible) stopped = true;
      });
      v.addEventListener("play", function () {
        stopped = false;
      });
      new IntersectionObserver(
        function (entries) {
          visible = entries[entries.length - 1].isIntersecting;
          if (!visible) {
            v.pause();
          } else if (!stopped) {
            var started = v.play();
            if (started) {
              started.catch(function () {
                v.controls = visible; // autoplay blocked: show the play button
              });
            }
          }
        },
        { threshold: 0.4 }
      ).observe(v);
    });
  }

  // The numbers on the filter chips count up from 0 when the page opens.
  function countUp(counters) {
    if (reduceMotion) return;
    var start = null;
    counters.forEach(function (c) {
      c[0].style.minWidth = String(c[1]).length + "ch"; // chip width stays put while counting
      c[0].style.textAlign = "right";
      c[0].textContent = "0";
    });
    function step(t) {
      if (start === null) start = t;
      var done = true;
      counters.forEach(function (c, k) {
        var p = Math.min(1, Math.max(0, (t - start - k * 40) / 900));
        if (p < 1) done = false;
        c[0].textContent = Math.round(c[1] * (1 - Math.pow(1 - p, 3)));
      });
      if (!done) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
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

    var counters = [];
    var buttons = filters.map(function (f, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "pub-chip";
      b.setAttribute("data-filter", f.label);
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
      counters.push([count, f.count]);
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

    // With View Transitions the papers glide to their new places: every paper and
    // year heading gets a temporary name so the browser can match old and new.
    function apply(i) {
      if (reduceMotion || !document.startViewTransition) return applyNow(i);
      var root = document.documentElement;
      var named = items.concat(Array.prototype.slice.call(document.querySelectorAll("h2.bibliography")));
      named.forEach(function (el, k) {
        el.style.viewTransitionName = "pub-" + k;
      });
      root.classList.add("filter-vt");
      var vt = document.startViewTransition(function () {
        applyNow(i);
      });
      var done = function () {
        named.forEach(function (el) {
          el.style.viewTransitionName = "";
        });
        root.classList.remove("filter-vt");
      };
      vt.finished.then(done, done);
    }

    function applyNow(i) {
      setActive(i);
      if (search) search.value = "";
      var status = document.getElementById("bibsearch-status");
      if (status) status.textContent = "";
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
    countUp(counters);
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
