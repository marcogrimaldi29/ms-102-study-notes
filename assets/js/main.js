/* =====================================================================
   MS-102 Study Notes — shared behaviour
   Injects header/footer, builds TOC, animates progress bars,
   handles theme toggle, mobile nav, Mermaid rendering.
   ===================================================================== */
(function () {
  "use strict";

  // ---- path helper: resolve asset/links relative to the site root ----
  // The home page lives at the site root; every other page lives in its own
  // folder (e.g. /domain-1-tenant/) for clean, extensionless URLs. ROOT is the
  // relative prefix back to the site root ("" at root, "../" inside a folder),
  // derived from this script's own src so it works at any depth.
  var ROOT = (function () {
    var s = document.currentScript;
    if (!s) {
      var all = document.getElementsByTagName("script");
      for (var i = 0; i < all.length; i++) {
        if (/assets\/js\/main\.js/.test(all[i].getAttribute("src") || "")) { s = all[i]; break; }
      }
    }
    var m = (s && (s.getAttribute("src") || "")).match(/^(.*?)assets\/js\/main\.js/);
    return m ? m[1] : "";
  })();

  // href: "" means the site root (resolved to "./" or "../" via ROOT below).
  var PAGES = [
    { id: "home",     href: "",                   label: "Home" },
    { id: "tenant",   href: "domain-1-tenant/",   label: "1 · Tenant" },
    { id: "identity", href: "domain-2-identity/", label: "2 · Identity" },
    { id: "defender", href: "domain-3-defender/", label: "3 · Defender XDR" },
    { id: "purview",  href: "domain-4-purview/",  label: "4 · Purview" },
    { id: "tips",     href: "exam-tips/",         label: "Exam Tips" }
  ];

  // Resolve a page href against ROOT, never yielding an empty href.
  function pageHref(href) { return (ROOT + href) || "./"; }

  // ---------- THEME ----------
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("ms102-theme", t); } catch (e) {}
    var btn = document.getElementById("theme-btn");
    if (btn) setThemeButton(btn, t);
    // re-render mermaid for theme change
    if (window.__mermaidReady) renderMermaid(true);
  }
  // The button shows the theme it switches to, and its name says so.
  function setThemeButton(btn, t) {
    var next = t === "dark" ? "light" : "dark";
    btn.innerHTML = '<span aria-hidden="true">' + (t === "dark" ? "☀️" : "🌙") + "</span>";
    btn.setAttribute("aria-label", "Switch to " + next + " theme");
    btn.setAttribute("title", "Switch to " + next + " theme");
  }
  function initTheme() {
    var saved;
    try { saved = localStorage.getItem("ms102-theme"); } catch (e) {}
    if (!saved) saved = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    applyTheme(saved);
  }

  // ---------- HEADER ----------
  function buildHeader() {
    var current = document.body.getAttribute("data-page") || "home";
    var nav = PAGES.map(function (p) {
      var active = p.id === current ? " active" : "";
      return '<a class="' + active.trim() + '" href="' + pageHref(p.href) + '"' + (active ? ' aria-current="page"' : "") + ">" + p.label + "</a>";
    }).join("");

    var header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML =
      '<button type="button" class="icon-btn nav-toggle" id="nav-toggle" aria-label="Menu" aria-expanded="false" aria-controls="top-nav"><span aria-hidden="true">☰</span></button>' +
      '<a class="brand" href="' + pageHref("") + '">' +
        '<img src="' + ROOT + 'assets/images/site-mark-no-bg.png" alt="">' +
        '<span><span class="brand-full">MS-102 </span>Study Notes</span>' +
      "</a>" +
      '<nav class="top-nav" id="top-nav" aria-label="Main">' + nav + "</nav>" +
      '<div class="header-tools">' +
        '<a class="ghub-link" href="https://github.com/marcogrimaldi29/ms-102-study-notes/" target="_blank" rel="noopener" title="Star this repository on GitHub"><span aria-hidden="true">★</span> <span class="ghub-on" aria-hidden="true">on</span> <span class="visually-hidden">Star this repository on GitHub</span><svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"/></svg></a>' +
      "</div>";
    document.body.insertBefore(header, document.body.firstChild);

    // Skip link: the first thing a keyboard user reaches on every page.
    var main = document.querySelector("main");
    if (main) {
      if (!main.id) main.id = "main";
      if (!main.hasAttribute("tabindex")) main.setAttribute("tabindex", "-1");
      var skip = document.createElement("a");
      skip.className = "skip-link";
      skip.href = "#" + main.id;
      skip.textContent = "Skip to content";
      document.body.insertBefore(skip, document.body.firstChild);
    }

    var toggle = document.getElementById("nav-toggle");
    var topNav = document.getElementById("top-nav");
    function setMenu(open) {
      topNav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    }
    toggle.addEventListener("click", function () {
      setMenu(!topNav.classList.contains("open"));
    });
    // Esc closes the menu and returns focus to its button.
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && topNav.classList.contains("open")) {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  // ---------- RETIREMENT BANNER ----------
  // Exam MS-102 / Microsoft 365 Certified: Administrator Expert retire on
  // November 30, 2026 at 11:59 PM Central Standard Time (UTC-6), per the
  // official study guide. The banner switches to past tense after that moment.
  var RETIREMENT_UTC = Date.UTC(2026, 11, 1, 5, 59); // Dec 1 2026 05:59 UTC = Nov 30 11:59 PM CST
  function buildRetirementBanner() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var retired = Date.now() >= RETIREMENT_UTC;
    var bar = document.createElement("aside");
    bar.className = "retire-banner";
    bar.setAttribute("aria-label", "Exam retirement");
    bar.innerHTML =
      '<span class="rb-icon" aria-hidden="true">📅</span>' +
      "<span>" +
        (retired
          ? "<strong>Exam MS-102 retired on November 30, 2026.</strong> These notes stay online for reference. Its successor is "
          : "<strong>Exam MS-102 retires on November 30, 2026</strong> (11:59 PM CST). Its successor is ") +
        "<strong>Exam AB-650</strong> (Microsoft 365 and AI Services Administrator Associate). " +
        '<a href="' + pageHref("") + '#retirement">What this means →</a>' +
      "</span>";
    header.parentNode.insertBefore(bar, header.nextSibling);
  }

  // ---------- FOOTER ----------
  function buildFooter() {
    var f = document.createElement("footer");
    f.className = "site-footer";
    f.innerHTML =
      '<div class="footer-inner">' +
        '<div class="footer-col footer-col-author">' +
          '<div class="author-card">' +
            '<img src="' + ROOT + 'assets/images/marcogrimaldi29.jpg" alt="Photo of Marco Grimaldi">' +
            '<div>' +
              '<span class="maintainer-badge">Maintainer</span>' +
              '<div class="ac-name">Marco Grimaldi</div>' +
              '<div class="ac-role">Cloud Solution Architect</div>' +
              '<div class="author-links">' +
                '<a href="https://github.com/marcogrimaldi29" target="_blank" rel="noopener"><svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"/></svg> GitHub</a>' +
                '<a href="https://www.linkedin.com/in/marco-grimaldi29/" target="_blank" rel="noopener">in LinkedIn</a>' +
                '<a href="https://marcogrimaldi29.com/" target="_blank" rel="noopener"><img src="' + ROOT + 'assets/images/site-mark-no-bg.png" alt="" width="16" height="16" style="display:block"> Website</a>' +
              "</div>" +
            "</div>" +
          "</div>" +
          '<div class="star-cta">' +
            '<p>⭐ <strong>Found these notes helpful?</strong> Starring the repo on GitHub helps other MS-102 candidates find them, or connect with me on LinkedIn.</p>' +
            '<div class="support-actions">' +
              '<a class="support-star" href="https://github.com/marcogrimaldi29/ms-102-study-notes" target="_blank" rel="noopener"><svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"/></svg> Star the repo on GitHub</a>' +
              '<a class="support-linkedin" href="https://www.linkedin.com/in/marco-grimaldi29/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg> Connect on LinkedIn</a>' +
            '</div>' +
          '</div>' +
          '<div class="issue-note">🐞 <strong>Spotted a mistake?</strong> Microsoft 365 changes fast and products are often renamed, so if something here is wrong or out of date, please <a href="https://github.com/marcogrimaldi29/ms-102-study-notes/issues" target="_blank" rel="noopener">report an issue on GitHub</a>.</div>' +
        "</div>" +
        '<div class="footer-col">' +
          "<h2>Study Domains</h2>" +
          '<a href="' + ROOT + 'domain-1-tenant/">1 · Deploy &amp; manage tenant</a>' +
          '<a href="' + ROOT + 'domain-2-identity/">2 · Entra identity &amp; access</a>' +
          '<a href="' + ROOT + 'domain-3-defender/">3 · Defender XDR security</a>' +
          '<a href="' + ROOT + 'domain-4-purview/">4 · Purview compliance</a>' +
          '<a href="' + ROOT + 'exam-tips/">Exam tips &amp; caveats</a>' +
        "</div>" +
        '<div class="footer-col">' +
          "<h2>Official Resources</h2>" +
          '<a href="https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ms-102" target="_blank" rel="noopener">MS-102 Study Guide</a>' +
          '<a href="https://learn.microsoft.com/en-us/training/courses/ms-102t00" target="_blank" rel="noopener">Course MS-102T00-A</a>' +
          '<a href="https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ab-650" target="_blank" rel="noopener">AB-650 Study Guide (successor)</a>' +
          '<a href="https://learn.microsoft.com/en-us/microsoft-365/" target="_blank" rel="noopener">Microsoft 365 docs</a>' +
          '<a href="https://learn.microsoft.com/en-us/defender/" target="_blank" rel="noopener">Microsoft Defender docs</a>' +
          '<a href="https://learn.microsoft.com/en-us/entra/" target="_blank" rel="noopener">Microsoft Entra docs</a>' +
        "</div>" +
      "</div>" +
      '<div class="footer-bottom">' +
        "<span>© " + new Date().getFullYear() + " Marco Grimaldi · For study &amp; learning purposes only. Always verify against the official Microsoft documentation.</span>" +
        "<span>Built with HTML · CSS · JS · Mermaid · Cookieless analytics by Umami</span>" +
      "</div>";
    document.body.appendChild(f);
  }

  // ---------- TOC ----------
  function buildTOC() {
    var tocNav = document.getElementById("toc-list");
    var content = document.querySelector(".content");
    if (!tocNav || !content) return;
    tocNav.setAttribute("aria-label", "On this page");
    var heads = content.querySelectorAll("h2, h3:not(.card-title)");
    var ul = document.createElement("ul");
    heads.forEach(function (h) {
      if (!h.id) h.id = h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = h.textContent.replace(/^\s*\d+(\.\d+)*\s*/, "");
      a.className = h.tagName === "H3" ? "toc-h3" : "toc-h2";
      li.appendChild(a);
      ul.appendChild(li);
    });
    tocNav.appendChild(ul);

    // scrollspy
    var links = tocNav.querySelectorAll("a");
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (l) { l.classList.remove("active"); });
          if (map[e.target.id]) map[e.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-80px 0px -70% 0px", threshold: 0 });
    heads.forEach(function (h) { obs.observe(h); });
  }

  // ---------- PROGRESS BARS ----------
  function animateProgress() {
    var bars = document.querySelectorAll(".progress > span[data-pct]");
    if (!bars.length) return;
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.style.width = e.target.getAttribute("data-pct") + "%";
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });
    bars.forEach(function (b) { obs.observe(b); });
  }

  // ---------- FLOATING BUTTONS (home + theme + back to top) ----------
  function backToTop() {
    var buttons = [];
    // The shortcuts sit in one labelled landmark, in the order they appear on
    // screen (Home, theme, Back to top). They fade in after scrolling, and any
    // of them also shows as soon as it takes keyboard focus.
    var shortcuts = document.createElement("nav");
    shortcuts.className = "page-shortcuts";
    shortcuts.setAttribute("aria-label", "Page shortcuts");
    var isHome = (document.body.getAttribute("data-page") || "home") === "home";

    // Back to top (bottom-most)
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "icon-btn float-btn back-top";
    btn.innerHTML = '<span aria-hidden="true">↑</span>';
    btn.setAttribute("aria-label", "Back to top");
    btn.setAttribute("title", "Back to top");
    btn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
    buttons.push(btn);

    // Theme toggle (middle)
    var theme = document.createElement("button");
    theme.id = "theme-btn";
    theme.type = "button";
    theme.className = "icon-btn float-btn float-theme";
    setThemeButton(theme, document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");
    theme.addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-theme");
      applyTheme(cur === "dark" ? "light" : "dark");
    });
    buttons.push(theme);

    // Home (top-most) — omitted on the home page where it would be redundant
    if (!isHome) {
      var home = document.createElement("a");
      home.className = "icon-btn float-btn float-home";
      home.innerHTML = '<span aria-hidden="true">🏠</span>';
      home.href = pageHref("");
      home.setAttribute("aria-label", "Home");
      home.setAttribute("title", "Home");
      buttons.push(home);
    }

    buttons.slice().reverse().forEach(function (b) { shortcuts.appendChild(b); });
    document.body.appendChild(shortcuts);

    window.addEventListener("scroll", function () {
      var show = window.scrollY > 600;
      buttons.forEach(function (b) { b.classList.toggle("show", show); });
    }, { passive: true });
  }

  // ---------- MERMAID ----------
  function mermaidTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "neutral";
  }
  var mermaidSourceCache = new WeakMap();
  function renderMermaid(reRender) {
    if (!window.mermaid) return;
    var nodes = document.querySelectorAll(".mermaid");
    if (!nodes.length) return;
    // Keep each diagram's original markup so a theme switch can redraw it. It has to be
    // the markup, not textContent: the browser parses <br/> in labels into elements,
    // and textContent would drop them. Cache trusted initial markup in memory instead of
    // round-tripping through DOM attributes.
    if (reRender) {
      nodes.forEach(function (n) {
        var src = mermaidSourceCache.get(n);
        if (typeof src === "string") {
          n.removeAttribute("data-processed");
          n.innerHTML = src;
        }
      });
    } else {
      nodes.forEach(function (n) {
        if (!mermaidSourceCache.has(n)) mermaidSourceCache.set(n, n.innerHTML.trim());
      });
    }
    window.mermaid.initialize({
      // "strict" encodes HTML in labels (except <br/>) and turns off click handlers;
      // the diagrams here only use line breaks.
      startOnLoad: false, theme: mermaidTheme(), securityLevel: "strict",
      fontFamily: '"Segoe UI", system-ui, sans-serif',
      flowchart: { curve: "basis", useMaxWidth: true }
    });
    try {
      var run = window.mermaid.run({ nodes: nodes });
      if (run && run.then) run.then(labelDiagrams, labelDiagrams); else labelDiagrams();
    } catch (e) { console.warn("mermaid", e); }
    window.__mermaidReady = true;
  }
  // Each diagram is a <figure> whose <figcaption> sums it up; the rendered SVG
  // takes that caption as its accessible name.
  function labelDiagrams() {
    document.querySelectorAll(".mermaid-wrap").forEach(function (fig, i) {
      var cap = fig.querySelector(".mm-cap");
      var svg = fig.querySelector(".mermaid svg");
      if (!cap || !svg) return;
      if (!cap.id) cap.id = "diagram-caption-" + (i + 1);
      svg.setAttribute("aria-labelledby", cap.id);
    });
    updateScrollRegions();
  }
  function loadMermaid() {
    if (!document.querySelector(".mermaid")) return;
    // Pinned to an exact version with Subresource Integrity, so the browser refuses
    // the script if the CDN ever serves different bytes. To upgrade, change both
    // the version and the hash (sha384 of dist/mermaid.min.js, base64).
    var s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/mermaid@10.9.8/dist/mermaid.min.js";
    s.integrity = "sha384-N3QqR/7q+xm3BGX+CBbNI8AUmRRqcsDzToy+0z1NLDI0QmTKW8zvwLvqulJgk3dP";
    s.crossOrigin = "anonymous";
    s.onerror = function () { console.warn("mermaid: script failed to load or failed its integrity check"); };
    s.onload = function () { renderMermaid(false); };
    document.head.appendChild(s);
  }

  // ---------- SCROLL REGIONS ----------
  // Tables, code and diagrams that are wider than the screen scroll sideways.
  // While they do, they take keyboard focus (so the arrow keys can scroll them)
  // and are announced as a named region; once they fit, that is undone.
  function regionLabel(el) {
    if (el.matches("pre.code")) return "Code sample";
    if (el.matches(".mermaid-wrap")) {
      var cap = el.querySelector(".mm-cap");
      return "Diagram: " + (cap ? cap.textContent.trim() : "flowchart");
    }
    var th = el.querySelector("thead th");
    var first = th ? th.textContent.trim() : "";
    if (!first) {
      var ths = el.querySelectorAll("thead th");
      for (var i = 0; i < ths.length && !first; i++) first = ths[i].textContent.trim();
    }
    return "Table" + (first ? ": " + first : "");
  }
  // The nearest heading above an element, used to tell same-named regions apart.
  function headingBefore(el) {
    var found = "";
    document.querySelectorAll("main h2, main h3").forEach(function (h) {
      if (h.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) found = h.textContent.trim();
    });
    return found;
  }
  function updateScrollRegions() {
    var used = {};
    document.querySelectorAll(".table-wrap, pre.code, .mermaid-wrap").forEach(function (el) {
      var scrolls = el.scrollWidth > el.clientWidth + 1;
      if (scrolls) {
        // Region labels must be unique: add the section heading, then a number if needed.
        var label = regionLabel(el);
        if (used[label]) {
          var h = headingBefore(el);
          if (h) label += " (" + h + ")";
        }
        var n = 2, base = label;
        while (used[label]) label = base + " " + n++;
        used[label] = true;
        el.setAttribute("tabindex", "0");
        el.setAttribute("role", "region");
        el.setAttribute("aria-label", label);
        el.setAttribute("data-scroll-region", "");
      } else if (el.hasAttribute("data-scroll-region")) {
        el.removeAttribute("tabindex");
        el.removeAttribute("role");
        el.removeAttribute("aria-label");
        el.removeAttribute("data-scroll-region");
      }
    });
  }
  var scrollRegionTimer;
  window.addEventListener("resize", function () {
    clearTimeout(scrollRegionTimer);
    scrollRegionTimer = setTimeout(updateScrollRegions, 150);
  });

  // ---------- UMAMI (cookieless analytics) ----------
  // The website ID is injected at deploy time from the UMAMI_WEBSITE_ID secret
  // (see .github/workflows/deploy-pages.yml). The placeholder below is split when
  // compared so the build-time replace never touches the guard string.
  function loadUmami() {
    var id = "__UMAMI_WEBSITE_ID__";
    var unreplaced = "__UMAMI" + "_WEBSITE_ID__";
    if (!id || id === unreplaced) return; // not configured (local dev / secret unset)
    var s = document.createElement("script");
    s.defer = true;
    s.src = "https://cloud.umami.is/script.js";
    s.setAttribute("data-website-id", id);
    document.head.appendChild(s);
  }

  // ---------- INIT ----------
  initTheme();
  loadUmami();
  document.addEventListener("DOMContentLoaded", function () {
    buildHeader();
    buildRetirementBanner();
    buildFooter();
    buildTOC();
    animateProgress();
    backToTop();
    updateScrollRegions();
    loadMermaid();
  });
})();
