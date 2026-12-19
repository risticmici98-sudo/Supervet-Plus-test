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

  /* ----- 3. Kako započinjemo saradnju: tačno sinhronizovana animacija dot + linija + tekst -----
     Redosled: tačkica 1 + tekst 1 odmah; linija 1 se iscrtava; kad stigne do tačkice 2,
     tačkica 2 i tekst 2 se pojavljuju; linija 2 se iscrtava; kad stigne do tačkice 3,
     tačkica 3 i tekst 3 se pojavljuju. Ukupno ~2,5s, samo jednom. */
  var stepsSection = document.getElementById("psSteps");
  if (stepsSection) {
    var steps = Array.prototype.slice.call(stepsSection.querySelectorAll(".ps-step"));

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
            stepsObserver.unobserve(stepsSection);
          }
        });
      }, { threshold: 0.3 });
      stepsObserver.observe(stepsSection);
    }
  }
});
