/* Vaš brend: kategorije, koraci i galerija */
(function () {
  /* Na telefonu uvod i proces dele prvi ekran. Vratiti izvorni redosled na vecim ekranima. */
  var mobile = window.matchMedia("(max-width: 767px)");
  var hero = document.querySelector(".vbh");
  var process = document.getElementById("vb-proces");
  var gallery = document.getElementById("vb-galerija");
  function arrangeBrand() {
    if (!hero || !process || !gallery) return;
    if (mobile.matches) hero.appendChild(process);
    else gallery.parentNode.insertBefore(process, gallery);
  }
  arrangeBrand();
  if (mobile.addEventListener) mobile.addEventListener("change", arrangeBrand);
  else if (mobile.addListener) mobile.addListener(arrangeBrand);
  var items = document.querySelectorAll(".vbc__item");
  var img = document.getElementById("vbcImg");
  var label = document.getElementById("vbcLabel");
  /* preload */ Array.prototype.forEach.call(items, function (b) { var i = new Image(); i.src = b.getAttribute("data-img"); });
  Array.prototype.forEach.call(items, function (btn) {
    btn.addEventListener("click", function () {
      Array.prototype.forEach.call(items, function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      label.textContent = btn.getAttribute("data-label");
      var cc = document.getElementById("vbcCtaCat"); if (cc) cc.textContent = btn.querySelector("span").textContent;
      var src = btn.getAttribute("data-img");
      if (img.getAttribute("src") === src) return;
      img.classList.add("is-fading");
      setTimeout(function () { img.src = src; img.onload = function () { img.classList.remove("is-fading"); }; }, 300);
    });
  });

  var stepsRow = document.getElementById("vbpSteps");
  if (stepsRow) {
    var steps = Array.prototype.slice.call(stepsRow.querySelectorAll(".vbp__step"));
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function showSteps() {
      steps.forEach(function (s) { s.classList.add("is-active", "is-drawing"); });
    }
    function animateSteps() {
      steps.forEach(function (s, index) {
        setTimeout(function () {
          s.classList.add("is-active");
          if (index < steps.length - 1) s.classList.add("is-drawing");
        }, index * 900);
      });
    }
    if (reduced || !("IntersectionObserver" in window)) showSteps();
    else {
      stepsRow.classList.add("is-animating");
      steps.forEach(function (s) { s.classList.remove("is-active", "is-drawing"); });
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateSteps();
            observer.unobserve(stepsRow);
          }
        });
      }, { threshold: 0.25 });
      observer.observe(stepsRow);
    }
  }

  var track = document.getElementById("vbgTrack");
  if (track) {
    var step = function () { var f = track.querySelector("img"); return f ? f.getBoundingClientRect().width + 16 : 300; };
    document.querySelector(".vbg__nav--prev").addEventListener("click", function () {
      if (track.scrollLeft <= 2) track.scrollLeft = track.scrollWidth; else track.scrollBy({ left: -step() });
    });
    document.querySelector(".vbg__nav--next").addEventListener("click", function () {
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 2) track.scrollLeft = 0; else track.scrollBy({ left: step() });
    });
  }
})();
