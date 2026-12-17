# Supervet Plus — početna strana

Statična početna strana (landing) za **Supervet Plus** (Šabac) — veterinarska ambulanta,
pet shop i grooming salon, sa prirodnom linijom proizvoda kao glavnim fokusom.

Bez build alata — čist HTML + CSS + vanilla JS.

## Pokretanje

Otvori `index.html` direktno u pregledaču, ili pokreni lokalni server (bolje, zbog putanja):

```bash
npx serve .
# ili
python -m http.server 8000
```

Pa otvori `http://localhost:8000` (odnosno `:3000` za `serve`).

## Struktura

```
index.html          # cela strana (header, hero, proizvodi, veterinar, grooming, o nama, kontakt, footer)
css/style.css       # dizajn tokeni (:root) + svi stilovi + responsive
js/products.js      # podaci o proizvodima + render + filtriranje po kategoriji
js/main.js          # mobilni meni, pretraga, reveal-on-scroll, aktivan link
assets/images/
  logo.png          # zvanični logo
  hero-proizvodi.jpg# hero slika linije proizvoda
```

## Dizajn

- **Boje** (CSS varijable u `css/style.css`, `:root`): zelena `--primary` + narandžasta
  `--brand-orange` iz logotipa, krem pozadina, bež/mint/sage akcenti (shadcn „Nature").
- **Fontovi:** Fraunces (serif naslovi) + Montserrat (telo/UI), sa Google Fonts.
  Težina naslova se menja preko `font-weight` na `.hero__title` / `.section__title`.

## Sadržaj — sve je stvarno (sa supervetplus.rs, Instagram @supervet.plus i listinga)

- **Proizvodi** (robna marka Supervet Plus) u `js/products.js`: Super Protector Spot On
  (2–10 / 10–20 / 20+ kg za pse, 1–7 kg za mačke), Super Anti-Tick sprej, šamponi
  (Basic, Sensitive, Puppy, White — 200 ml), Floor Cleaner, Insect Stop Floor Cleaner,
  Urine Stain & Odor Eliminator, Training Drops, Super Chew Stop.
- **Kontakt:** Oslobođenja 10, 15000 Šabac · tel +381 64 03 62 230 · office@supervetplus.rs
  · Pon–Pet 09–19h, Sub 09–15h · IG @supervet.plus · FB /supervetplus.

## Kako dopuniti

### Slike za Veterinar i Grooming kartice (hero) i sekcije
Sada su placeholderi (zeleni/narandžasti gradijenti sa ikonama, klase `.ph--vet`, `.ph--groom`,
`.ph--vet-wide`, `.ph--groom-wide`). Kada stignu prave slike:
1. Ubaci ih u `assets/images/`.
2. U `index.html` zameni odgovarajući `<div class="... ph ph--vet ...">` pravim `<img>`
   (po uzoru na hero sliku proizvoda), ili postavi sliku kao `background-image` te klase u CSS-u.

### Cene proizvoda
Trenutno piše „Cena na upit" (cene nisu izmišljane). U `js/products.js` svakom proizvodu
dodaj polje `price` (npr. `price: 890`) i cena će se automatski prikazati u RSD.

### Više proizvoda / kategorija
Dodaj objekte u niz `PRODUCTS` i, po potrebi, naziv kategorije u `CATEGORIES` + ikonu u
`CAT_META` (`js/products.js`).

## Dalje (van trenutnog obima)
Zasebne strane (pun katalog, veterinar, grooming, o nama, kontakt sa formom), stranica
pojedinačnog proizvoda, kasnije webshop.
