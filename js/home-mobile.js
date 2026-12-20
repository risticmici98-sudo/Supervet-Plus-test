/* Pocetna: meri vidljivi deo ekrana bez prerasporedjivanja tokom dodira/skrola. */
(function () {
  var mq = window.matchMedia("(max-width: 767px)");
  var body = document.body;
  var root = document.documentElement;
  var viewport = window.visualViewport;
  var timer = 0, lastScroll = 0, touching = false;
  var measuredWidth = 0, stableVh = 0;
  function el(s) { return document.querySelector(s); }
  function h(s) { var n = el(s); return n ? n.getBoundingClientRect().height : 0; }
  function px(v) { return parseFloat(v) || 0; }
  function pad(s) { var n = el(s); if (!n) return 0; var c = getComputedStyle(n); return px(c.paddingTop) + px(c.paddingBottom); }
  function margin(s) { var n = el(s); if (!n) return 0; var c = getComputedStyle(n); return px(c.marginTop) + px(c.marginBottom); }
  function gap(s) { var n = el(s); return n ? px(getComputedStyle(n).rowGap) : 0; }
  function set(name, n) {
    var v = Math.max(0, Math.round(n)) + "px";
    if (body.style.getPropertyValue(name) !== v) body.style.setProperty(name, v);
  }
  function editing() { return /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement && document.activeElement.tagName || ""); }
  function stableHeight() {
    var width = root.clientWidth;
    if (stableVh && measuredWidth === width) return stableVh;
    measuredWidth = width;
    var initial = viewport && viewport.height || window.innerHeight;
    if (window.CSS && CSS.supports("height", "100svh")) {
      var probe = document.createElement("div");
      probe.style.cssText = "position:absolute;left:0;top:0;width:0;height:100svh;visibility:hidden;pointer-events:none;";
      body.appendChild(probe);
      var small = probe.getBoundingClientRect().height;
      probe.remove();
      if (small > 0) initial = Math.min(initial, small);
    }
    stableVh = initial;
    return stableVh;
  }
  function layout() {
    if (!mq.matches) {
      ["--home-screen","--home-full-screen","--home-hero-photo","--home-products-photo","--home-biz-photo","--home-vb-stage","--home-vg-photo","--home-contact-card"].forEach(function (n) { body.style.removeProperty(n); });
      measuredWidth = 0; stableVh = 0;
      return;
    }
    if (editing() || (viewport && Math.abs(viewport.scale - 1) > 0.01)) return;
    var vh = stableHeight();
    var hh = h(".site-header");
    if (root.style.getPropertyValue("--home-header") !== hh + "px") root.style.setProperty("--home-header", hh + "px");
    var available = Math.max(240, Math.ceil(vh - hh) + 2);
    set("--home-screen", available);
    // iOS has a translucent browser toolbar over page content. Reserve
    // the whole physical display below the status area, not just visualViewport.
    // On other browsers CSS 100lvh handles collapsible browser bars.
    var ios = /iPhone|iPod/.test(navigator.userAgent) ||
      (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    if (ios && screen.height > screen.width && Math.abs(screen.width - root.clientWidth) < 30) {
      set("--home-full-screen", Math.max(available, screen.height - 48 - hh + 2));
    } else {
      body.style.removeProperty("--home-full-screen");
    }
    set("--home-hero-photo", Math.max(175, available - h(".hero__overlay")));
    set("--home-products-photo", Math.max(140, available - pad(".products-teaser__inner") - h(".products-teaser__text") - h(".products-teaser__caption") - margin(".products-teaser__caption") - gap(".products-teaser__inner")));
    set("--home-biz-photo", Math.max(125, available - pad(".biz__inner") - h(".biz__eyebrow--top") - margin(".biz__eyebrow--top") - h(".biz__text") - h(".biz__bar") - gap(".biz__grid") - gap(".biz__media")));
    set("--home-vb-stage", Math.max(160, available - pad(".vb") - h(".vb__text--mobile") - 76));
    var vgBodies = Array.prototype.reduce.call(document.querySelectorAll(".vg__body"), function (sum, n) { return sum + n.getBoundingClientRect().height; }, 0);
    set("--home-vg-photo", Math.max(80, (available - pad(".vg") - h(".vg .biz__eyebrow") - margin(".vg .biz__eyebrow") - gap(".vg__grid") - vgBodies) / 2));
    set("--home-contact-card", Math.max(0, available - px(getComputedStyle(el(".kontakt")).paddingTop) - h(".kontakt__head") - margin(".kontakt__grid")));
  }
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(function settle() {
      if (touching || Date.now() - lastScroll < 180) { timer = setTimeout(settle, 200); return; }
      layout();
    }, 200);
  }
  window.addEventListener("scroll", function () { lastScroll = Date.now(); }, {passive:true});
  window.addEventListener("touchstart", function () { touching = true; }, {passive:true});
  ["touchend","touchcancel"].forEach(function (t) { window.addEventListener(t,function () { touching = false; },{passive:true}); });
  window.addEventListener("resize", function () { if (root.clientWidth !== measuredWidth) schedule(); }, {passive:true});
  window.addEventListener("orientationchange", function () { measuredWidth = 0; schedule(); }, {passive:true});
  window.addEventListener("load",schedule);
  window.addEventListener("pageshow",schedule);
  document.addEventListener("focusin", function () { if (editing()) root.classList.add("home-editing"); });
  document.addEventListener("focusout", function () { if (!editing()) root.classList.remove("home-editing"); schedule(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  if (window.ResizeObserver) {
    var ro = new ResizeObserver(schedule);
    [".site-header",".hero__overlay",".products-teaser__text",".biz__text",".biz__bar",".vb__text--mobile",".kontakt__head",".vg__body"].forEach(function (s) {
      document.querySelectorAll(s).forEach(function (n) { ro.observe(n); });
    });
  }
  layout();
})();
