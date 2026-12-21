/* Vaš brend: kategorije, koraci i galerija */
(function () {
  /* Na telefonu uvod i proces dele prvi ekran. Vratiti izvorni redosled na vecim ekranima. */
  var mobile = window.matchMedia("(max-width: 767px)");
  var hero = document.querySelector(".vbh");
  var process = document.getElementById("vb-proces");
  var gallery = document.getElementById("vb-galerija");
  var cta = document.querySelector(".vbcta");
  function arrangeBrand() {
    if (!hero || !process || !gallery) return;
    if (mobile.matches) {
      hero.appendChild(process);
      if (cta) gallery.appendChild(cta);
    } else {
      gallery.parentNode.insertBefore(process, gallery);
      if (cta) gallery.parentNode.insertBefore(cta, gallery.nextSibling);
    }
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
      Array.prototype.forEach.call(items, function (b) { b.classList.remove("is-active"); b.setAttribute("aria-pressed", "false"); });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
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
    var slides = Array.prototype.slice.call(track.querySelectorAll("img"));
    var counter = document.getElementById("vbgCount");
    var toggle = document.getElementById("vbgToggle");
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var paused = reduceMotion, visible = false, hovered = false, focused = false, timer = null;
    function step() {
      var first = slides[0], second = slides[1];
      return first && second ? second.offsetLeft - first.offsetLeft : track.clientWidth;
    }
    function updateCount() {
      if (counter) counter.textContent = Math.min(slides.length, Math.round(track.scrollLeft / Math.max(1,step())) + 1) + " / " + slides.length;
    }
    function move(direction) {
      var end = Math.max(0, track.scrollWidth - track.clientWidth);
      if (direction > 0 && track.scrollLeft >= end - 3) track.scrollTo({left:0, behavior:reduceMotion?"auto":"smooth"});
      else if (direction < 0 && track.scrollLeft <= 3) track.scrollTo({left:end, behavior:reduceMotion?"auto":"smooth"});
      else track.scrollBy({left:direction * step(), behavior:reduceMotion?"auto":"smooth"});
    }
    function schedule() {
      if (timer) clearInterval(timer);
      timer = null;
      if (!paused && visible && !hovered && !focused && !document.hidden) timer = setInterval(function () { move(1); }, 5000);
    }
    function pause(value) {
      paused = value;
      if (toggle) {
        toggle.classList.toggle("is-paused", paused);
        toggle.setAttribute("aria-label", paused ? "Pokrenite automatsku smenu fotografija" : "Pauzirajte automatsku smenu fotografija");
      }
      schedule();
    }
    document.querySelector(".vbg__nav--prev").addEventListener("click", function () { pause(true); move(-1); });
    document.querySelector(".vbg__nav--next").addEventListener("click", function () { pause(true); move(1); });
    if (toggle) toggle.addEventListener("click", function () { pause(!paused); });
    track.addEventListener("scroll", updateCount, {passive:true});
    track.addEventListener("touchstart", function () { pause(true); }, {passive:true});
    var wrap = track.parentNode;
    wrap.addEventListener("mouseenter", function () { hovered=true; schedule(); });
    wrap.addEventListener("mouseleave", function () { hovered=false; schedule(); });
    wrap.addEventListener("focusin", function () { focused=true; schedule(); });
    wrap.addEventListener("focusout", function () { setTimeout(function(){ focused=wrap.contains(document.activeElement); schedule(); },0); });
    document.addEventListener("visibilitychange", schedule);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) { visible=entries[0].isIntersecting; schedule(); }, {threshold:0.35}).observe(track);
    } else { visible=true; }
    updateCount();
    pause(paused);
  }
})();
