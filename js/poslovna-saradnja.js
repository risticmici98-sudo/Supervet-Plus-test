/* =========================================================
   Stranica Poslovna saradnja — animacije specifične za ovu stranicu
   ========================================================= */
document.addEventListener("DOMContentLoaded", function () {
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----- 1. Hero: veoma blago jednokratno približavanje pozadinske fotografije ----- */
  var hero = document.getElementById("psHero");
  if (hero && !prefersReduced) {
    setTimeout(function () { hero.classList.add("is-zoomed"); }, 300);
  }

  /* ----- 2. Telefon: "Kako započinjemo saradnju?" + "Vidite Vaše proizvode"
     (ps-cta) zajedno zauzimaju tačno jedan ekran — koraci gore (bež),
     ps-cta dole (žalfija). Stara posebna sekcija koraka na telefonu
     više ne postoji; njen sadržaj ide u novi omotač na vrhu ps-cta. ----- */
  var comboSteps = null;
  if (window.matchMedia("(max-width: 767px)").matches) {
    var stepsTitle = document.querySelector(".ps-steps__title");
    var stepsRow = document.querySelector(".ps-steps__row");
    var ctaSection = document.querySelector(".ps-cta");
    var oldStepsSection = document.getElementById("psSteps");
    if (stepsTitle && stepsRow && ctaSection) {
      comboSteps = document.createElement("div");
      comboSteps.className = "ps-combo-steps";
      comboSteps.appendChild(stepsTitle);
      comboSteps.appendChild(stepsRow);
      ctaSection.insertBefore(comboSteps, ctaSection.firstChild);
      if (oldStepsSection && oldStepsSection.parentNode) {
        oldStepsSection.parentNode.removeChild(oldStepsSection);
      }
    }
  }

  /* ----- 2b. Telefon: tačna podela prostora između koraka i ps-cta, tako da
     zbir njihovih visina bude tačno 100svh (100vh rezerva) minus zaglavlje,
     sadržaj u obe polovine centriran, ništa odsečeno. ----- */
  (function syncComboHeights() {
    var ctaInner = document.querySelector(".ps-cta__inner");
    var ctaSectionEl = document.querySelector(".ps-cta");
    if (!comboSteps || !ctaInner || !ctaSectionEl) return;

    function run() {
      if (!window.matchMedia("(max-width: 767px)").matches) {
        comboSteps.style.height = "";
        ctaInner.style.height = "";
        return;
      }
      comboSteps.style.height = "";
      ctaInner.style.height = "";
      var header = document.querySelector(".site-header");
      var headerH = header ? header.getBoundingClientRect().height : 56;
      var mobileScreen = window.innerHeight - headerH;
      var stepsH = comboSteps.getBoundingClientRect().height;
      var ctaH = ctaInner.getBoundingClientRect().height;
      var leftover = mobileScreen - (stepsH + ctaH);
      if (leftover >= 0) {
        var extra = leftover / 2;
        comboSteps.style.height = Math.round(stepsH + extra) + "px";
        ctaInner.style.height = Math.round(ctaH + extra) + "px";
      }
      /* Ako sadržaj prirodno ne staje u jedan ekran, ne siliti fiksnu visinu
         (ništa se ne sme odseći) — ostaje prirodna visina obe polovine. */
    }

    run();
    window.addEventListener("resize", run, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(run);
    }
  })();

  /* ----- 3. Kako započinjemo saradnju: tačno sinhronizovana animacija dot + linija + tekst -----
     Redosled: tačkica 1 + tekst 1 odmah; linija 1 se iscrtava; kad stigne do tačkice 2,
     tačkica 2 i tekst 2 se pojavljuju; linija 2 se iscrtava; kad stigne do tačkice 3,
     tačkica 3 i tekst 3 se pojavljuju. Ukupno ~2,5s, samo jednom. Nezavisno od toga
     gde se blok trenutno nalazi u stranici (desktop zasebna sekcija, telefon na vrhu
     "Saradnja prema Vašem poslovanju"). */
  var stepsRowEl = document.querySelector(".ps-steps__row");
  if (stepsRowEl) {
    var steps = Array.prototype.slice.call(stepsRowEl.querySelectorAll(".ps-step"));

    function showAllInstantly() {
      steps.forEach(function (s) { s.classList.add("is-active", "is-drawing"); });
    }

    function runSequence() {
      var LINE_DRAW_MS = 900;
      var PAUSE_MS = 120;
      var t = 0;
      steps.forEach(function (step, i) {
        (function (stepRef, delay) {
          setTimeout(function () { stepRef.classList.add("is-active"); }, delay);
        })(step, t);

        if (i < steps.length - 1) {
          (function (stepRef, delay) {
            setTimeout(function () { stepRef.classList.add("is-drawing"); }, delay + PAUSE_MS);
          })(step, t);
          t += PAUSE_MS + LINE_DRAW_MS;
        }
      });
    }

    if (prefersReduced || !("IntersectionObserver" in window)) {
      showAllInstantly();
    } else {
      var stepsObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            runSequence();
            stepsObserver.unobserve(stepsRowEl);
          }
        });
      }, { threshold: 0.3 });
      stepsObserver.observe(stepsRowEl);
    }
  }
});
