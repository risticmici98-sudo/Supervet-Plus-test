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
    desc: { sr: "Šampon za svaku vrstu dlake.", en: "A pH-neutral shampoo for every coat type." },
    details: { sr: ["Formulisan je za sve tipove dlake.", "Čini dlaku čistom i mekanom na dodir.", "pH neutralan.", "Bez parabena.", "Pakovanje 200 ml."],
               en: ["Formulated for all coat types.", "It leaves the coat clean and soft to the touch.", "pH-neutral.", "Paraben-free.", "200 ml pack."] },
    img: "assets/images/proizvodi/basic-shampoo.webp",
    badges: ["ph", "noparab", "noalc"] },
  { slug: "sensitive-shampoo", name: "Sensitive Shampoo", cat: "Nega i lepota", top5: true,
    desc: { sr: "Blag šampon za osetljivu kožu.", en: "A gentle shampoo for sensitive skin, free of parabens and alcohol." },
    details: { sr: ["Formulisan je za pse sa osetljivom kožom.", "Ne izaziva svrab, blaga formula koja ne šteti koži.", "pH neutralan.", "Bez parabena.", "Pakovanje 200 ml."],
               en: ["Formulated for dogs with sensitive skin.", "It does not cause itching, a gentle formula that is kind to the skin.", "pH-neutral.", "Paraben-free.", "200 ml pack."] },
    img: "assets/images/proizvodi/sensitive-shampoo.webp",
    badges: ["ph", "noparab", "noalc"] },
  { slug: "white-shampoo", name: "White Shampoo", cat: "Nega i lepota",
    desc: { sr: "Šampon za belu i svetlu dlaku.", en: "A shampoo for white and light coats." },
    details: { sr: ["Formulisan je za pse sa belom dlakom.", "Vraća dlaci sjaj i belinu, eliminiše žute mrlje.", "pH neutralan.", "Bez parabena.", "Pakovanje 200 ml."],
               en: ["Formulated for dogs with a white coat.", "It restores shine and whiteness and helps fade yellow stains.", "pH-neutral.", "Paraben-free.", "200 ml pack."] },
    img: "assets/images/proizvodi/white-shampoo.webp",
    badges: ["ph", "noparab", "noalc"] },
  { slug: "puppy-shampoo", name: "Puppy Shampoo", cat: "Nega i lepota",
    desc: { sr: "Blag šampon za štence i mlade mačke.", en: "A gentle shampoo for puppies and kittens." },
    details: { sr: ["Formulisan je za štence.", "Blaga formula koja poštuje nežnu kožu štenaca.", "Nežnog mirisa.", "pH neutralan.", "Bez parabena.", "Pakovanje 200 ml."],
               en: ["Formulated for puppies.", "A gentle formula that respects a puppy's delicate skin.", "A mild scent.", "pH-neutral.", "Paraben-free.", "200 ml pack."] },
    img: "assets/images/proizvodi/puppy-shampoo.webp",
    badges: ["ph", "noparab", "noalc"] },
  { slug: "pet-cologne-beauty", name: "Pet Cologne Beauty", cat: "Nega i lepota",
    desc: { sr: "Miris za dlaku posle kupanja.", en: "A light scent for the coat after a bath, alcohol-free." },
    details: { sr: ["Blagi mirisni sprej namenjen osvežavanju dlake i kože ljubimca.", "Sa hidratantnom kremom, sadrži aloe veru.", "Čuva higijenu ljubimca između kupanja.", "Ne isušuje kožu.", "Bez alkohola.", "Pakovanje 100 ml."],
               en: ["A gentle scented spray for freshening your pet's coat and skin.", "With a moisturising cream, it contains aloe vera.", "It helps keep your pet fresh between baths.", "It does not dry the skin.", "Alcohol-free.", "100 ml pack."] },
    img: "assets/images/proizvodi/pet-cologne-beauty.webp",
    badges: ["noalc", "noparab"] },
  { slug: "pet-cologne-elegant", name: "Pet Cologne Elegant", cat: "Nega i lepota",
    desc: { sr: "Miris za dlaku posle kupanja.", en: "A light scent for the coat after a bath, alcohol-free." },
    details: { sr: ["Blagi mirisni sprej namenjen osvežavanju dlake i kože ljubimca.", "Sa hidratantnom kremom, sadrži aloe veru.", "Čuva higijenu ljubimca između kupanja.", "Ne isušuje kožu.", "Bez alkohola.", "Pakovanje 100 ml."],
               en: ["A gentle scented spray for freshening your pet's coat and skin.", "With a moisturising cream, it contains aloe vera.", "It helps keep your pet fresh between baths.", "It does not dry the skin.", "Alcohol-free.", "100 ml pack."] },
    img: "assets/images/proizvodi/pet-cologne-elegant.webp",
    badges: ["noalc", "noparab"] },
  { slug: "pet-cologne-fresh", name: "Pet Cologne Fresh", cat: "Nega i lepota",
    desc: { sr: "Miris za dlaku posle kupanja.", en: "A light scent for the coat after a bath, alcohol-free." },
    details: { sr: ["Blagi mirisni sprej namenjen osvežavanju dlake i kože ljubimca.", "Sa hidratantnom kremom, sadrži aloe veru.", "Čuva higijenu ljubimca između kupanja.", "Ne isušuje kožu.", "Bez alkohola.", "Pakovanje 100 ml."],
               en: ["A gentle scented spray for freshening your pet's coat and skin.", "With a moisturising cream, it contains aloe vera.", "It helps keep your pet fresh between baths.", "It does not dry the skin.", "Alcohol-free.", "100 ml pack."] },
    img: "assets/images/proizvodi/pet-cologne-fresh.webp",
    badges: ["noalc", "noparab"] },
  { slug: "paw-protector", name: "Paw Protector", cat: "Nega i lepota", top5: true,
    desc: { sr: "Balzam za jastučiće šapa.", en: "A balm for paw pads." },
    details: { sr: ["Formulisan je da štiti šape od snega, soli, vrućeg trotoara.", "Sa aloe verom i uljem jojobe.", "Održava kožu i šape hidratantnim i mekanim.", "Ne sadrži alkohol.", "Pakovanje 100 ml."],
               en: ["Formulated to protect paws from snow, salt and hot pavement.", "With aloe vera and jojoba oil.", "It keeps the skin and paws moisturised and soft.", "Alcohol-free.", "100 ml pack."] },
    img: "assets/images/proizvodi/paw-protector.webp",
    badges: ["noparab"] },
  { slug: "dental-fresh", name: "Dental Fresh", cat: "Nega i lepota", top5: true,
    desc: { sr: "Za svežinu daha i čistije zube.", en: "For fresher breath and cleaner teeth." },
    details: { sr: ["Sprej za svež dah ljubimaca.", "Umiruje desni i pomaže u održavanju oralne higijene.", "Sa ekstraktom kamilice i nane.", "Ne sadrži alkohol.", "Nije medicinski proizvod.", "Pakovanje 100 ml."],
               en: ["A spray for fresher pet breath.", "It soothes the gums and helps with oral hygiene.", "With chamomile and mint extract.", "Alcohol-free.", "Not a medical product.", "100 ml pack."] },
    img: "assets/images/proizvodi/dental-fresh.webp",
    badges: ["noalc"] },
  { slug: "vlazne-maramice", name: "Vlažne maramice", nameEn: "Wet Wipes", cat: "Nega i lepota",
    desc: { sr: "Za brzo čišćenje šapa i dlake.", en: "Wipes for a quick clean of paws and coat, alcohol-free." },
    details: { sr: ["VAF! vlažne maramice.", "Smišljene su za detaljno čišćenje dlake, šapa i ostalih delova tela ljubimca.", "Neutralizator mirisa.", "Nežan losion bez alkohola.", "Pakovanje 50 kom."],
               en: ["VAF! wet wipes.", "Made for thorough cleaning of the coat, paws and other parts of your pet's body.", "An odour neutraliser.", "A gentle alcohol-free lotion.", "Pack of 50."] },
    img: "assets/images/proizvodi/vlazne-maramice.webp",
    badges: ["noalc", "noparab"] },

  /* --- Prirodna zaštita --- */
  { slug: "super-trio-protector", name: "Super-Trio Protector", cat: "Prirodna zaštita", top5: true, protective: true,
    desc: { sr: "Zaštita od krpelja, buva i komaraca.", en: "Natural protection from ticks, fleas and mosquitoes." },
    details: { sr: ["Sprej za prirodnu zaštitu pasa od buva, krpelja i komaraca.", "Svojim mirisima štiti psa tokom boravka napolju od prisustva insekata.", "Može se koristiti i nekoliko puta dnevno, sadrži aloe veru koja čuva kožu i dlaku.", "Pakovanje 100 ml."],
               en: ["A spray for natural protection of dogs from fleas, ticks and mosquitoes.", "Its scents help protect the dog while outdoors from the presence of insects.", "It can be used several times a day, and contains aloe vera that cares for the skin and coat.", "100 ml pack."] },
    img: "assets/images/proizvodi/super-trio-protector.webp",
    badges: ["barrier"] },
  { slug: "super-protector-pas", name: "Super Protector za pse", nameEn: "Super Protector for dogs", cat: "Prirodna zaštita", protective: true,
    desc: { sr: "Kapi koje teraju krpelje i buve.", en: "Drops for dogs that keep ticks and fleas away." },
    details: { sr: ["Prirodna zaštita na bazi ulja za pse od 2-10 kg / 10-20 kg / 20+ kg.", "Protiv buva i krpelja.", "Nim ulje i ulje lavande koje sprečava boravak buva i krpelja.", "Ne ubija ih, stvara efekat barijere."],
               en: ["Oil-based natural protection for dogs of 2-10 kg / 10-20 kg / 20+ kg.", "Against fleas and ticks.", "Neem oil and lavender oil that help keep fleas and ticks away.", "It does not kill them, it creates a barrier effect."] },
    img: "assets/images/proizvodi/super-protector-psi.webp",
    badges: ["barrier"] },
  { slug: "super-protector-macka", name: "Super Protector za mačke", nameEn: "Super Protector for cats", cat: "Prirodna zaštita", protective: true,
    desc: { sr: "Kapi koje teraju krpelje i buve.", en: "Drops for cats that keep ticks and fleas away." },
    details: { sr: ["Prirodna zaštita na bazi ulja za mačke do 7 kg protiv buva i krpelja.", "Neem ulje i ulje lavande koje sprečava boravak buva i krpelja.", "Ne ubija ih, stvara efekat barijere.", "SPOT ON 5x3 ml."],
               en: ["Oil-based natural protection for cats up to 7 kg, against fleas and ticks.", "Neem oil and lavender oil that help keep fleas and ticks away.", "It does not kill them, it creates a barrier effect.", "Spot-on 5x3 ml."] },
    img: "assets/images/proizvodi/super-protector-macke.webp",
    badges: ["barrier"] },
  { slug: "calming-spray", name: "Calming Spray", cat: "Prirodna zaštita", top5: true,
    desc: { sr: "Umiruje u stresnim situacijama.", en: "Calms dogs and cats in stressful moments." },
    details: { sr: ["Formulisan je kao dodatni proizvod za podršku, a ne medicinski tretman.", "Stvara umirujuću sredinu posebno u stresnim situacijama (grmljavina, pirotehnika, vožnja autom…).", "Nežnog mirisa sa ekstraktom kamilice i mirisom lavande.", "Pakovanje 100 ml."],
               en: ["Formulated as an extra support product, not a medical treatment.", "It helps create a calmer setting especially in stressful moments (thunder, fireworks, a car ride…).", "A mild scent, with chamomile extract and lavender.", "100 ml pack."] },
    img: "assets/images/proizvodi/calming-spray.webp",
    badges: ["noalc"] },
  { slug: "super-chew-stop", name: "Super Chew Stop", cat: "Prirodna zaštita",
    desc: { sr: "Sprej koji odvraća psa od griženja nameštaja.", en: "A spray that keeps your dog from chewing furniture and things around the house." },
    details: { sr: ["Štiti područje i odbija pse od mesta koja vole da grizu.", "Čuva stvari i nameštaj.", "Preparat je potpuno prirodan, bez kiselina i aroma koje mogu štetno da utiču na životinju.", "Ne ostavlja fleke.", "Pakovanje 500 ml."],
               en: ["It protects the area and keeps dogs away from spots they like to chew.", "It helps keep belongings and furniture safe.", "The product is completely natural, with no acids or scents that could harm an animal.", "It does not leave stains.", "500 ml pack."] },
    img: "assets/images/proizvodi/super-chew-stop.webp",
    badges: [] },
  { slug: "trening-kapi", name: "Trening kapi", nameEn: "Training Drops", cat: "Prirodna zaštita",
    desc: { sr: "Uče štene gde da obavlja nuždu.", en: "Teach a puppy to do its business in the spot you choose." },
    details: { sr: ["Formulisano za pse i mačke kako bi naučili da vrše nuždu na mestu na kojem želite.", "Pakovanje 30 ml."],
               en: ["Formulated for dogs and cats, to help them learn to toilet in the place you want.", "30 ml pack."] },
    img: "assets/images/proizvodi/trening-kapi.webp",
    badges: [] },

  /* --- Higijena doma --- */
  { slug: "floor-cleaner-combo", name: "Universal Floor Cleaner i Insect Stop Floor Cleaner", nameEn: "Universal Floor Cleaner and Insect Stop Floor Cleaner", cat: "Higijena doma",
    desc: {
      sr: "Sredstvo za pranje svih podova.",
      en: "A cleaner for all the floors your pets walk on."
    },
    details: {
      sr: ["<strong>Universal Floor Cleaner</strong>", "Univerzalno sredstvo za čišćenje podova.", "Antibakterijsko dejstvo, brzo sušenje i bez tragova nanošenja.", "Pakovanje 1000 ml.",
           "<strong>Insect Stop Floor Cleaner</strong>", "Sredstvo za čišćenje podova.", "Svojim intenzivnim mirisom stvara neprijatnu sredinu za boravak insekata.", "Antibakterijsko dejstvo, brzo sušenje i bez tragova nanošenja."],
      en: ["<strong>Universal Floor Cleaner</strong>", "A universal floor cleaner.", "Antibacterial action, dries quickly and leaves no traces.", "1000 ml pack.",
           "<strong>Insect Stop Floor Cleaner</strong>", "A floor cleaner.", "Its strong scent makes the area unpleasant for insects to stay in.", "Antibacterial action, dries quickly and leaves no traces."]
    },
    img: "assets/images/proizvodi/floor-cleaner.webp",
    badges: ["barrier"] },
  { slug: "super-urine-stain-and-odor-eliminator", name: "Super Urine Stain and Odor Eliminator", cat: "Higijena doma",
    desc: { sr: "Uklanja mrlje i miris urina.", en: "Removes stains and neutralises urine odour." },
    details: { sr: ["Uklanja mrlje i neutrališe miris mokraće.", "Preparat je potpuno bezbedan, bez kiselina i aroma koje mogu štetno da utiču na životinju.", "Ne ostavlja fleke.", "Pakovanje 500 ml."],
               en: ["It removes stains and neutralises the smell of urine.", "The product is completely safe, with no acids or scents that could harm an animal.", "It does not leave stains.", "500 ml pack."] },
    img: "assets/images/proizvodi/super-urine-stain.webp",
    badges: [] },

  /* --- Poslastice (prirodne dimljene) --- */
  { slug: "dimljena-svinjska-kost", name: "Dimljena svinjska kost", nameEn: "Smoked Pork Bone", cat: "Poslastice",
    desc: { sr: "Prirodna dimljena poslastica.", en: "A naturally smoked treat for longer chewing." },
    details: { sr: ["Dimljene prirodne poslastice od pažljivo biranih, sušenih sastojaka.", "Bez veštačkih aditiva, boja i konzervansa - samo čista, nutritivno bogata užina.", "Idealne su kao nagrada tokom treninga ili kao svakodnevna poslastica.", "Ukusne, lako svarljive i prilagođene potrebama Vašeg ljubimca.", "Pakovanje 1 kom."],
               en: ["Naturally smoked treats made from carefully chosen, dried ingredients.", "No artificial additives, colours or preservatives - just a clean, nutrient-rich snack.", "Ideal as a training reward or as an everyday treat.", "Tasty, easy to digest and suited to your pet's needs.", "Pack of 1."] },
    img: "assets/images/proizvodi/dimljena-svinjska-kost.webp",
    badges: ["smoked"] },
  { slug: "dimljene-pilece-nogice", name: "Dimljene pileće nogice", nameEn: "Smoked Chicken Feet", cat: "Poslastice",
    desc: { sr: "Hrskava dimljena poslastica.", en: "A crunchy smoked treat for dogs." },
    details: { sr: ["Dimljene prirodne poslastice od pažljivo biranih, sušenih sastojaka.", "Bez veštačkih aditiva, boja i konzervansa - samo čista, nutritivno bogata užina.", "Idealne su kao nagrada tokom treninga ili kao svakodnevna poslastica.", "Ukusne, lako svarljive i prilagođene potrebama Vašeg ljubimca.", "Pakovanje 50 kom."],
               en: ["Naturally smoked treats made from carefully chosen, dried ingredients.", "No artificial additives, colours or preservatives - just a clean, nutrient-rich snack.", "Ideal as a training reward or as an everyday treat.", "Tasty, easy to digest and suited to your pet's needs.", "Pack of 50."] },
    img: "assets/images/proizvodi/dimljene-pilece-nogice.webp",
    badges: ["smoked"] },
  { slug: "dimljene-svinjske-usi", name: "Dimljene svinjske uši", nameEn: "Smoked Pork Ears", cat: "Poslastice",
    desc: { sr: "Dimljena poslastica koju psi vole.", en: "A smoked treat dogs love." },
    details: { sr: ["Dimljene prirodne poslastice od pažljivo biranih, sušenih sastojaka.", "Bez veštačkih aditiva, boja i konzervansa - samo čista, nutritivno bogata užina.", "Idealne su kao nagrada tokom treninga ili kao svakodnevna poslastica.", "Ukusne, lako svarljive i prilagođene potrebama Vašeg ljubimca.", "Pakovanje 1 kom."],
               en: ["Naturally smoked treats made from carefully chosen, dried ingredients.", "No artificial additives, colours or preservatives - just a clean, nutrient-rich snack.", "Ideal as a training reward or as an everyday treat.", "Tasty, easy to digest and suited to your pet's needs.", "Pack of 1."] },
    img: "assets/images/proizvodi/dimljene-svinjske-usi.webp",
    badges: ["smoked"] },
  { slug: "dimljeni-svinjski-papci", name: "Dimljeni svinjski papci", nameEn: "Smoked Pork Trotters", cat: "Poslastice",
    desc: { sr: "Tvrda dimljena poslastica.", en: "A hard smoked treat for longer chewing." },
    details: { sr: ["Dimljene prirodne poslastice od pažljivo biranih, sušenih sastojaka.", "Bez veštačkih aditiva, boja i konzervansa - samo čista, nutritivno bogata užina.", "Idealne su kao nagrada tokom treninga ili kao svakodnevna poslastica.", "Ukusne, lako svarljive i prilagođene potrebama Vašeg ljubimca.", "Pakovanje 1 kom."],
               en: ["Naturally smoked treats made from carefully chosen, dried ingredients.", "No artificial additives, colours or preservatives - just a clean, nutrient-rich snack.", "Ideal as a training reward or as an everyday treat.", "Tasty, easy to digest and suited to your pet's needs.", "Pack of 1."] },
    img: "assets/images/proizvodi/dimljeni-svinjski-papci.webp",
    badges: ["smoked"] },

  /* --- Grooming za salone (profesionalna pakovanja 5L) --- */
  { slug: "grooming-basic", name: "Grooming Basic 5L", cat: "Grooming za salone",
    desc: { sr: "pH neutralan šampon.", en: "A pH-neutral shampoo for every coat." },
    details: { sr: ["Profesionalni šamponi visoke koncentracije namenjen salonima i zahtevnoj nezi kućnih ljubimaca.", "Pakovanje od 5L razblažuje se u odnosu 4:1, što omogućava ekonomičnu potrošnju bez kompromisa u kvalitetu.", "Efikasno uklanja nečistoće, neguje dlaku i ostavlja je čistom, sjajnom i prijatnog mirisa.", "Formulisan za optimalne rezultate i sigurnu, profesionalnu upotrebu.", "Pakovanje 5000 ml."],
               en: ["Professional, highly concentrated shampoos for salons and demanding coat care.", "The 5L pack is diluted 4:1, for economical use without compromising quality.", "It removes dirt effectively, cares for the coat and leaves it clean, shiny and pleasantly scented.", "Formulated for the best results and safe professional use.", "5000 ml pack."] },
    img: "assets/images/proizvodi/grooming-basic.webp?v=2",
    badges: ["ph", "pack5l"] },
  { slug: "grooming-sensitive", name: "Grooming Sensitive 5L", cat: "Grooming za salone",
    desc: { sr: "Blag šampon za osetljivu kožu.", en: "A gentle shampoo for sensitive skin." },
    details: { sr: ["Profesionalni šamponi visoke koncentracije namenjen salonima i zahtevnoj nezi kućnih ljubimaca.", "Pakovanje od 5L razblažuje se u odnosu 4:1, što omogućava ekonomičnu potrošnju bez kompromisa u kvalitetu.", "Efikasno uklanja nečistoće, neguje dlaku i ostavlja je čistom, sjajnom i prijatnog mirisa.", "Formulisan za optimalne rezultate i sigurnu, profesionalnu upotrebu.", "Pakovanje 5000 ml."],
               en: ["Professional, highly concentrated shampoos for salons and demanding coat care.", "The 5L pack is diluted 4:1, for economical use without compromising quality.", "It removes dirt effectively, cares for the coat and leaves it clean, shiny and pleasantly scented.", "Formulated for the best results and safe professional use.", "5000 ml pack."] },
    img: "assets/images/proizvodi/grooming-sensitive.webp?v=2",
    badges: ["ph", "pack5l"] },
  { slug: "grooming-white", name: "Grooming White 5L", cat: "Grooming za salone",
    desc: { sr: "Šampon za belu dlaku.", en: "A shampoo for white coats." },
    details: { sr: ["Profesionalni šamponi visoke koncentracije namenjen salonima i zahtevnoj nezi kućnih ljubimaca.", "Pakovanje od 5L razblažuje se u odnosu 4:1, što omogućava ekonomičnu potrošnju bez kompromisa u kvalitetu.", "Efikasno uklanja nečistoće, neguje dlaku i ostavlja je čistom, sjajnom i prijatnog mirisa.", "Formulisan za optimalne rezultate i sigurnu, profesionalnu upotrebu.", "Pakovanje 5000 ml."],
               en: ["Professional, highly concentrated shampoos for salons and demanding coat care.", "The 5L pack is diluted 4:1, for economical use without compromising quality.", "It removes dirt effectively, cares for the coat and leaves it clean, shiny and pleasantly scented.", "Formulated for the best results and safe professional use.", "5000 ml pack."] },
    img: "assets/images/proizvodi/grooming-white.webp?v=2",
    badges: ["ph", "pack5l"] },
  { slug: "grooming-fleas-ticks-away", name: "Grooming Fleas and Ticks Away 5L", cat: "Grooming za salone", protective: true,
    desc: { sr: "Šampon koji tera buve i krpelje.", en: "A shampoo that keeps fleas and ticks away." },
    details: { sr: ["Profesionalni šamponi visoke koncentracije namenjen salonima i zahtevnoj nezi kućnih ljubimaca.", "Pakovanje od 5L razblažuje se u odnosu 4:1, što omogućava ekonomičnu potrošnju bez kompromisa u kvalitetu.", "Efikasno uklanja nečistoće, neguje dlaku i ostavlja je čistom, sjajnom i prijatnog mirisa.", "Formulisan za optimalne rezultate i sigurnu, profesionalnu upotrebu.", "Pakovanje 5000 ml."],
               en: ["Professional, highly concentrated shampoos for salons and demanding coat care.", "The 5L pack is diluted 4:1, for economical use without compromising quality.", "It removes dirt effectively, cares for the coat and leaves it clean, shiny and pleasantly scented.", "Formulated for the best results and safe professional use.", "5000 ml pack."] },
    img: "assets/images/proizvodi/grooming-fleas-ticks-away.webp?v=2",
    badges: ["pack5l", "barrier"] }
];

function productName(p) {
  return (window.__lang === "en" && p.nameEn) ? p.nameEn : p.name;
}
function productDesc(p) {
  if (p.desc && typeof p.desc === "object") return p.desc[window.__lang] || p.desc.sr;
  return p.desc || "";
}
function productImg(p) { return (p.img || (IMG + p.slug + ".webp")) + "?v=6"; }
function productDetails(p) {
  if (p.details && typeof p.details === "object") return p.details[window.__lang] || p.details.sr || [];
  return [];
}
function getProductBySlug(slug) {
  for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].slug === slug) return PRODUCTS[i];
  return null;
}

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
  if (window.svRevealCards) window.svRevealCards(grid);
}

/* =========================================================
   SVI PROIZVODI — grid + filteri + bedževi + „Pitajte za proizvod”
   ========================================================= */
var currentFilter = "Sve";

function catCount(key) {
  if (key === "Sve") return PRODUCTS.length;
  return PRODUCTS.filter(function (p) { return p.cat === key; }).length;
}

function productCardFull(p) {
  var ask = (typeof window.t === "function") ? window.t("product_ask_btn") : "Pošaljite upit";
  var pack = (p.badges && p.badges.indexOf("pack5l") !== -1) ? "5L" : "";
  var note = p.protective
    ? '<p class="pcard__note">' + ((typeof window.t === "function") ? window.t("product_note") : "") + "</p>"
    : "";
  return '' +
    '<article class="pcard js-open-product" id="' + p.slug + '" data-cat="' + p.cat + '" data-slug="' + p.slug + '" tabindex="0" role="button">' +
      '<div class="pcard__media">' +
        '<img src="' + productImg(p) + '" alt="' + productName(p) + '" loading="lazy" decoding="async" width="800" height="1000" />' +
      '</div>' +
      '<div class="pcard__body">' +
        '<div class="pcard__meta">' +
          '<span class="pcard__cat">' + catLabel(p.cat) + '</span>' +
          (pack ? '<span class="pcard__pack">' + pack + '</span>' : '') +
        '</div>' +
        '<h3 class="pcard__name">' + productName(p) + '</h3>' +
        '<p class="pcard__desc">' + productDesc(p) + '</p>' +
        '<a class="pcard__ask sv-btn sv-btn--primary" href="index.html#kontakt">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M4 7l8 6 8-6"/></svg>' +
          '<span>' + ask + '</span>' +
        '</a>' +
      '</div>' +
    '</article>';
}

/* =========================================================
   MODAL SA DETALJIMA PROIZVODA
   ========================================================= */
function ensureProductModal() {
  if (document.getElementById("productModal")) return;
  var close = (typeof window.t === "function") ? window.t("product_close") : "Zatvori";
  var call = (typeof window.t === "function") ? window.t("call_btn") : "Pozovite";
  var html =
    '<div class="pmodal" id="productModal" hidden>' +
      '<div class="pmodal__backdrop" data-close="1"></div>' +
      '<div class="pmodal__dialog" role="dialog" aria-modal="true" aria-labelledby="pmodalTitle">' +
        '<button class="pmodal__close" type="button" data-close="1" aria-label="' + close + '">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
        "</button>" +
        '<div class="pmodal__grid">' +
          '<div class="pmodal__media"><img id="pmodalImg" alt="" width="800" height="1000" /></div>' +
          '<div class="pmodal__text">' +
            '<div class="pmodal__scroll">' +
              '<span class="pcard__cat" id="pmodalCat"></span>' +
              '<h2 class="pmodal__title" id="pmodalTitle"></h2>' +
              '<ul class="pmodal__list" id="pmodalList"></ul>' +
              '<p class="pcard__note" id="pmodalNote" hidden></p>' +
            "</div>" +
            '<div class="pmodal__btns">' +
              '<a class="pcard__ask pmodal__ask sv-btn sv-btn--primary" id="pmodalAsk" href="index.html#kontakt"></a>' +
              '<a class="pcard__ask pmodal__ask sv-btn sv-btn--secondary" href="tel:+381640362230">' +
                '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11 11 0 0 0 3.5.56 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11 11 0 0 0 .56 3.5 1 1 0 0 1-.24 1z"/></svg>' +
                '<span>' + call + '</span>' +
              '</a>' +
            '</div>' +
          "</div>" +
        "</div>" +
      "</div>" +
    "</div>";
  document.body.insertAdjacentHTML("beforeend", html);
  var modal = document.getElementById("productModal");
  modal.addEventListener("click", function (e) {
    if (e.target === modal || e.target.closest("[data-close]")) closeProductModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("is-open")) closeProductModal();
  });
  if (typeof window.enhanceSvBtns === "function") window.enhanceSvBtns();
}

function fillProductModal(p) {
  ensureProductModal();
  var ask = (typeof window.t === "function") ? window.t("product_ask_btn") : "Pošaljite upit";
  document.getElementById("pmodalImg").src = productImg(p);
  document.getElementById("pmodalImg").alt = productName(p);
  document.getElementById("pmodalCat").textContent = catLabel(p.cat);
  document.getElementById("pmodalTitle").textContent = productName(p);
  document.getElementById("pmodalList").innerHTML = productDetails(p).map(function (item) {
    return "<li>" + item + "</li>";
  }).join("");
  var note = document.getElementById("pmodalNote");
  if (note) { note.hidden = true;
    note.textContent = ""; }
  var askBtn = document.getElementById("pmodalAsk");
  askBtn.classList.remove("sv-btn--ready");
  askBtn.innerHTML =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M4 7l8 6 8-6"/></svg><span>' + ask + "</span>";
  if (typeof window.enhanceSvBtns === "function") window.enhanceSvBtns();
  document.getElementById("productModal").setAttribute("data-slug", p.slug);
}

function openProductModal(slug, ev) {
  var p = getProductBySlug(slug);
  if (!p) return;
  if (ev) ev.preventDefault();
  fillProductModal(p);
  var modal = document.getElementById("productModal");
  if (modal._closeTimer) {
    clearTimeout(modal._closeTimer);
    modal._closeTimer = null;
  }
  modal.hidden = false;
  document.body.classList.add("modal-open");
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      modal.classList.add("is-open");
    });
  });
  var closeBtn = modal.querySelector(".pmodal__close");
  if (closeBtn) closeBtn.focus();
  if (document.getElementById("allGrid")) {
    if (history.replaceState) history.replaceState(null, "", "#" + slug);
    else location.hash = slug;
  }
}

function closeProductModal() {
  var modal = document.getElementById("productModal");
  if (!modal || modal.hidden) return;
  modal.classList.remove("is-open");
  document.body.classList.remove("modal-open");
  var done = function () {
    modal.hidden = true;
    modal._closeTimer = null;
  };
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    done();
  } else {
    modal._closeTimer = setTimeout(done, 360);
  }
  if (document.getElementById("allGrid") && location.hash) {
    if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
  }
}

function renderAll(filter) {
  var grid = document.getElementById("allGrid");
  if (!grid) return;
  filter = filter || currentFilter;
  var list = (filter === "Sve") ? PRODUCTS : PRODUCTS.filter(function (p) { return p.cat === filter; });
  grid.innerHTML = list.map(productCardFull).join("");
  if (window.svRevealCards) {
    window.svRevealCards(grid);
    /* Kartice se pojavljuju polako, jedna za drugom u svakom redu */
    Array.prototype.forEach.call(grid.children, function (el, i) {
      el.style.setProperty("--reveal-delay", ((i % 4) * 0.22).toFixed(2) + "s");
    });
  }
  if (typeof window.enhanceSvBtns === "function") window.enhanceSvBtns();
  syncFirstRowHeight();
}

/* Prvi red kartica + naslov/podnaslov popunjavaju tačno 100vh - header,
   drugi red počinje tek ispod donje ivice ekrana (bez skrolovanja se ne vidi).
   Sve kartice, u svim redovima, dobijaju tu istu visinu (grid-auto-rows). */
function syncFirstRowHeight() {
  var grid = document.getElementById("allGrid");
  if (!grid) return;
  grid.style.gridAutoRows = "";
  if (window.matchMedia("(max-width: 767px)").matches) { syncMobileHeadSpace(grid); return; }
  var top = grid.getBoundingClientRect().top;
  var remaining = Math.round(window.innerHeight - top);
  grid.style.gridAutoRows = (remaining > 80 ? remaining : 80) + "px";
}

/* Telefon: prvi red kartica mora biti potpuno vidljiv na prvom ekranu, a
   drugi red počinje tek ispod donje ivice ekrana (bez virenja). Razmaci
   između elemenata uvodnog dela (oznaka, naslov, tekst ispod, "Kategorije",
   dugmad kategorija) se povećavaju — razmerno visini ekrana, ne fiksno —
   dok uvodni deo + prvi red kartica tačno ne popune ekran ispod zaglavlja.
   Veličina kartica, dugmadi i teksta se ne menja, samo razmaci među njima. */
function syncMobileHeadSpace(grid) {
  grid.style.paddingTop = "";
  var heroRow = document.querySelector(".pp-hero__row");
  var allproducts = document.querySelector(".allproducts");
  var catsLabel = document.querySelector(".pp-cats__label");
  var sidebar = document.querySelector(".pp-collections__sidebar");
  var targets = [
    { el: heroRow, prop: "gap" },
    { el: heroRow, prop: "marginBottom" },
    { el: allproducts, prop: "paddingTop" },
    { el: catsLabel, prop: "marginBottom" },
    { el: sidebar, prop: "marginBottom" }
  ];
  targets.forEach(function (t) { if (t.el) t.el.style[t.prop] = ""; });

  var header = document.querySelector(".site-header");
  if (!header) return;
  var headerH = header.getBoundingClientRect().height;
  var mobileScreen = window.innerHeight - headerH;
  var cards = grid.querySelectorAll(".pcard");
  if (!cards.length) return;

  /* Prvi red: grupiši kartice po stvarnoj izmerenoj poziciji (kartice
     nemaju forsiranu jednaku visinu), da se tačno zna gde se završava. */
  var firstRowTop = Math.round(cards[0].getBoundingClientRect().top);
  var firstRowBottom = 0;
  for (var i = 0; i < cards.length; i++) {
    var r = cards[i].getBoundingClientRect();
    if (Math.abs(Math.round(r.top) - firstRowTop) < 2 && r.bottom > firstRowBottom) {
      firstRowBottom = r.bottom;
    }
  }

  var headerBottom = header.getBoundingClientRect().bottom;
  var leftover = mobileScreen - (firstRowBottom - headerBottom);
  if (leftover > 0) {
    var extra = leftover / targets.length;
    targets.forEach(function (t) {
      if (!t.el) return;
      var base = parseFloat(getComputedStyle(t.el)[t.prop]) || 0;
      t.el.style[t.prop] = Math.round(base + extra) + "px";
    });
  }
}
window.addEventListener("resize", function () {
  if (document.getElementById("allGrid")) syncFirstRowHeight();
});

function renderFilters() {
  var wrap = document.getElementById("allFilters");
  if (!wrap) return;
  wrap.innerHTML = CATS.map(function (c) {
    var on = c.key === currentFilter;
    return '<button class="pp-cats__item' + (on ? " is-active" : "") + '" type="button" data-filter="' +
      c.key + '" aria-pressed="' + on + '">' +
        '<span class="pp-cats__name">' + catLabel(c.key) + '</span>' +
        '<span class="pp-cats__count">' + catCount(c.key) + '</span>' +
      '</button>';
  }).join("");
}

function setFilter(key) {
  currentFilter = key;
  document.querySelectorAll("#allFilters .pp-cats__item").forEach(function (chip) {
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
  var modal = document.getElementById("productModal");
  if (modal && !modal.hidden) {
    var open = modal.getAttribute("data-slug") || (location.hash ? location.hash.slice(1) : "");
    if (open && getProductBySlug(open)) fillProductModal(getProductBySlug(open));
  }
};

document.addEventListener("DOMContentLoaded", function () {
  renderTop5();
  renderFilters();
  ensureProductModal();

  document.addEventListener("click", function (e) {
    if (e.target.closest(".pcard__ask")) return;
    var open = e.target.closest(".js-open-product");
    if (!open) return;
    var slug = open.getAttribute("data-slug");
    if (slug) openProductModal(slug, e);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var card = e.target.closest(".js-open-product");
    if (!card || card.tagName === "A") return;
    e.preventDefault();
    var slug = card.getAttribute("data-slug");
    if (slug) openProductModal(slug, e);
  });

  // Ako je stranica otvorena sa ?kategorija=, unapred izaberi tu kategoriju
  var initialFilter = "Sve";
  try {
    var kategorija = new URLSearchParams(window.location.search).get("kategorija");
    if (kategorija) {
      var katMap = {
        nega: "Nega i lepota", zastita: "Prirodna zaštita",
        higijena: "Higijena doma", poslastice: "Poslastice",
        grooming5: "Grooming za salone"
      };
      initialFilter = katMap[kategorija.toLowerCase()] || "Sve";
    }
  } catch (e) {}
  if (document.getElementById("allGrid")) setFilter(initialFilter);
  else renderAll(initialFilter);

  var filters = document.getElementById("allFilters");
  if (filters) {
    filters.addEventListener("click", function (e) {
      var chip = e.target.closest(".pp-cats__item");
      if (chip) setFilter(chip.getAttribute("data-filter"));
    });
  }

  // ako je stranica otvorena sa #slug, otvori modal sa tim proizvodom
  if (document.getElementById("allGrid") && location.hash) {
    var slug = location.hash.slice(1);
    if (getProductBySlug(slug)) {
      setTimeout(function () { openProductModal(slug); }, 80);
    }
  }
});
