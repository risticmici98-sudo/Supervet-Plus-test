/* =========================================================
   Supervet Plus — proizvodi (robna marka Supervet Plus)
   Jedan izvor podataka za dve stranice:
   - početna (index.html): prikazuje top 5 u #top5Grid
   - Svi proizvodi (proizvodi.html): svih 25 + filteri u #allGrid
   Nazivi proizvoda su isti na oba jezika; opisi i kategorije se
   prevode preko window.__lang i window.I18N.
   Cene NISU izmišljane. Kada dobijemo cenovnik, dodati polje price.
   ========================================================= */

var PHONE = "+381640362230";
var IMG = "assets/images/proizvodi/";

/* Kategorije (interni ključ = SR naziv) i njihov i18n ključ */
var CATS = [
  { key: "Sve",                i18n: "cat_sve" },
  { key: "Nega i lepota",      i18n: "cat_nega" },
  { key: "Prirodna zaštita",   i18n: "cat_zastita" },
  { key: "Higijena doma",      i18n: "cat_higijena" },
  { key: "Poslastice",         i18n: "cat_poslastice" },
  { key: "Grooming za salone", i18n: "cat_grooming5" }
];

function catLabel(key) {
  for (var i = 0; i < CATS.length; i++) {
    if (CATS[i].key === key) {
      return (typeof window.t === "function") ? window.t(CATS[i].i18n) : key;
    }
  }
  return key;
}

/* Bedževi (oznake) */
var BADGE_I18N = {
  ph:      "badge_ph",
  noparab: "badge_noparab",
  noalc:   "badge_noalc",
  barrier: "badge_barrier",
  pack5l:  "badge_pack5l",
  smoked:  "badge_smoked"
};
function badgeLabel(key) {
  var k = BADGE_I18N[key];
  return (k && typeof window.t === "function") ? window.t(k) : key;
}

/* PRAVI proizvodi (slike: assets/images/proizvodi/<slug>.webp) */
var PRODUCTS = [
  /* --- Nega i lepota --- */
  { slug: "basic-shampoo", name: "Basic Shampoo", cat: "Nega i lepota",
    desc: { sr: "pH neutralan šampon za svaku vrstu dlake.", en: "A pH-neutral shampoo for every coat type." },
    badges: ["ph", "noparab", "noalc"] },
  { slug: "sensitive-shampoo", name: "Sensitive Shampoo", cat: "Nega i lepota", top5: true,
    desc: { sr: "Blag šampon za osetljivu kožu, bez parabena i alkohola.", en: "A gentle shampoo for sensitive skin, free of parabens and alcohol." },
    badges: ["ph", "noparab", "noalc"] },
  { slug: "white-shampoo", name: "White Shampoo", cat: "Nega i lepota",
    desc: { sr: "Šampon za belu i svetlu dlaku.", en: "A shampoo for white and light coats." },
    badges: ["ph", "noparab", "noalc"] },
  { slug: "puppy-shampoo", name: "Puppy Shampoo", cat: "Nega i lepota",
    desc: { sr: "Blag šampon za štence i mlade mačke.", en: "A gentle shampoo for puppies and kittens." },
    badges: ["ph", "noparab", "noalc"] },
  { slug: "pet-cologne", name: "Pet Cologne", cat: "Nega i lepota",
    desc: { sr: "Miris za dlaku posle kupanja, bez alkohola.", en: "A light scent for the coat after a bath, alcohol-free." },
    badges: ["noalc", "noparab"] },
  { slug: "paw-protector", name: "Paw Protector", cat: "Nega i lepota", top5: true,
    desc: { sr: "Balzam za jastučiće šapa. Štiti od vrelog asfalta, soli i snega.", en: "A balm for paw pads. It protects against hot asphalt, salt and snow." },
    badges: ["noparab"] },
  { slug: "dental-fresh", name: "Dental Fresh", cat: "Nega i lepota", top5: true,
    desc: { sr: "Za svežinu daha i čistije zube. Nekoliko kapi u vodu za piće.", en: "For fresher breath and cleaner teeth. A few drops in the drinking water." },
    badges: ["noalc"] },
  { slug: "vlazne-maramice", name: "Vlažne maramice", nameEn: "Wet Wipes", cat: "Nega i lepota",
    desc: { sr: "Maramice za brzo čišćenje šapa i dlake, bez alkohola.", en: "Wipes for a quick clean of paws and coat, alcohol-free." },
    badges: ["noalc", "noparab"] },

  /* --- Prirodna zaštita --- */
  { slug: "super-trio-protector", name: "Super-Trio Protector", cat: "Prirodna zaštita", top5: true, protective: true,
    desc: { sr: "Prirodna zaštita od krpelja, buva i komaraca. Pravi barijeru i tera nametnike, ne ubija ih.", en: "Natural protection from ticks, fleas and mosquitoes. It forms a barrier and repels pests instead of killing them." },
    badges: ["barrier"] },
  { slug: "super-protector-pas", name: "Super Protector za pse", nameEn: "Super Protector for dogs", cat: "Prirodna zaštita", protective: true,
    desc: { sr: "Kapi za pse koje teraju krpelje i buve. Prirodna barijera, ne ubija nametnike.", en: "Drops for dogs that keep ticks and fleas away. A natural barrier, not a poison." },
    badges: ["barrier"] },
  { slug: "super-protector-macka", name: "Super Protector za mačke", nameEn: "Super Protector for cats", cat: "Prirodna zaštita", protective: true,
    desc: { sr: "Kapi za mačke koje teraju krpelje i buve. Prirodna barijera, ne ubija nametnike.", en: "Drops for cats that keep ticks and fleas away. A natural barrier, not a poison." },
    badges: ["barrier"] },
  { slug: "calming-spray", name: "Calming Spray", cat: "Prirodna zaštita", top5: true,
    desc: { sr: "Umiruje psa i mačku u stresnim situacijama, pre puta ili kod grmljavine.", en: "Calms dogs and cats in stressful moments, before a trip or during a storm." },
    badges: ["noalc"] },
  { slug: "super-chew-stop", name: "Super Chew Stop", cat: "Prirodna zaštita",
    desc: { sr: "Sprej koji odvraća psa od griženja nameštaja i stvari po kući.", en: "A spray that keeps your dog from chewing furniture and things around the house." },
    badges: [] },
  { slug: "trening-kapi", name: "Trening kapi", nameEn: "Training Drops", cat: "Prirodna zaštita",
    desc: { sr: "Uče štene da obavlja nuždu na mestu koje Vi odredite.", en: "Teach a puppy to do its business in the spot you choose." },
    badges: [] },

  /* --- Higijena doma --- */
  { slug: "universal-floor", name: "Universal Floor Cleaner", cat: "Higijena doma",
    desc: { sr: "Sredstvo za pranje svih podova po kojima ljubimci hodaju.", en: "A cleaner for all the floors your pets walk on." },
    badges: [] },
  { slug: "insect-floor", name: "Insect Stop Floor Cleaner", cat: "Higijena doma",
    desc: { sr: "Sredstvo za podove koje drži insekte dalje od kuće.", en: "A floor cleaner that keeps insects away from your home." },
    badges: ["barrier"] },
  { slug: "super-urine-stain-and-odor-eliminator", name: "Super Urine Stain and Odor Eliminator", cat: "Higijena doma",
    desc: { sr: "Uklanja mrlje i neutrališe miris urina.", en: "Removes stains and neutralises urine odour." },
    badges: [] },

  /* --- Poslastice (prirodne dimljene) --- */
  { slug: "dimljena-svinjska-kost", name: "Dimljena svinjska kost", nameEn: "Smoked Pork Bone", cat: "Poslastice",
    desc: { sr: "Prirodna dimljena poslastica za duže žvakanje.", en: "A naturally smoked treat for longer chewing." },
    badges: ["smoked"] },
  { slug: "dimljene-pilece-nogice", name: "Dimljene pileće nogice", nameEn: "Smoked Chicken Feet", cat: "Poslastice",
    desc: { sr: "Hrskava dimljena poslastica za pse.", en: "A crunchy smoked treat for dogs." },
    badges: ["smoked"] },
  { slug: "dimljene-svinjske-usi", name: "Dimljene svinjske uši", nameEn: "Smoked Pork Ears", cat: "Poslastice",
    desc: { sr: "Dimljena poslastica koju psi vole.", en: "A smoked treat dogs love." },
    badges: ["smoked"] },
  { slug: "dimljeni-svinjski-papci", name: "Dimljeni svinjski papci", nameEn: "Smoked Pork Trotters", cat: "Poslastice",
    desc: { sr: "Tvrda dimljena poslastica za duže žvakanje.", en: "A hard smoked treat for longer chewing." },
    badges: ["smoked"] },

  /* --- Grooming za salone (profesionalna pakovanja 5L) --- */
  { slug: "grooming-basic", name: "Grooming Basic 5L", cat: "Grooming za salone",
    desc: { sr: "Profesionalno pakovanje od 5L za salone. pH neutralan šampon za svaku dlaku.", en: "A 5L professional pack for salons. A pH-neutral shampoo for every coat." },
    badges: ["ph", "pack5l"] },
  { slug: "grooming-sensitive", name: "Grooming Sensitive 5L", cat: "Grooming za salone",
    desc: { sr: "Profesionalno pakovanje od 5L za salone. Blag šampon za osetljivu kožu.", en: "A 5L professional pack for salons. A gentle shampoo for sensitive skin." },
    badges: ["ph", "pack5l"] },
  { slug: "grooming-white", name: "Grooming White 5L", cat: "Grooming za salone",
    desc: { sr: "Profesionalno pakovanje od 5L za salone. Šampon za belu dlaku.", en: "A 5L professional pack for salons. A shampoo for white coats." },
    badges: ["ph", "pack5l"] },
  { slug: "grooming-fleas-ticks-away", name: "Grooming Fleas and Ticks Away 5L", cat: "Grooming za salone", protective: true,
    desc: { sr: "Profesionalno pakovanje od 5L. Šampon koji tera buve i krpelje, prirodna barijera.", en: "A 5L professional pack. A shampoo that keeps fleas and ticks away, a natural barrier." },
    badges: ["pack5l", "barrier"] }
];

function productName(p) {
  return (window.__lang === "en" && p.nameEn) ? p.nameEn : p.name;
}
function productDesc(p) {
  if (p.desc && typeof p.desc === "object") return p.desc[window.__lang] || p.desc.sr;
  return p.desc || "";
}
function productImg(p) { return IMG + p.slug + ".webp"; }

function badgesHtml(p) {
  if (!p.badges || !p.badges.length) return "";
  var items = p.badges.map(function (b) {
    return '<span class="pcard__badge">' + badgeLabel(b) + "</span>";
  }).join("");
  return '<div class="pcard__badges">' + items + "</div>";
}

/* =========================================================
   POČETNA — top 5 (slika, naziv, jedna rečenica, Detaljnije)
   ========================================================= */
function renderTop5() {
  var grid = document.getElementById("top5Grid");
  if (!grid) return;
  var detail = (typeof window.t === "function") ? window.t("product_detail") : "Detaljnije";
  var list = PRODUCTS.filter(function (p) { return p.top5; });
  grid.innerHTML = list.map(function (p) {
    var href = "proizvodi.html#" + p.slug;
    return '' +
      '<article class="pcard pcard--top">' +
        '<a class="pcard__media" href="' + href + '">' +
          '<img src="' + productImg(p) + '" alt="' + productName(p) + '" loading="lazy" decoding="async" width="800" height="600" />' +
        '</a>' +
        '<div class="pcard__body">' +
          '<h3 class="pcard__name">' + productName(p) + '</h3>' +
          '<p class="pcard__desc">' + productDesc(p) + '</p>' +
          '<a class="pcard__more" href="' + href + '">' + detail +
            ' <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '</a>' +
        '</div>' +
      '</article>';
  }).join("");
}

/* =========================================================
   SVI PROIZVODI — grid + filteri + bedževi + „Pitajte za proizvod”
   ========================================================= */
var currentFilter = "Sve";

function productCardFull(p) {
  var ask = (typeof window.t === "function") ? window.t("product_ask_btn") : "Pitajte za proizvod";
  var note = p.protective
    ? '<p class="pcard__note">' + ((typeof window.t === "function") ? window.t("product_note") : "") + "</p>"
    : "";
  return '' +
    '<article class="pcard" id="' + p.slug + '" data-cat="' + p.cat + '">' +
      '<div class="pcard__media">' +
        badgesHtml(p) +
        '<img src="' + productImg(p) + '" alt="' + productName(p) + '" loading="lazy" decoding="async" width="800" height="600" />' +
      '</div>' +
      '<div class="pcard__body">' +
        '<span class="pcard__cat">' + catLabel(p.cat) + '</span>' +
        '<h3 class="pcard__name">' + productName(p) + '</h3>' +
        '<p class="pcard__desc">' + productDesc(p) + '</p>' +
        note +
        '<a class="btn btn--ask" href="tel:' + PHONE + '">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11 11 0 0 0 3.5.56 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11 11 0 0 0 .56 3.5 1 1 0 0 1-.24 1z" fill="currentColor"/></svg>' +
          '<span>' + ask + "</span>" +
        "</a>" +
      "</div>" +
    "</article>";
}

function renderAll(filter) {
  var grid = document.getElementById("allGrid");
  if (!grid) return;
  filter = filter || currentFilter;
  var list = (filter === "Sve") ? PRODUCTS : PRODUCTS.filter(function (p) { return p.cat === filter; });
  grid.innerHTML = list.map(productCardFull).join("");
}

function renderFilters() {
  var wrap = document.getElementById("allFilters");
  if (!wrap) return;
  wrap.innerHTML = CATS.map(function (c) {
    var on = c.key === currentFilter;
    return '<button class="chip' + (on ? " is-active" : "") + '" type="button" data-filter="' +
      c.key + '" aria-pressed="' + on + '">' + catLabel(c.key) + "</button>";
  }).join("");
}

function setFilter(key) {
  currentFilter = key;
  document.querySelectorAll("#allFilters .chip").forEach(function (chip) {
    var on = chip.getAttribute("data-filter") === key;
    chip.classList.toggle("is-active", on);
    chip.setAttribute("aria-pressed", on);
  });
  renderAll(key);
}

/* i18n poziva ovo pri promeni jezika */
window.renderProductsForLang = function () {
  renderTop5();
  renderFilters();
  renderAll(currentFilter);
};

document.addEventListener("DOMContentLoaded", function () {
  renderTop5();
  renderFilters();
  renderAll("Sve");

  var filters = document.getElementById("allFilters");
  if (filters) {
    filters.addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (chip) setFilter(chip.getAttribute("data-filter"));
    });
  }

  // ako je stranica otvorena sa #slug, skroluj do proizvoda
  if (document.getElementById("allGrid") && location.hash) {
    var el = document.getElementById(location.hash.slice(1));
    if (el) setTimeout(function () { el.scrollIntoView({ behavior: "smooth", block: "center" }); }, 60);
  }
});
