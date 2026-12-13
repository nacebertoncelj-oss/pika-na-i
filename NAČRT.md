# Pika na i · načrt spletne strani

Dokument ima štiri dele: **Sedanje stanje** opisuje stran, kot je zgrajena (preverjeno s kodo 13. 12. 2026), **Potrjene odločitve** so dogovori s stranko, ki še veljajo, **Odprto** so stvari, ki še čakajo.
Vse pod **Arhiv** je zgodovina dela in je lahko zastarelo; kadar se arhiv in koda razlikujeta, velja koda.

Viri: `Pika na i - brief za spletno stran.pdf` · `Reference photos/` (obstoječa Framer stran) · `data/lime-storitve.json`

---

## Sedanje stanje

### Strani in poti

| Pot | Vsebina |
|---|---|
| `/` | Domača stran, sekcije spodaj. |
| `/storitve` | Stran »Cenik«: en katalog vseh storitev s filtri (`app/storitve/page.tsx`, `components/sections/trgovina/KatalogSeznam.tsx`). |
| `/storitve/<skupina>` | Sedem statično zgrajenih podstrani s cenikom ene skupine (`app/storitve/[skupina]/page.tsx`). Nanje vodita le zemljevid strani (`app/sitemap.ts`) in preklopnik skupin na podstraneh samih; z menija, domače strani in kataloga nanje ne vodi nobena povezava. |
| `/o-nas` | Pikina zgodba s portretom, ekipa (Pika, Urška, Neja), galerija studia in zaključna pasica. |
| `/kako-do-nas` | Naslov, ocena hoje, gumba za navigacijo, pot od parkirišča do vhoda v treh korakih s fotografijami, glavna fotografija studia, parkiranje in naročanje. |
| `/pogosta-vprasanja` | Šest vprašanj v harmoniki in `FAQPage` schema. |

Poleg tega so v `app/` še `robots.ts`, `sitemap.ts`, slika za deljenje (`opengraph-image.jpg`) in ikone. Strani s pravnim obvestilom in politiko zasebnosti ni.

### Navigacija in noga

- Navigacija »Otok« (`components/layout/Navigacija.tsx`) je vidna od prihoda na stran. Na širokem zaslonu so trije plavajoči deli: logotip v svetli kapsuli levo, temna kapsula s povezavami `Domov · Storitve · O nas · Kako do nas · Vprašanja` na sredini in zlat gumb `Rezerviraj termin` desno.
- Aktivna povezava dobi svetlo ploščico, ki ob menjavi strani zdrsne na novo mesto (`layoutId`). Podčrtaja ni.
- Po 24 px drsenja kapsule dobijo gostejšo podlago; pri drsenju navzdol po 320 px se navigacija skrije, ob drsenju navzgor se takoj vrne (`components/layout/navigacija/skupno.tsx`).
- Na telefonu je namesto povezav gumb za meni, ki odpre celozaslonski meni s povezavami ter gumboma `Rezerviraj termin` in telefonsko številko. Mobilne spodnje akcijske vrstice ni.
- Noga (`components/layout/Noga.tsx`): logotip in Instagram, nato stolpci Studio (naslov), Kontakt (telefon, e-pošta, Instagram), Naročanje (»po dogovoru«) in Navigacija (strani, `Rezerviraj termin`, `Darilni bon` → `/#darilni-bon`). Poziv za Google oceno se pokaže šele, ko je v `studio.googleProfil` povezava; zdaj je `null`. Spodaj piše »Piškotkov ne uporabljamo.«

### Domača stran, po vrsti (`app/page.tsx`)

1. **Hero** — naslov *Popolnost ni naključje, je pika na i.*, podnaslov *Butični kozmetični studio v Kranju.*, gumba `Rezerviraj termin` (polni, na Lime) in `Kako do nas` (obrobljeni). Pod njima pas petih fotografij v obliki loka, ki se počasi samodejno pomika in se ustavi ob prehodu z miško; pikic ni. Na širših zaslonih je v spodnjem desnem kotu čip z naslovom studia, ki vodi na `/kako-do-nas`.
2. **Zakaj Pika na i** — trije stolpci s pokončno fotografijo, naslovom in tekstom: Osebni pristop · Toplo domače okolje · Storitve, ki navdušijo.
3. **Storitve** — sedem kartic skupin s fotografijo, »od X €«, povzetkom in številom storitev ter osma temna kartica, ki vodi na `/storitve`. Kartica skupine vodi na `/storitve?skupina=<slug>`, kjer se katalog odpre z že izbrano skupino.
4. **O nas** — Pikin portret, »Sem Pika.«, dva odstavka, ki omenita Urško in Nejo, podpis »Pika, ustanoviteljica« in gumb `Spoznaj ekipo` na `/o-nas`.
5. **Galerija** — ena velika in štiri male fotografije studia, brez naslova in teksta.
6. **Darilni bon** — tekst, gumba `Pokliči 040 236 363` in `Piši na Instagram`, »Prevzem v studiu« z naslovom in stavkom »po dogovoru«, fotografija `studio-56`.
7. **Mnenja** — tri mnenja v mirni vrstici (Eva, Urška, Pina) in stavek o Google oceni. Gumb za oceno se pokaže šele, ko je v `studio.googleOcena` povezava; zdaj je `null`.
8. **Kako do nas (izsek)** — naslov, gumba `Pot in parkiranje` in `Navigacija`, parkiranje, pot od parkirišča v treh korakih in naročanje po dogovoru.

Sledi noga, ki je skupna vsem stranem.

### Storitve in cene

- `npm run build` najprej zažene `npm run cenik` (`scripts/osvezi-cenik.mjs`), nato `next build`. Skripta prebere Limeovo stran za naročanje, razčleni podatke (`scripts/lime-cenik.mjs`, testi v `scripts/lime-cenik.test.mjs`) in nov cenik zapiše v `data/lime-storitve.json` le, če prestane preverjanja (vsaj 40 storitev, vse s ceno). Ob neuspehu ostane zadnji delujoč cenik. To ni uraden vmesnik Lime.
- Skripta prenese samo podatke, fotografij ne. Fotografije storitev so v `public/fotke/storitve/` (24 datotek, poimenovanih po Limeovem `id`) in se ne osvežujejo samodejno.
- Trenutni `data/lime-storitve.json` je zajet 3. 11. 2026 in ima 57 storitev v osmih Limeovih skupinah.
- `lib/storitve.ts` iz tega sestavi sedem skupin v vrstnem redu Obrvi · Permanentni make-up · Trepalnice · Manikura · Pedikura · Depilacija · Paketi. Limeovi imeni »Glow paketi✨« in »Permanentni makeup« preslika v »Paketi« in »Permanentni make-up« (`PRESLIKAVA_SKUPIN`). Skupina »Spa tretmaji« (Spa manikura in Spa pedikura) namenoma ni preslikana in na strani ne nastopa, ker sta obe storitvi že v svojih skupinah. Zato katalog kaže 55 storitev.
- Ob izpisu se iz imen in opisov odstranijo emoji, »salon« se v opisih v vseh sklonih zamenja s »studio«. Znotraj skupine so storitve razvrščene po ceni navzdol.
- Fotografija kartice skupine: Pedikura `studio/studio-42.jpg`, Paketi `skupine/paketi.jpg`, Depilacija nima fotografije in kaže `NadomestnaSlika` (pesek, lok in zlata pika). Ostale skupine vzamejo prvo storitev s fotografijo. Pri Pedikuri in Depilaciji vrstice storitev nimajo sličic; v kodi je zapisano, da je to Pikina želja.
- Katalog `/storitve`: iskanje brez strešic, filtri po skupinah (več hkrati), trajanju (do 30 min, 30–60 min, nad 1 uro) in najvišji ceni (drsnik), razvrščanje (Priporočeno, cena gor, cena dol, trajanje). Na širokem zaslonu so filtri v levem stolpcu, na telefonu so nad seznamom iskanje in čipi skupin. Vrstica ima sličico (lastno ali, zbledelo, sliko skupine), ime, trajanje, ceno, opis, ki se razpre na klik, in gumb `Rezerviraj`.
- Gumb `Rezerviraj` v katalogu vodi neposredno na posamezno storitev v Lime: `<lime>?service=<id>` (`lib/storitve.ts:170–175`, preverjeno v živo 27. 9. 2026, ni dokumentirano). Vsi drugi gumbi za rezervacijo vodijo na splošno naročanje (`studio.lime`).
- Podstrani `/storitve/<skupina>` uporabljajo `CenikSkupine`: ime, trajanje in cena so vedno vidni, opis se razpre na klik, kjer obstaja.

### Kontakt in lokacija (`lib/vsebina.ts`)

- Studio Pika na i, Smledniška cesta 69, 4000 Kranj · 040 236 363 · info.studiopikanai@gmail.com · @pikanaistudio.
- Koordinate studia 46.224361, 14.377883, parkirišča 46.225448, 14.375388; med njima je približno 230 m, kake tri minute hoje.
- Gumba za navigacijo vodita na `google.com/maps/dir/?api=1&destination=<lat>,<lon>`. Zemljevid ni vdelan.
- Na `/kako-do-nas` je prvi korak poti zračni posnetek z vrisanima parkiriščema in smerjo do studia (`public/fotke/pot/parkirisca-zrak.jpg`, `lib/vsebina.ts:266`), drugi pogled po ulici (`ulica-pogled.jpg`), tretji vhod z oznako VHOD (`ulica-vhod.jpg`).
- Studio dela po dogovoru; ur nikjer ni, povsod je `studio.poDogovoru`.
- V `app/layout.tsx` je JSON-LD tipa `BeautySalon` z imenom, naslovom, telefonom, e-pošto in Instagramom (brez delovnega časa).
- Ekipa: Pika (`portret/portret-22.jpg`), Urška (`portret/portret-20.jpg`), Neja (`neja/neja-20260819.jpg`).

### Kje kaj je

```
lib/vsebina.ts                 vsa besedila in podatki studia na enem mestu
lib/storitve.ts                branje cenika, skupine, katalog, čiščenje imen, »salon« → »studio«, povezava ?service=
data/lime-storitve.json        zajeti cenik (57 storitev); ne urejati ročno
scripts/osvezi-cenik.mjs       zajem iz Lime z varovalko
scripts/lime-cenik.mjs         razčlenjevanje Limeove strani (+ lime-cenik.test.mjs)
scripts/manjka.mjs             po `next build` prešteje vidne zaplate <Manjka>; pred objavo mora biti nič
scripts/check-if-changed.sh    preverjanje tipov, lint in testi
app/                           strani, globals.css (barve, tipografija), layout.tsx (pisavi, JSON-LD)
components/layout/             Navigacija · navigacija/skupno.tsx · Noga · Logotip · Ozadje
components/sections/           sekcije domače strani, CenikSkupine, FotografijaZOznako
components/sections/trgovina/  katalog na /storitve: KatalogSeznam, Gradniki, skupno.ts (filtri, razvrščanje)
components/skrivnost/          SkritiObok: skriti lok v ozadju
components/ui/                 Gumb · Sekcija · Razkrij · Harmonika · Manjka · GlavaStrani · Pasica · Zastor · NadomestnaSlika · SlikaUmirjena
public/fotke/                  studio/ proces/ portret/ neja/ pot/ skupine/ skrito/ storitve/ (bon/ in ekipa/ sta prazni)
public/logo/                   štiri SVG različice logotipa
public/.htaccess               preusmeritve in predpomnjenje za Apache/LiteSpeed gostovanje
```

### Vizualne odločitve, kot so zgrajene

- Pisavi **Cormorant Garamond** (naslovi) in **Poppins** (besedilo), nastavljeni v `app/layout.tsx`.
- Barve so žetoni v `app/globals.css`: krem, pesek, travertin, rjava, zlato in izpeljanke.
- Vodilnica naslovov je **1.12** (`--t-visina-naslov`, `app/globals.css:71`).
- **Ozadje** (`components/layout/Ozadje.tsx`): tanek vzorec lokov čez celo stran, pritrjen pod vsebino, s paralakso; ob drsenju zbledi. Svetle podlage sekcij so polprosojne, da vzorec preseva.
- **Skrivnost** (`components/skrivnost/SkritiObok.tsx`): prvi lok z desne na vrhu ozadja se ob dolgem pritisku odpre v fotografijo dedka in fanta med gradnjo oboka v studiu, s stavkom iz `lib/vsebina.ts` (`skrivnost`).
- **Zastor** (`components/ui/Zastor.tsx`): mehka kremna elipsa, ki pod sekcijami z veliko besedila (mnenja, kako do nas, vprašanja) potiši vzorec ozadja.
- **Pasica** (`components/ui/Pasica.tsx`): enoten zaključek podstrani s fotografijo v loku, naslovom, stavkom in gumbi (podstrani storitev, `/o-nas`, `/pogosta-vprasanja`).
- Fotografije v heroju so zgoraj zaokrožene v lok.
- Galerija: en velik kvadrat in štirje mali v mreži 4 × 2.
- Gibanje je zadržano in spoštuje `prefers-reduced-motion`.

### Gostovanje in grajenje

- Iz repozitorija ni jasno, kje stran dejansko teče. Opisana je na tri načine: `netlify.toml` (Netlify gradi z `npm run build`, Node 22), `next.config.ts` (`STATIC_EXPORT=1` zgradi čisto statično mapo za ročno nalaganje) in `public/.htaccess` (»Statični izvoz na Domencinem gostovanju (LiteSpeed/Apache)«). V repozitoriju je še mapa `netlify-drop/`.
- GitHub Actions (`.github/workflows/ci.yml`) ob vsakem pushu na `main` preveri tipe, lint, teste in zgradi stran z `npx next build`, brez osvežitve cenika.
- Urnika za samodejno dnevno grajenje v repozitoriju ni.

---

## Potrjene odločitve

### Splošno
- Brief je bolj aktualen od obstoječe Framer strani, kjer si nasprotujeta.
- Ekipa in O nas sta ista sekcija. Nosi Pikino prvoosebno zgodbo in tri strokovnjakinje.
- Ekipa: **Pika · Urška · Neja** (Mariša Kern z obstoječe strani ni več aktualna).
- FAQ: samo briefov nabor. Štiri vprašanja o storitvah z obstoječe Framer strani odpadejo.
- Google ocena je enakovreden cilj strani, ne dodatek. Poziv na dveh mestih: sekcija Mnenja + noga.
- Cene so javno na strani.
- Povsod **studio**, nikoli salon.
- Vse AI stock fotografije z obstoječe strani gredo ven.
- Darilni bon ni stalen gumb — dobi sekcijo na domači strani in vrstico v nogi.
- Kontaktni obrazec: dogovorjeno, da sta telefon in Instagram primarna.

#### Delovni čas: studio ga nima

Pika dela **izključno po dogovoru**. Na strani zato nikjer ne obljubljamo ur;
povsod, kjer je bil prej delovni čas, je zdaj `studio.poDogovoru` in poziv k rezervaciji.

### Hero
- Naslov ostane: *Popolnost ni naključje, je pika na i.*
- Dva gumba: `Rezerviraj termin` (polni) + `Kako do nas` (obrobljeni).
- Tri kartice mnenj gredo iz heroja v sekcijo Mnenja.
- Pas se počasi samodejno pomika, ustavi se ob prehodu z miško, brez pikic.

### Zakaj Pika na i
- Trije bloki vzporedno v stolpcih: pokončna fotografija zgoraj, pod njo naslov in tekst.
  Vse Pikine fotografije so pokončne 2:3, obstoječe ležeče vrstice bi jih grdo obrezale.
- Vsebina po briefu: **Osebni pristop** · **Toplo domače okolje** · **Storitve, ki navdušijo**.
- »Naravni izdelki« z obstoječe strani odpade (ni v briefu).
- Popraviti napako obstoječe strani, kjer imata dva bloka isti tekst.

### Storitve
- Sedem skupin: Obrvi · Permanentni make-up · Trepalnice · Manikura · Pedikura · Depilacija · Paketi.
  Lime jih ima osem, ker je Spa manikura podvojena v svoji skupini »Spa tretmaji«.

### O nas (na domači strani)
- V tekstu poimensko omeni Urško in Nejo, gumb »Spoznaj ekipo« vodi na `/o-nas`.
- Ne še ena mreža kartic — nad tem sta že trije stolpci (Zakaj) in sedem kartic (Storitve).

### Galerija studia
- Mozaik različnih velikosti čez celo širino, brez naslova in teksta.
  Tih predah, jasno drugačen od pasu fotografij v heroju.

### Odločitve, ki jim koda ne sledi več — preveriti z Nacetom

Te odločitve so bile potrjene, a koda zdaj dela drugače. Ne popravljaj ne kode ne odločitve, dokler Nace ne pove, kaj velja.

1. *Hero:* »Podnaslov (nov): *Butični kozmetični studio v Kranju — obrvi, nohti, trepalnice in pedikura.*
   Prvi zaslon zdaj nikjer ne pove kaj studio dela in kje je; hkrati nosi lokalne ključne besede.«
   Koda: podnaslov je le *Butični kozmetični studio v Kranju.* (`lib/vsebina.ts:32`).
2. *Hero:* »Pas petih fotografij: obrvi · pedikura · nohti · oblikovanje obrvi · kava v studiu.«
   Koda: niša z laki · oblikovanje obrvi · kotiček za pedikuro · kava · notranjost z lokom; nohtov ni (`lib/vsebina.ts:37–43`).
3. *Zakaj:* »Sem gre briefov slogan: *Pika na i – detajli, ki naredijo vaš videz popoln.*«
   Koda: naslov sekcije je *Detajli, ki naredijo vaš videz popoln.*, »Pika na i« je le v nadnaslovu »Zakaj Pika na i« (`lib/vsebina.ts:47–48`).
4. *Storitve:* »Vsaka skupina dobi svojo podstran s celotnim cenikom in opisi. `/storitve` pokaže kartice skupin s fotografijo in »od X €«.« in »Razlog za podstrani: vsaka lahko rangira na svojo ključno besedo (»microblading Kranj«).«
   Koda: `/storitve` je en katalog z iskanjem in filtri (`app/storitve/page.tsx`, `components/sections/trgovina/KatalogSeznam.tsx`). Podstrani `/storitve/<skupina>` še obstajajo, a nanje vodita le `app/sitemap.ts:12` in preklopnik na podstraneh; kartice na domači strani vodijo na `/storitve?skupina=<slug>` (`components/sections/StoritvePregled.tsx:28`).
5. *Storitve:* »Pika popravi imena v Lime, stran zrcali Lime ena proti ena. Tako sinhronizacija ne rabi prevajalne tabele, popravki pa koristijo tudi njeni strani za naročanje.«
   Koda: ima prevajalno tabelo `PRESLIKAVA_SKUPIN` (»Glow paketi✨« → »Paketi«, »Permanentni makeup« → »Permanentni make-up«) in izpusti skupino »Spa tretmaji« (`lib/storitve.ts:30–35`); komentar pravi, da je to začasno, dokler Pika ne uredi imen v Lime. Odstranjuje tudi emoji in zamenjuje »salon« s »studio« (`lib/storitve.ts:93–116`).
6. *Storitve:* »Cene se ob vsakem grajenju potegnejo iz Lime, enkrat dnevno se stran zgradi sama. Ob neuspelem zajemu obvelja zadnji delujoč. Opozorilo: to ni uraden vmesnik, ampak notranji podatkovni zapis Lime strani, zato lahko kadarkoli neha delovati.«
   Koda: zajem ob grajenju in varovalka delujeta (`package.json`, `scripts/osvezi-cenik.mjs`), urnika za dnevno grajenje pa v repozitoriju ni (`netlify.toml`, `.github/workflows/ci.yml`).
7. *Storitve:* »Na domači strani sedem kartic skupin s fotografijo in »od X €«.«
   Koda: kartica Depilacija nima fotografije, ampak `NadomestnaSlika` (`lib/storitve.ts:74–79`, `components/sections/StoritvePregled.tsx:44`); komentar pravi, da je to Pikina želja. Ob sedmih je še osma kartica »vse storitve«.
8. *O nas:* »Širok miren blok: Pikin portret ob njenih besedah, podpisano »Pika«.«
   Koda: podpis je »Pika, ustanoviteljica« (`lib/vsebina.ts:72`).
9. *Darilni bon:* »Gumba **Pokliči** in **Instagram**, ob njiju naslov in delovni čas. Ni spletnega nakupa.«
   Koda: ob gumbih sta naslov in stavek »po dogovoru«, ne delovni čas (`components/sections/DarilniBon.tsx:58–66`), skladno z odločitvijo »Delovni čas: studio ga nima«. Gumba se glasita »Pokliči 040 236 363« in »Piši na Instagram«.
10. *Navigacija:* »Navigacija: `Storitve · O nas · Kako do nas · Vprašanja` + `[Rezerviraj termin]`
    Stalna gumba (tudi mobilna spodnja vrstica): **Rezerviraj termin** · **Kako do nas**.«
    Koda: meni ima še `Domov`; stalen gumb v navigaciji je le `Rezerviraj termin`; mobilne spodnje vrstice ni (`components/layout/navigacija/skupno.tsx:11–17`, `components/layout/Navigacija.tsx`).
11. *Kako do nas:* »**Zemljevida ne vdelamo in ne slikamo.** Vdelan okvir naloži Googlove piškotke in s tem
    zahteva pasico, na mobilnem pa krade drsenje; statična slika pa ne zna ne približati
    ne preračunati poti. Povezava naredi oboje bolje.«
    Koda: zemljevid res ni vdelan, a stran kaže zračni posnetek z vrisanima parkiriščema in smerjo (`lib/vsebina.ts:265–270`, `app/kako-do-nas/page.tsx:55`).
12. *Splošno:* »Povsod **studio**, nikoli salon.« (odločitev ostaja zgoraj)
    Koda: v fotografijo `public/fotke/pot/ulica-pogled.jpg` je vrisan napis »Pikin salon« (`lib/vsebina.ts:272`).
13. *Fotografije:* »**Dokler ni potrjeno, Urška nima portreta.**«
    Koda: Urška ima portret `portret/portret-20.jpg` (`lib/vsebina.ts:105`); portreti 14–17 niso več v `public/fotke/portret/`.

---

## Odprto

### Od Pike
- Google profil podjetja: ali obstaja, in povezava za Google oceno. Dokler je ni, sta `studio.googleOcena` in `studio.googleProfil` `null` in poziva sta brez povezave (`lib/vsebina.ts:21–22`). Ozadje je v arhivu pod »Videti je, da ni Google profila podjetja«.
- Kontaktni podatki, povezava za Google oceno
  (kontaktni podatki so na strani; manjka povezava za Google oceno)
- Logotip v vektorju, barve, pisave
  (logotip je urejen v `public/logo/`; barve in pisave znamke niso potrjene, stran uporablja najbližji prosti pisavi)
- Japonski cosmo lifting obraza je v briefu, v Lime ga ni — ali storitev še obstaja
- Druga znamka **@negastopal**: ali sodi na stran.
- Kdo je Urška na fotografijah iz novembra 2025 (`portret-14…17` ali `portret-18…21`). Koda že uporablja `portret-20`; glej točko 13 zgoraj.
- Mnenja Eve, Urške in Pine so prevzeta s Framer strani: ali so prava in ali je dovoljenje za objavo z imenom (komentar v `lib/vsebina.ts:139–140`).

#### Osnutki, ki jih mora Pika še potrditi

- **Urškin predstavitveni tekst** — sestavljen iz briefa in opisov na Lime bookingu.
- **FAQ »Kako lahko rezerviram termin?«** — ali sta telefon in Instagram res enakovredni poti.
- **FAQ »Kje lahko kupim darilne bone?«** — izpeljano iz sekcije Darilni bon.

### Popravki v Lime bookingu (poslati Piki)
Še odprti po zajemu 3. 11. 2026:
- Spa manikura je podvojena v skupinah Manikura in Spa tretmaji
- »Zahtevna pedikura« se v opisu imenuje »Medicinska pedikura«
- »dačic« namesto »dlačic« (laminacija obrvi, dvakrat)
- »Depilcija hrbet«

### Zame
- Pravno obvestilo, politika zasebnosti.
- Kam gre stran (Netlify?) in dnevno samodejno grajenje za osvežitev cen.
  (Iz repozitorija gostovanje ni jasno: `netlify.toml`, statični izvoz v `next.config.ts` in `public/.htaccess` za Domenino Apache/LiteSpeed gostovanje. Urnika za dnevno grajenje ni.)
- Statistika: Plausible ali Umami, če sploh.
- Kontaktni obrazec (dogovorjeno, da sta telefon in Instagram primarna) — še ni postavljen.
- Pred objavo zagnati `node scripts/manjka.mjs` po `next build`; izid mora biti nič.
- **Odprto:** če je izvorni posnetek iz Google Street View, ga pred objavo zamenjaj
  s Pikino telefonsko fotografijo — Googlovi pogoji take uporabe ne dovoljujejo.
  (Velja za `public/fotke/pot/ulica-vhod.jpg`.)

---

## Arhiv

To je zgodovina dela. Lahko je zastarela; kadar se razlikuje od kode ali od zgornjih delov, velja koda oziroma zgornji del.

Prvotni uvod dokumenta: Delovni dokument. Vsaka odločitev se zapiše, ko jo potrdiva.

### Struktura: 5 strani + podstrani storitev

```
/                      Domov
/storitve              Pregled skupin storitev
  /storitve/<skupina>  Cenik posamezne skupine
/o-nas                 Pika + strokovnjakinje (Ekipa in O nas sta ena sekcija)
/kako-do-nas           Naslov, parkiranje, pot, delovni čas
/pogosta-vprasanja     Samo briefov nabor vprašanj
```

#### Domača stran, po vrsti

1. Hero
2. Zakaj Pika na i
3. Pregled storitev
4. O nas (izsek)
5. Galerija studia
6. Darilni bon
7. Mnenja + poziv na Google oceno
8. Kako do nas (izsek)
9. Kontakt + noga

### Najdbe

#### Obstoječa stran je prazna lupina
`pikanaistudio.com` teče na WordPressu, po zemljevidu strani ima natanko dve strani:
domačo z gumbom *Naroči se* in **prazno stran Cenik**. Vsebine ni.
Ni česa migrirati ali preusmerjati; domena obstaja, a Googlu ni dala ničesar.
Pikine pripombe v briefu (»popravi, ker piše salon«, »nov segment, ki manjka na spletni«)
se torej najbrž nanašajo na Lime booking, ne na to stran.

#### Videti je, da ni Google profila podjetja — PREVERITI PRI PIKI
V treh iskanjih (Zemljevidi dvakrat, Iskanje enkrat) studia nisem našel.
Googlov lastni povzetek pravi, da uradnih ocen skorajda ni in da studio deluje
prek Instagrama in neposrednih naročil.

Posledici:
- Poziv »pustite oceno na Googlu« nima kam kazati.
- Studio je neviden v zemljevidnih iskanjih (»pedikura Kranj«), kar je za lepotni
  studio praviloma močnejši vir strank kot spletna stran sama.

**Odprtje profila je brezplačno in je najbrž največja posamezna poteza za povpraševanje.**
Sekcija Mnenja se zgradi tako, da se ocena, zvezdice in gumb vklopijo, ko profil zaživi.

#### Kontaktni podatki (potrjeni iz Instagrama in obstoječe strani)
- Telefon **040 236 363**
- E-pošta **info.studiopikanai@gmail.com**
- Instagram **@pikanaistudio** (1.739 sledilcev, 98 objav)
- Druga znamka **@negastopal** — nega stopal, verjetno Urškin del. Preveriti, ali sodi na stran.
- Facebook stran obstaja
- Naslov z obstoječe Framer strani: Smledniška cesta 69, 4000 Kranj — potrditi

#### Ime je zasedeno
Obstajajo druga podjetja »Pika na i« (spletna trgovina pikanai.si, glasbena skupina).
Zato mora vsebina ciljati na **Kranj + konkretno storitev**, ne na golo ime znamke.

#### Lime ima podporo za darilne bone, a je izklopljena
V podatkih Lime je `allowRedeemingGiftCard: false`. Če Pika vklopi, bi bon lahko
prodajala po spletu. Bon se pogosto kupuje zvečer pred rojstnim dnevom, ko osebni
prevzem ne pride v poštev.

### Odprto (opravljene ali presežene točke iz prvotnega seznama)

#### Zame
- Statična slika zemljevida za `/kako-do-nas`.

#### Od Pike
- Naslov, parkirišče, opis poti od parkirišča do vhoda, delovni čas — brez tega ni `/kako-do-nas`
- Portreti Pike, Urške in Neje + daljši opis za Urško
- Trije manjkajoči odgovori v FAQ: kje kupim bon · kako rezerviram · kako do vas
- Fotografija za blok »Osebni pristop« (topel kader interakcije s stranko) — edina od treh, ki je nima
- Fotografije za depilacijo in sanacije pedikure (edini skupini brez fotografij v Lime)

#### Popravki v Lime bookingu (v zajemu 3. 11. 2026 jih ni več)
- »Klasično vihanje trepalnic« ima opis korejskega vihanja
- Podaljševanje nohtov: v opisu piše **»v našem salonu«**
- Okrajšave »Odstran. laka«
- Dvojni presledki v imenih

#### Tehnično
- Direktni link na posamezno storitev v Lime ni možen — enostranska aplikacija brez naslova za storitev.
  Vsi gumbi *Rezerviraj* vodijo na splošno naročanje.
- Zemljevid kot statična slika + gumb na Google Zemljevide, brez vdelanega okvira.
  Brez Googlovih piškotkov pasica o piškotkih ni potrebna.
- `LocalBusiness` schema z naslovom in delovnim časom.

### Zgrajeno

Stran stoji in teče. `npm run dev` → http://localhost:3000

#### Stack

Next.js 16 (App Router) · TypeScript · Tailwind v4 · Motion · sharp
Pisavi: **Cormorant Garamond** (naslovi) + **Poppins** (besedilo) — najbližji prosti
ustreznici tistemu, kar je bilo na Framer strani. Zamenjata se na enem mestu v `app/layout.tsx`.

#### Strani

| Pot | Vsebina |
|---|---|
| `/` | Hero · Zakaj · Storitve · O nas · Galerija · Darilni bon · Mnenja · Kako do nas |
| `/storitve` | Sedem kartic skupin |
| `/storitve/<skupina>` | Cenik skupine, sedem statično generiranih podstrani |
| `/o-nas` | Pikina zgodba · ekipa · galerija |
| `/kako-do-nas` | Naslov · parkiranje · pot · delovni čas |
| `/pogosta-vprasanja` | Harmonika + `FAQPage` schema |

#### Kje kaj je

```
lib/vsebina.ts          vsa besedila in podatki studia na enem mestu
lib/storitve.ts         branje cenika, skupine, čiščenje imen in »salon« → »studio«
data/lime-storitve.json zajeti cenik (56 storitev)
scripts/osvezi-cenik.mjs   zajem iz Lime z varovalko
scripts/manjka.mjs      prešteje vidne zaplate manjkajoče vsebine
components/ui/          Gumb · Sekcija · Razkrij · Harmonika · Manjka · GlavaStrani
components/layout/      Navigacija · Noga · Logotip
components/sections/    sekcije domače strani + CenikSkupine
public/fotke/storitve/  29 pravih fotografij, prenesenih iz Lime
```

#### Vizualne odločitve pri gradnji

- **Plavajoča navigacija** v kapsuli; ob drsenju dobi steklen učinek, navzdol se skrije,
  navzgor takoj vrne. Aktivna povezava ima podčrtaj, ki se med postavkami preseli.
- **Mobilna akcijska vrstica** se pokaže po ~620 px drsenja, ne prej — v heroju sta gumba že tam.
- **Vodilnica naslovov 1.14 namesto 1.06.** Slovenske strešice so se pri tesnejši
  vodilnici zaletavale v vrstico nad sabo.
- **Cenik**: ime, trajanje in cena so vedno vidni, opis se razpre na klik. Pri depilaciji
  opisov ni, zato tam vrstice nimajo gumba za odpiranje in se ne pretvarjajo, da ga imajo.
- **Galerija**: en velik kvadrat in štirje mali, ki se natanko zložijo v mrežo 4 × 2.
  Namenoma brez kadrov medicinske pedikure — sekcija je ambientalna.
- **Gibanje** je povsod zadržano in spoštuje `prefers-reduced-motion`.

#### Preverjeno

- `npm run build` gre skozi, TypeScript brez napak, 14 statičnih strani.
- Zajem cenika iz Lime ob buildu **deluje v živo** — 56 storitev.
- Mobilni pogled 375 px in namizni 1440 px.

#### Kaj še ni

- **30 zaplat manjkajoče vsebine** — `npm run manjka` jih izpiše po straneh.
  Opozorilo: trije manjkajoči odgovori v FAQ se ne preštejejo, ker so v zaprti harmoniki.
- Fotografij Pikinega prostora, ekipe, bona in poti še ni — galerija zaenkrat uporablja
  fotografije storitev iz Lime.
- Statična slika zemljevida.
- Pravno obvestilo in politika zasebnosti.

### Fotografije — od kod in kje so

#### Dva vira

**1 · Brandingovo fotografiranje** (`pikanaibrandingfotografiranje-...zip`, 73 fotografij)
Profesionalno, november 2025, Nejini portreti avgust 2026. Razpakirano v `fotografije/original/`
(izven gita), pomanjšano v `public/fotke/`:

| Mapa | Št. | Kaj je | Kje na strani |
|---|---|---|---|
| `studio/` | 31 | Notranjost: loki, niše, stena z laki, kamniti umivalniki, zlate armature, darilni bon, cenik | Hero, galerija, sekcija bona |
| `proces/` | 13 | Delo s strankami: obrvi, pedikura, manikura, kava | Hero, sekcija Zakaj |
| `portret/` | 16 | Portreti Pike in dveh sodelavk | O nas, ekipa |
| `skupina/` | 10 | Skupinski portreti | Zaenkrat neuporabljeno |
| `neja/` | 3 | Nejini portreti | Ekipa |

**2 · Lime booking** (`storitve/`, 29 fotografij)
Pika ima pri vsaki storitvi naloženo svojo fotografijo. To so **fotografije rezultatov**
v bližnjem planu — nohti, obrvi, ustnice. Ostanejo v ceniku, kamor sodijo;
z domače strani so umaknjene, ker tam bolje deluje prostor.

#### Kdo je kdo — POTREBNA POTRDITEV

Fotografiranje novembra 2025 zajema Piko in **dve sodelavki**: temnolaso in svetlolaso.
Neja je prišla kasneje in ima svoje portrete iz avgusta 2026.

- **Pika** = `portret/portret-22…29` (svetel blazer, pred polico z laki) — ujema se s
  prejšnjo Framer stranjo, kjer je pod isto fotografijo pisalo Pika Bertoncelj. Zanesljivo.
- **Neja** = `neja/` — ločena mapa, zanesljivo.
- **Urška** = ena od preostalih dveh, `portret-14…17` (temnolasa) ali `portret-18…21` (svetlolasa).
  Druga je najbrž Mariša Kern, ki je bila na Framer strani in je ni več v ekipi.

### Spremembe po prvem pregledu

- **Logotip** iz `Pika_na_i_official_logo.ai` razrezan v štiri SVG različice v `public/logo/`.
  Vstavljen kot CSS maska, zato prevzame barvo besedila in deluje na svetli in temni podlagi.
- **Navigacija** je vidna od začetka, ne šele ob drsenju.
- **Hero**: pet velikih fotografij namesto sedmih majhnih. Zgoraj so zaokrožene v lok,
  ker je studio poln lokov in niš — bolj njegovo kot navaden zaobljen pravokotnik.
- **Manj vsebine na domači strani**: krajši teksti pri Zakaj, O nas in bonu;
  mnenja iz treh kartic in velikega temnega bloka v mirno vrstico.
- **Samodejno drsenje ob prehodu med stranmi** popravljeno z `data-scroll-behavior="smooth"`
  na `<html>` — Next na to sam opozarja v dnevniku.

#### Fotografija za depilacijo

Nobena od 22 storitev depilacije nima fotografije v Lime. Namesto tega kartica skupine
uporablja `studio-50` — tretmajski prostor z ležiščem. Pristno in v pravem kontekstu,
brez potrebe po fotografiranju občutljivih storitev.

#### Kartica za depilacijo

Nobena od 22 storitev depilacije nima fotografije v Lime. Preizkusili smo tri poti:

1. **Tihožitje iz ChatGPT** (brisače na travertinu) — zavrnjeno. Lepo, a ne pove, za katero
   skupino gre; poleg tega je slabša različica prave fotografije, ki jo že imamo.
2. **`studio-68`, prave zložene brisače** — enaka težava, le da je pristno.
3. **`studio-50`, tretmajski prostor** — izbrano. Edini kader, ki pove, da storitev sploh
   poteka v svojem prostoru.

Ker je kader pokončen in temnejši od ostalih šestih kartic, ima svojo izvedenko
`studio-50-kartica.jpg` z rahlo dvignjeno svetlostjo, prikazan pa je z zamikom
`object-position: 50% 68%`, da se vidita ležišče in delovna lučka.

Zato ima `Skupina` polji `slika` in `slikaPolozaj` — kadar sredina kadra ni tisto,
kar hočemo pokazati.

#### Nauk za prompte

Prvi trije prompti so bili napisani za pravi ton in varnost, ne za razpoznavnost.
Kartica skupine mora najprej povedati, kaj je notri. Če bo kdaj potrebna
generirana slika, mora vsebovati **predmet, ki skupino izda** — ne le vzdušja.

#### Lokacija in pot

Pina od stranke:
- **Studio** 46.224361, 14.377883 — s tem je Smledniška cesta 69 potrjena
- **Parkirišče** 46.225448, 14.375388

Med njima je približno **230 m proti jugovzhodu**, kake tri minute hoje.
Podatek je na strani, ker je uporaben sam po sebi.

Gumba `Navigacija do studia` in `Navigacija do parkirišča` vodita na
`google.com/maps/dir/?api=1&destination=<lat>,<lon>`, kar na telefonu odpre
aplikacijo za zemljevide.

##### Fotografija z ulice

`public/fotke/pot/ulica-vhod.jpg` — pogled z ulice z oznako **VHOD** nad vrati v živi meji.
Oznaka je vrisana v sliko. Kader je obrezan tako, da odpade večina ceste v ospredju.

Komponenta `FotografijaZOznako` zna oznako narisati tudi sama (`oznaka` z odstotkoma
`x` in `y`) — za primer, ko fotografijo zamenja neobdelan posnetek.
