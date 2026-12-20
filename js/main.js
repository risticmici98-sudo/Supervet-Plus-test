/* =========================================================
   Supervet Plus — interakcije: mobilni meni (leva fioka),
   status otvoreno/zatvoreno, kontakt forma, reveal, godina
   ========================================================= */

(function () {
  "use strict";

  /* ----- SV-BTN: svetlosni odsjaj (jedinstven sistem dugmića) -----
     Izložen i kao window.enhanceSvBtns da bi dinamički dodata dugmad
     (kartice proizvoda, modal) mogla da se obrade i posle ovog prolaza. */
  function enhanceSvBtns() {
    document.querySelectorAll(".sv-btn:not(.sv-btn--ready)").forEach(function (btn) {
      var content = document.createElement("span");
      content.className = "sv-btn__content";
      while (btn.firstChild) content.appendChild(btn.firstChild);
      btn.appendChild(content);
      var shine = document.createElement("span");
      shine.className = "sv-btn__shine";
      shine.setAttribute("aria-hidden", "true");
      btn.appendChild(shine);
      btn.classList.add("sv-btn--ready");
    });
  }
  window.enhanceSvBtns = enhanceSvBtns;
  enhanceSvBtns();

  /* ----- Mobilni meni (otvara se sa leve strane) ----- */
  var hamburger = document.getElementById("hamburger");
  var nav = document.getElementById("nav");
  var backdrop = document.getElementById("navBackdrop");

  function openMenu() {
    if (!nav) return;
    nav.classList.add("is-open");
    hamburger.classList.add("is-open");
    hamburger.setAttribute("aria-expanded", "true");
    if (backdrop) backdrop.hidden = false;
    document.body.classList.add("menu-open");
  }
  function closeMenu() {
    if (!nav) return;
    nav.classList.remove("is-open");
    hamburger.classList.remove("is-open");
    hamburger.setAttribute("aria-expanded", "false");
    if (backdrop) backdrop.hidden = true;
    document.body.classList.remove("menu-open");
  }
  if (hamburger && nav) {
    hamburger.addEventListener("click", function () {
      nav.classList.contains("is-open") ? closeMenu() : openMenu();
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) closeMenu(); });
  }
  if (backdrop) backdrop.addEventListener("click", closeMenu);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  /* ----- Tačna visina fiksnog headera -> CSS promenljiva --header-h ----- */
  var header = document.querySelector(".site-header");
  function syncHeaderH() {
    if (!header) return;
    var h = Math.round(header.getBoundingClientRect().height);
    if (h) document.documentElement.style.setProperty("--header-h", h + "px");
  }
  syncHeaderH();
  window.addEventListener("resize", syncHeaderH, { passive: true });
  window.addEventListener("load", syncHeaderH);

  /* ----- Header boja usklađena sa sekcijom ispod (krem <-> žalfija zelena) ----- */
  (function headerTheme() {
    if (!header) return;
    var sageList = Array.prototype.slice.call(document.querySelectorAll(".theme-sage"));
    function update() {
      var probe = header.getBoundingClientRect().height + 2;
      var onSage = sageList.some(function (s) {
        var r = s.getBoundingClientRect();
        return r.top <= probe && r.bottom > probe;
      });
      header.classList.toggle("is-sage", onSage);
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  })();

  /* ----- Klik na linkove u headeru -> tačan skrol, ivica sekcije tačno ispod headera ----- */
  (function headerNavScroll() {
    var headerEl = document.querySelector("header");
    if (!headerEl) return;
    document.querySelectorAll('.nav__link[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function (e) {
        var id = link.getAttribute("href").slice(1);
        var target = document.getElementById(id);
        if (!target) return;
        e.preventDefault();
        var headerH = headerEl.getBoundingClientRect().height;
        var y = target.getBoundingClientRect().top + window.scrollY - headerH;
        window.scrollTo({ top: y, behavior: "smooth" });
      });
    });
  })();

  /* ----- Aktivan link u navigaciji na skrol ----- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav__link"));
  /* Sekcije na istoj stranici na koje vodi meni (href="#id") */
  var sections = navLinks
    .map(function (l) {
      var href = l.getAttribute("href") || "";
      return href.charAt(0) === "#" && href.length > 1 ? document.getElementById(href.slice(1)) : null;
    })
    .filter(function (s) { return s && s.id !== "top"; });

  /* Aktivna stavka prema trenutnoj stranici (za linkove koji vode na druge strane, bez #) */
  (function activeByPage() {
    var path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    navLinks.forEach(function (l) {
      var href = (l.getAttribute("href") || "").toLowerCase();
      if (!href || href.indexOf("#") !== -1) return;
      var hp = href.split("/").pop();
      if (hp && hp === path && path !== "index.html") l.classList.add("is-active");
    });
  })();
  if (sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.id;
          navLinks.forEach(function (l) {
            var href = l.getAttribute("href") || "";
            var active = href === "#" + id
              || (id === "proizvodi" && href === "proizvodi.html");
            l.classList.toggle("is-active", active);
          });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });

    // Pri vrhu strane aktivna je „Početna" (#top)
    var syncTop = function () {
      if (window.scrollY < 260) {
        navLinks.forEach(function (l) {
          l.classList.toggle("is-active", l.getAttribute("href") === "#top");
        });
      }
    };
    window.addEventListener("scroll", syncTop, { passive: true });
    syncTop();
  }

  /* ----- Status: Otvoreno / Zatvoreno (vreme u Beogradu) -----
     Radno vreme: Pon–Pet 9–19h, Sub 9–15h, nedeljom zatvoreno. */
  window.renderStatus = function () {
    var nodes = document.querySelectorAll(".status");
    if (!nodes.length) return;
    var lang = window.__lang === "en" ? "en" : "sr";

    var parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Europe/Belgrade", weekday: "short",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    }).formatToParts(new Date());
    var m = {};
    parts.forEach(function (p) { m[p.type] = p.value; });
    var dowMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    var dow = dowMap[m.weekday];
    var cur = (parseInt(m.hour, 10) % 24) * 60 + parseInt(m.minute, 10);

    var OPEN = 9 * 60;
    var close = dow === 6 ? 15 * 60 : 19 * 60;
    var working = dow >= 1 && dow <= 6;
    var isOpen = working && cur >= OPEN && cur < close;

    var text;
    if (isOpen) {
      var h = dow === 6 ? 15 : 19;
      text = lang === "en" ? "Open · until " + (h - 12) + "pm" : "Otvoreno · do " + h + "h";
    } else {
      var rel;
      if (working && cur < OPEN) rel = "today";
      else if (dow === 6 || dow === 0) rel = "monday";
      else rel = "tomorrow";
      var SR = { today: "danas", tomorrow: "sutra", monday: "u ponedeljak" };
      var EN = { today: "today", tomorrow: "tomorrow", monday: "Monday" };
      text = lang === "en"
        ? "Closed · opens " + EN[rel] + " at 9am"
        : "Zatvoreno · otvaramo " + SR[rel] + " u 9h";
    }

    nodes.forEach(function (el) {
      el.classList.toggle("is-open", isOpen);
      var t = el.querySelector(".status__text");
      if (t) t.textContent = text;
    });
  };
  window.renderStatus();
  setInterval(window.renderStatus, 60000);

  /* ----- Kontakt forma: toggle Fizičko/Pravno lice + validacija + mailto ----- */
  var form = document.getElementById("contactForm");
  if (form) {
    var okBox = document.getElementById("formSuccess");
    var personalFields = form.querySelector(".kontakt__fields--personal");
    var businessFields = form.querySelector(".kontakt__fields--business");
    var typeRadios = Array.prototype.slice.call(document.querySelectorAll('input[name="clientType"]'));

    function currentType() {
      var checked = document.querySelector('input[name="clientType"]:checked');
      return checked ? checked.value : "personal";
    }
    function syncFieldsVisibility() {
      var isBusiness = currentType() === "business";
      if (personalFields) personalFields.hidden = isBusiness;
      if (businessFields) businessFields.hidden = !isBusiness;
    }
    typeRadios.forEach(function (r) { r.addEventListener("change", syncFieldsVisibility); });
    syncFieldsVisibility();

    // Ako se do forme stiglo sa dugmeta za saradnju (?tema=dist), unapred izaberi temu
    try {
      var params = new URLSearchParams(window.location.search);
      var tema = params.get("tema");
      if (tema) {
        var temaMap = {
          dist: "Distribucija i robna marka", distribucija: "Distribucija i robna marka",
          proizvodi: "Proizvodi", veterinar: "Veterinar", grooming: "Grooming",
          saradnja: "Poslovna saradnja"
        };
        var temaVal = temaMap[tema.toLowerCase()] || tema;
        ["topic", "topic_b"].forEach(function (n) {
          var sel = form.querySelector('select[name="' + n + '"]');
          if (!sel) return;
          Array.prototype.forEach.call(sel.options, function (o) {
            if (o.value === temaVal) sel.value = temaVal;
          });
        });
      }

      // ?tip=business unapred bira Pravno lice (dugmad sa stranice Poslovna saradnja)
      var tip = params.get("tip");
      if (tip === "business") {
        var bizRadio = form.querySelector('input[name="clientType"][value="business"]');
        if (bizRadio) { bizRadio.checked = true; syncFieldsVisibility(); }
      }

      // ?posao= unapred bira Tip poslovanja (samo za pravno lice)
      var posao = params.get("posao");
      if (posao) {
        var posaoMap = { prodavnica: "Prodavnica", distribucija: "Distribucija", grooming: "Grooming" };
        var posaoVal = posaoMap[posao.toLowerCase()] || posao;
        var biztypeSel = form.querySelector('select[name="biztype"]');
        if (biztypeSel) {
          Array.prototype.forEach.call(biztypeSel.options, function (o) {
            if (o.value === posaoVal) biztypeSel.value = posaoVal;
          });
        }
      }
    } catch (e) {}
    function tt(k) { return (typeof window.t === "function") ? window.t(k) : k; }
    function setErr(name, msg) {
      var e = form.querySelector('[data-err="' + name + '"]');
      if (e) e.textContent = msg || "";
      var field = form.querySelector('[name="' + name + '"]');
      if (field) field.setAttribute("aria-invalid", msg ? "true" : "false");
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      var isBusiness = currentType() === "business";
      var nameKey = isBusiness ? "name_b" : "name";
      var phoneKey = isBusiness ? "phone_b" : "phone";

      var name = (fd.get(nameKey) || "").toString().trim();
      var phone = (fd.get(phoneKey) || "").toString().trim();
      var topic = (fd.get(isBusiness ? "topic_b" : "topic") || "").toString().trim();
      var message = (fd.get(isBusiness ? "message_b" : "message") || "").toString().trim();
      var company = isBusiness ? (fd.get("company") || "").toString().trim() : "";
      var email = isBusiness ? (fd.get("email_b") || "").toString().trim() : "";
      var biztype = isBusiness ? (fd.get("biztype") || "").toString().trim() : "";

      var ok = true;
      if (!name) { setErr(nameKey, tt("err_name")); ok = false; } else setErr(nameKey, "");
      if (!phone) { setErr(phoneKey, tt("err_phone")); ok = false; } else setErr(phoneKey, "");
      if (!ok) return;

      // Za sada: otvara mejl ka office@supervetplus.rs sa popunjenim podacima.
      // TODO: ovde kasnije povezati servis za slanje (Formspree ili slično) preko fetch().
      var subject = "Upit sa sajta" + (topic ? " — " + topic : "");
      var bodyLines = [
        isBusiness ? "Tip klijenta: Pravno lice" : "Tip klijenta: Fizičko lice",
        company ? "Firma: " + company : "",
        "Ime: " + name,
        "Telefon: " + phone,
        email ? "Email: " + email : "",
        biztype ? "Tip poslovanja: " + biztype : "",
        topic ? "Tema: " + topic : "",
        "",
        message
      ].filter(Boolean);
      var href = "mailto:office@supervetplus.rs"
        + "?subject=" + encodeURIComponent(subject)
        + "&body=" + encodeURIComponent(bodyLines.join("\n"));
      window.location.href = href;

      if (okBox) { okBox.textContent = tt("f_success"); okBox.hidden = false; }
      form.reset();
      syncFieldsVisibility();
    });
  }

  /* ----- Reveal on scroll (generičko, za ceo sajt) ----- */
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealObserver = null;
  if (!prefersReduced && "IntersectionObserver" in window) {
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  }
  function observeEls(items) {
    if (!revealObserver) { items.forEach(function (i) { i.classList.add("is-visible"); }); return; }
    var vh = window.innerHeight || 800;
    items.forEach(function (i) {
      var r = i.getBoundingClientRect();
      if (r.top < vh * 0.92 && r.bottom > 0) i.classList.add("is-visible");
      else revealObserver.observe(i);
    });
  }
  function observeReveals() {
    observeEls(Array.prototype.slice.call(document.querySelectorAll(".reveal:not(.is-visible)")));
  }

  var REVEAL_STEP = 0.12; // razmak između elemenata, u sekundama

  // Ceo blok kao jedna celina — samo ako nema sopstvene [data-reveal] stavke unutra
  // (izbegava se dupli pomak: blok + pojedinačni elementi istovremeno)
  document.querySelectorAll(".section, .hero-card, .stat, .trust__item, .footer, .brand-band, .partner-band")
    .forEach(function (el) { if (!el.querySelector("[data-reveal]")) el.classList.add("reveal"); });

  // Redom, jedan za drugim: pill, naslov, podnaslov, dugmad, pa kartice/stavke —
  // onim redom kako se pojavljuju u HTML-u, u okviru iste sekcije (ili bloka
  // obeleženog sa [data-reveal-scope], kad sekcija ima dve verzije — mobilnu/desktop).
  (function () {
    var scopeCounters = new Map();
    document.querySelectorAll("[data-reveal]").forEach(function (el) {
      el.classList.add("reveal");
      var manualDelay = parseInt(el.getAttribute("data-delay"), 10);
      if (manualDelay) {
        el.style.setProperty("--reveal-delay", (manualDelay / 1000) + "s");
        return;
      }
      var scope = el.closest("[data-reveal-scope], section, .footer, .brand-band, .partner-band") || document.body;
      var i = scopeCounters.get(scope) || 0;
      el.style.setProperty("--reveal-delay", (i * REVEAL_STEP).toFixed(2) + "s");
      scopeCounters.set(scope, i + 1);
    });
  })();

  observeReveals();

  // Dinamički generisane kartice (npr. proizvodi): kapirano stepenasto
  // pojavljivanje. Poziva js/products.js posle svakog render-a grida.
  window.svRevealCards = function (container) {
    if (!container) return;
    var cap = 5;
    var items = Array.prototype.slice.call(container.children);
    items.forEach(function (el, idx) {
      el.classList.add("reveal");
      el.style.setProperty("--reveal-delay", (Math.min(idx, cap) * REVEAL_STEP).toFixed(2) + "s");
    });
    observeEls(items);
  };

  /* ----- Hero: stepenasto pojavljivanje (brojevi poslednji) ----- */
  (function heroFx() {
    var hero = document.querySelector(".hero");
    if (!hero) return;
    document.querySelectorAll(".hero .reveal-up").forEach(function (el, i) {
      el.style.setProperty("--d", (0.06 * i + 0.05).toFixed(2) + "s");
    });
    document.querySelectorAll(".hero .reveal-pop").forEach(function (el, i) {
      el.style.setProperty("--d", (0.6 + 0.14 * i).toFixed(2) + "s");
    });
  })();

  /* ----- Vaš brend: bočice padaju redom kad sekcija uđe u ekran, resetuju se kad izađe ----- */
  (function vasBrendDrop() {
    var section = document.getElementById("vas-brend");
    if (!section) return;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      section.classList.add("is-visible");
      setTimeout(function () { if (typeof positionProcessArrows === "function") positionProcessArrows(); }, 50);
      return;
    }

    var vbObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          section.classList.add("is-visible");
          vbObserver.unobserve(section);
          /* Koraci procesa (ikonice) se pomeraju iz translateY(14px) u konačnu poziciju
             tokom reveal animacije (do 0,6s kašnjenja + 0,4s trajanja) — strelice se
             ponovo pozicioniraju tek kad se ta animacija potpuno završi. */
          setTimeout(function () { if (typeof positionProcessArrows === "function") positionProcessArrows(); }, 1050);
        }
      });
    }, { threshold: 0.25 });
    vbObserver.observe(section);
  })();

  /* ----- Godina u footeru ----- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ----- #vas-brend: strelice tačno na sredini između ikonica susednih koraka -----
     Strelica ostaje flex stavka iste veličine kao pre (da se raspored koraka ne pomera),
     ali se njen svg apsolutno pozicionira na osnovu stvarnih ivica ikonica. */
  function positionProcessArrows() {
    document.querySelectorAll(".vb__process-list").forEach(function (list) {
      var icons = Array.prototype.slice.call(list.querySelectorAll(".vb__process-ico"));
      var arrows = Array.prototype.slice.call(list.querySelectorAll(".vb__process-arrow"));
      if (!icons.length || !arrows.length) return;
      var listRect = list.getBoundingClientRect();
      if (!listRect.width) return;
      arrows.forEach(function (arrow, i) {
        var prevIcon = icons[i];
        var nextIcon = icons[i + 1];
        var svg = arrow.querySelector("svg");
        if (!prevIcon || !nextIcon || !svg) return;
        var pr = prevIcon.getBoundingClientRect();
        var nr = nextIcon.getBoundingClientRect();
        var sr = svg.getBoundingClientRect();
        var midX = (pr.right + nr.left) / 2 - listRect.left;
        var midY = (pr.top + pr.bottom) / 2 - listRect.top;
        svg.style.left = (midX - sr.width / 2) + "px";
        svg.style.top = (midY - sr.height / 2) + "px";
      });
    });
  }
  positionProcessArrows();
  window.addEventListener("load", positionProcessArrows);
  window.addEventListener("resize", positionProcessArrows);
})();

/* Telefon: visina ekrana po stvarnom vidljivom delu (iOS Safari trake) */
(function () {
  var mq = window.matchMedia("(max-width: 767px)");
  function setScreenH() {
    var root = document.documentElement;
    if (!mq.matches) { root.style.removeProperty("--screen-h"); return; }
    var header = document.querySelector(".site-header");
    var hh = header ? header.getBoundingClientRect().height : 57;
    var vh = window.innerHeight;
    root.style.setProperty("--screen-h", Math.round(vh - hh) + "px");
  }
  setScreenH();
  window.addEventListener("resize", setScreenH);
  window.addEventListener("orientationchange", setScreenH);
  window.addEventListener("load", setScreenH);
  if (mq.addEventListener) mq.addEventListener("change", setScreenH);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(setScreenH);
  window.addEventListener("pageshow", setScreenH);

  /* Telefon: koraci Vaš brend prelaze u okvir slike, da stoje na sredini slike */
  var proc = document.querySelector(".vb__text--mobile .vb__process");
  var stage = document.getElementById("vbStage");
  var home = proc ? proc.parentNode : null;
  var next = proc ? proc.nextSibling : null;
  function placeProc() {
    if (!proc || !stage) return;
    if (mq.matches) { if (proc.parentNode !== stage) stage.appendChild(proc); }
    else if (proc.parentNode !== home) { home.insertBefore(proc, next); }
  }
  placeProc();
  window.addEventListener("resize", placeProc);
  if (mq.addEventListener) mq.addEventListener("change", placeProc);
})();

/* Stable layout height; do not resize whole page during a toolbar gesture. */
(function syncMobileViewport() {
  var root = document.documentElement;
  var head = document.querySelector(".kontakt__head");
  var header = document.querySelector(".site-header");
  var mq = window.matchMedia("(max-width: 767px)");
  var modern = window.CSS && CSS.supports("height", "100lvh");
  var lastWidth = 0;
  function update() {
    if (!mq.matches) {
      root.style.removeProperty("--mobile-screen");
      root.style.removeProperty("--contact-head-height");
      lastWidth = 0;
      return;
    }
    if (head) {
      var measured = Math.ceil(head.getBoundingClientRect().height) + "px";
      if (root.style.getPropertyValue("--contact-head-height") !== measured) root.style.setProperty("--contact-head-height", measured);
    }
    if (modern) {
      root.style.removeProperty("--mobile-screen");
      return;
    }
    var width = root.clientWidth;
    if (width === lastWidth) return;
    lastWidth = width;
    var h = header ? header.getBoundingClientRect().height : 56;
    root.style.setProperty("--mobile-screen", Math.ceil(window.innerHeight - h + 1) + "px");
  }
  window.addEventListener("resize", update, {passive:true});
  window.addEventListener("orientationchange", function () { lastWidth=0; window.setTimeout(update, 150); });
  window.addEventListener("load", update);
  if (window.ResizeObserver && head) { new ResizeObserver(update).observe(head); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(update);
  update();
})();

(function phoneImageLoading() {
  if (!window.matchMedia("(max-width: 767px)").matches) return;
  document.querySelectorAll(".products-teaser__img,.biz__photo,.vb__bg,.vg__img,.vshot__img").forEach(function(img) {
    img.setAttribute("loading","eager");
    img.setAttribute("fetchpriority","low");
  });
  if (document.querySelector(".home-hero")) {
    document.querySelectorAll('a[href^="index.html#"]').forEach(function(link) {
      link.setAttribute("href", link.getAttribute("href").replace("index.html",""));
    });
  }
})();

/* Telefon: Google mapa u Kontaktu ume da iscrta samo mali deo sebe ako se
   učita dok je okvir skriven/pomeren ili pre nego što dobije konačnu veličinu.
   Ponovo je učitavamo (isti src) čim prvi put uđe u ekran i pri promeni širine. */
(function reloadKontaktMap() {
  var mq = window.matchMedia("(max-width: 767px)");
  var iframe = document.querySelector(".kontakt__map iframe");
  if (!mq.matches || !iframe) return;
  var src = iframe.getAttribute("src");
  if (!src) return;
  function reload() {
    iframe.src = "about:blank";
    window.requestAnimationFrame(function () { iframe.src = src; });
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { reload(); io.disconnect(); }
      });
    }, { threshold: 0.01 });
    io.observe(iframe);
  }
  var lastWidth = window.innerWidth;
  window.addEventListener("resize", function () {
    if (window.innerWidth === lastWidth) return;
    lastWidth = window.innerWidth;
    reload();
  }, { passive: true });
})();
