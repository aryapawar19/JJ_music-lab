/* ==========================================================================
   J.J. MUSIC LAB — Site behaviour
   Theme, hash routing, guitar search and filters, carousel, gallery
   lightbox, enquiry form and copy buttons. No dependencies.
   ========================================================================== */
(function () {
  "use strict";

  var WA = "https://wa.me/917823803645";
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function waLink(text) {
    return WA + "?text=" + encodeURIComponent(text);
  }

  /* Storage that never throws (private browsing, blocked storage) */
  var memory = {};
  var store = {
    get: function (key) {
      try { return window.localStorage.getItem(key); }
      catch (e) { return memory[key] || null; }
    },
    set: function (key, value) {
      try { window.localStorage.setItem(key, value); }
      catch (e) { memory[key] = value; }
    }
  };

  /* ---------- Theme ---------- */
  var root = document.documentElement;
  var themeBtn = $("#themeToggle");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    themeBtn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    store.set("jjml-theme", theme);
  }

  var savedTheme = store.get("jjml-theme");
  var prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  applyTheme(savedTheme === "light" || savedTheme === "dark" ? savedTheme : (prefersLight ? "light" : "dark"));

  themeBtn.addEventListener("click", function () {
    applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  /* ---------- Header state and back-to-top ---------- */
  var nav = $("#siteNav");
  var backTop = $("#backTop");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    nav.classList.toggle("scrolled", y > 24);
    backTop.classList.toggle("show", y > 800);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  /* ---------- Mobile menu ---------- */
  var menuBtn = $("#menuBtn");
  var navLinks = $("#navLinks");

  function setMenu(open) {
    navLinks.classList.toggle("open", open);
    menuBtn.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  menuBtn.addEventListener("click", function () {
    setMenu(!navLinks.classList.contains("open"));
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  /* ---------- Guitar catalogue: cards, filters, carousel ---------- */
  var INVENTORY = window.GUITAR_INVENTORY || [];
  var track = $("#featuredTrack");
  var grid = $("#guitarGrid");
  var searchInput = $("#guitarSearch");
  var chipsWrap = $("#typeChips");
  var countEl = $("#resultCount");
  var emptyEl = $("#emptyState");
  var prevBtn = $("#carPrev");
  var nextBtn = $("#carNext");
  var filterState = { type: "All", query: "" };

  function guitarCard(g, i) {
    var media = g.image
      ? '<img src="' + esc(g.image) + '" alt="' + esc(g.alt || g.name) + '" loading="lazy" width="900" height="1125">'
      : '<div class="no-photo"><span>Photo coming soon</span></div>';

    var status = g.inStock === false
      ? '<p class="stock muted">Enquire for availability</p>'
      : '<p class="stock"><span class="dot" aria-hidden="true"></span>In stock</p>';

    var enquire = waLink("Hi, I'm interested in the " + g.name + ". Is it available?");

    return (
      '<article class="guitar-card" style="--i:' + (i % 8) + '">' +
        '<div class="guitar-media">' + media + '</div>' +
        '<div class="guitar-body">' +
          '<span class="guitar-type">' + esc(g.type) + '</span>' +
          '<h3>' + esc(g.name) + '</h3>' +
          '<p class="guitar-specs">' + esc(g.specs) + '</p>' +
          '<div class="guitar-foot">' +
            '<div><p class="price">' + esc(g.price) + '</p>' + status + '</div>' +
            '<a class="btn btn-outline btn-sm" href="' + enquire + '" target="_blank" rel="noopener">' +
              'Enquire<span class="visually-hidden"> about ' + esc(g.name) + '</span>' +
            '</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderFeatured() {
    var featured = INVENTORY.filter(function (g) { return g.featured; });
    track.innerHTML = featured.map(function (g, i) { return guitarCard(g, i); }).join("");
    updateCarouselNav();
  }

  function renderChips() {
    var types = ["All"];
    INVENTORY.forEach(function (g) {
      if (types.indexOf(g.type) === -1) types.push(g.type);
    });
    chipsWrap.innerHTML = types.map(function (t) {
      var pressed = t === filterState.type ? "true" : "false";
      return '<button class="chip" type="button" aria-pressed="' + pressed + '" data-type="' + esc(t) + '">' + esc(t) + '</button>';
    }).join("");
  }

  function matchesFilters(g) {
    var typeOk = filterState.type === "All" || g.type === filterState.type;
    var q = filterState.query.trim().toLowerCase();
    var haystack = (g.name + " " + g.type + " " + g.specs).toLowerCase();
    return typeOk && (q === "" || haystack.indexOf(q) !== -1);
  }

  function renderGrid() {
    var list = INVENTORY.filter(matchesFilters);
    grid.innerHTML = list.map(function (g, i) { return guitarCard(g, i); }).join("");
    countEl.textContent = list.length === 1 ? "1 guitar" : list.length + " guitars";
    emptyEl.hidden = list.length > 0;
  }

  chipsWrap.addEventListener("click", function (e) {
    var btn = e.target.closest(".chip");
    if (!btn) return;
    filterState.type = btn.getAttribute("data-type");
    renderChips();
    renderGrid();
  });

  searchInput.addEventListener("input", function () {
    filterState.query = searchInput.value;
    renderGrid();
  });

  $("#clearFilters").addEventListener("click", function () {
    filterState = { type: "All", query: "" };
    searchInput.value = "";
    renderChips();
    renderGrid();
  });

  function cardStep() {
    var card = track.querySelector(".guitar-card");
    return card ? card.getBoundingClientRect().width + 24 : 320;
  }

  function slide(direction) {
    track.scrollBy({ left: direction * cardStep(), behavior: reduceMotion ? "auto" : "smooth" });
  }

  function updateCarouselNav() {
    var max = track.scrollWidth - track.clientWidth - 2;
    prevBtn.disabled = track.scrollLeft <= 2;
    nextBtn.disabled = track.scrollLeft >= max;
  }

  prevBtn.addEventListener("click", function () { slide(-1); });
  nextBtn.addEventListener("click", function () { slide(1); });
  track.addEventListener("scroll", updateCarouselNav, { passive: true });
  track.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { e.preventDefault(); slide(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); slide(-1); }
  });
  window.addEventListener("resize", updateCarouselNav);

  /* ---------- Gallery filter and lightbox ---------- */
  var filterBtns = $$(".filter-btn");
  var galleryItems = $$(".gallery-item");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var cat = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      galleryItems.forEach(function (item) {
        item.hidden = !(cat === "all" || item.getAttribute("data-cat") === cat);
      });
    });
  });

  var lightbox = $("#lightbox");
  var lbImg = $("#lbImg");
  var lbCap = $("#lbCap");

  $$(".gallery-open").forEach(function (btn) {
    btn.addEventListener("click", function () {
      lbImg.src = btn.getAttribute("data-full");
      lbImg.alt = btn.getAttribute("data-alt") || "";
      lbCap.textContent = btn.getAttribute("data-cap") || "";
      if (typeof lightbox.showModal === "function") {
        lightbox.showModal();
      } else {
        lightbox.setAttribute("open", "");
      }
    });
  });

  function closeLightbox() {
    if (typeof lightbox.close === "function") { lightbox.close(); }
    else { lightbox.removeAttribute("open"); }
  }

  $("#lbClose").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  /* ---------- Hash routing (single page, real URLs per section) ---------- */
  var TITLES = {
    home: "J.J. Music Lab: Guitars, Repairs, Custom Builds and Lessons in Ulhasnagar",
    guitars: "Guitars | J.J. Music Lab",
    services: "Guitar Services | J.J. Music Lab",
    custom: "Custom Guitars | J.J. Music Lab",
    classes: "Music Classes | J.J. Music Lab",
    about: "About | J.J. Music Lab",
    gallery: "Gallery | J.J. Music Lab",
    contact: "Contact | J.J. Music Lab"
  };

  var pages = $$(".page");
  var routeLinks = $$("[data-route]");

  function currentRoute() {
    var id = (window.location.hash || "#home").slice(1);
    return TITLES[id] ? id : "home";
  }

  function route() {
    var id = currentRoute();

    pages.forEach(function (p) {
      p.classList.toggle("active", p.id === id);
    });

    routeLinks.forEach(function (a) {
      var on = a.getAttribute("data-route") === id;
      a.classList.toggle("active", on);
      if (on) { a.setAttribute("aria-current", "page"); }
      else { a.removeAttribute("aria-current"); }
    });

    setMenu(false);
    document.title = TITLES[id];
    window.scrollTo({ top: 0, behavior: "auto" });
    updateCarouselNav();
    observeReveals();
  }

  /* Clicking the link for the page you are already on should still scroll to top */
  routeLinks.forEach(function (a) {
    a.addEventListener("click", function () {
      if (window.location.hash === a.getAttribute("href")) route();
    });
  });

  window.addEventListener("hashchange", route);

  /* ---------- Scroll reveal ---------- */
  var revealObserver = ("IntersectionObserver" in window && !reduceMotion)
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" })
    : null;

  function observeReveals() {
    $$(".page.active .reveal:not(.in-view)").forEach(function (el, i) {
      el.style.setProperty("--i", String(i % 6));
      if (revealObserver) { revealObserver.observe(el); }
      else { el.classList.add("in-view"); }
    });
  }

  /* ---------- Count-up numbers ---------- */
  function countUp(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-suffix") || "";
    if (reduceMotion) {
      el.textContent = target + suffix;
      return;
    }
    var start = null;
    var duration = 1200;
    el.textContent = "0" + suffix;
    function tick(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var value = target % 1 ? (target * eased).toFixed(1) : Math.round(target * eased);
      el.textContent = value + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if ("IntersectionObserver" in window) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          countUp(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    $$("[data-count]").forEach(function (el) { counterObserver.observe(el); });
  }

  /* ---------- Enquiry form: builds a WhatsApp message ---------- */
  var form = $("#enquiryForm");
  var formStatus = $("#formStatus");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    var data = new FormData(form);
    var name = String(data.get("name") || "").trim();
    var phone = String(data.get("phone") || "").trim();
    var topic = String(data.get("topic") || "").trim();
    var message = String(data.get("message") || "").trim();

    var lines = ["Hi J.J. Music Lab,", "", "Name: " + name];
    if (phone) lines.push("Phone: " + phone);
    lines.push("Interested in: " + topic, "", message);

    window.open(waLink(lines.join("\n")), "_blank", "noopener");
    formStatus.textContent = "WhatsApp is opening with your message. Press send there to start the conversation.";
    form.reset();
  });

  /* ---------- Copy buttons ---------- */
  $$("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var value = btn.getAttribute("data-copy");
      var original = btn.textContent;
      function done() {
        btn.textContent = "Copied";
        setTimeout(function () { btn.textContent = original; }, 1600);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(value).then(done, function () { btn.textContent = value; });
      } else {
        var area = document.createElement("textarea");
        area.value = value;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        try { document.execCommand("copy"); done(); }
        catch (err) { btn.textContent = value; }
        document.body.removeChild(area);
      }
    });
  });

  /* ---------- Footer year ---------- */
  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Background musical notes ---------- */
  var musicBg = $("#musicBg");
  if (musicBg && !reduceMotion) {
    var noteCount = window.innerWidth < 640 ? 8 : 16;
    for (var n = 0; n < noteCount; n++) {
      var note = document.createElement("span");
      note.className = "note";
      note.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-note"/></svg>';
      note.style.setProperty("--s", (18 + Math.random() * 24).toFixed(0) + "px");
      note.style.setProperty("--o", (0.08 + Math.random() * 0.12).toFixed(2));
      note.style.setProperty("--sway", ((Math.random() * 2 - 1) * 70).toFixed(0) + "px");
      note.style.left = (Math.random() * 100).toFixed(1) + "%";
      note.style.animationDuration = (24 + Math.random() * 20).toFixed(1) + "s";
      note.style.animationDelay = (-Math.random() * 40).toFixed(1) + "s";
      musicBg.appendChild(note);
    }
  }

  /* ---------- Start ---------- */
  renderChips();
  renderFeatured();
  renderGrid();
  route();
})();
