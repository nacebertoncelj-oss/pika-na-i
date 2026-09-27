# Pika na i · načrt spletne strani

Delovni dokument. Vsaka odločitev se zapiše, ko jo potrdiva.
Viri: `Pika na i - brief za spletno stran.pdf` · `Reference photos/` (obstoječa Framer stran) · `data/lime-storitve.json`

---

## Struktura: 5 strani + podstrani storitev

```
/                      Domov
/storitve              Pregled skupin storitev
  /storitve/<skupina>  Cenik posamezne skupine
/o-nas                 Pika + strokovnjakinje (Ekipa in O nas sta ena sekcija)
/kako-do-nas           Naslov, parkiranje, pot, delovni čas
/pogosta-vprasanja     Samo briefov nabor vprašanj
```

Navigacija: `Storitve · O nas · Kako do nas · Vprašanja` + `[Rezerviraj termin]`
Stalna gumba (tudi mobilna spodnja vrstica): **Rezerviraj termin** · **Kako do nas**.
Darilni bon ni stalen gumb — dobi sekcijo na domači strani in vrstico v nogi.

### Domača stran, po vrsti

1. Hero
2. Zakaj Pika na i
3. Pregled storitev
4. O nas (izsek)
5. Galerija studia
6. Darilni bon
7. Mnenja + poziv na Google oceno
8. Kako do nas (izsek)
9. Kontakt + noga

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

### Hero
- Naslov ostane: *Popolnost ni naključje, je pika na i.*
- Podnaslov (nov): *Butični kozmetični studio v Kranju — obrvi, nohti, trepalnice in pedikura.*
  Prvi zaslon zdaj nikjer ne pove kaj studio dela in kje je; hkrati nosi lokalne ključne besede.
- Dva gumba: `Rezerviraj termin` (polni) + `Kako do nas` (obrobljeni).
- Tri kartice mnenj gredo iz heroja v sekcijo Mnenja.
- Pas petih fotografij: obrvi · pedikura · nohti · oblikovanje obrvi · kava v studiu.
- Pas se počasi samodejno pomika, ustavi se ob prehodu z miško, brez pikic.

### Zakaj Pika na i
- Trije bloki vzporedno v stolpcih: pokončna fotografija zgoraj, pod njo naslov in tekst.
  Vse Pikine fotografije so pokončne 2:3, obstoječe ležeče vrstice bi jih grdo obrezale.
- Vsebina po briefu: **Osebni pristop** · **Toplo domače okolje** · **Storitve, ki navdušijo**.
- »Naravni izdelki« z obstoječe strani odpade (ni v briefu).
- Popraviti napako obstoječe strani, kjer imata dva bloka isti tekst.
- Sem gre briefov slogan: *Pika na i – detajli, ki naredijo vaš videz popoln.*

### Storitve
- Vsaka skupina dobi svojo podstran s celotnim cenikom in opisi.
  `/storitve` pokaže kartice skupin s fotografijo in »od X €«.
- Razlog za podstrani: vsaka lahko rangira na svojo ključno besedo (»microblading Kranj«).
- Sedem skupin: Obrvi · Permanentni make-up · Trepalnice · Manikura · Pedikura · Depilacija · Paketi.
  Lime jih ima osem, ker je Spa manikura podvojena v svoji skupini »Spa tretmaji«.
- Pika popravi imena v Lime, stran zrcali Lime ena proti ena. Tako sinhronizacija ne rabi
  prevajalne tabele, popravki pa koristijo tudi njeni strani za naročanje.
- Cene se ob vsakem grajenju potegnejo iz Lime, enkrat dnevno se stran zgradi sama.
  Ob neuspelem zajemu obvelja zadnji delujoč. Opozorilo: to ni uraden vmesnik, ampak
  notranji podatkovni zapis Lime strani, zato lahko kadarkoli neha delovati.
- Na domači strani sedem kartic skupin s fotografijo in »od X €«.

### O nas (na domači strani)
- Širok miren blok: Pikin portret ob njenih besedah, podpisano »Pika«.
  V tekstu poimensko omeni Urško in Nejo, gumb »Spoznaj ekipo« vodi na `/o-nas`.
- Ne še ena mreža kartic — nad tem sta že trije stolpci (Zakaj) in sedem kartic (Storitve).

### Galerija studia
- Mozaik različnih velikosti čez celo širino, brez naslova in teksta.
  Tih predah, jasno drugačen od pasu fotografij v heroju.

### Darilni bon
- Gumba **Pokliči** in **Instagram**, ob njiju naslov in delovni čas. Ni spletnega nakupa.

---

## Najdbe

### Obstoječa stran je prazna lupina
`pikanaistudio.com` teče na WordPressu, po zemljevidu strani ima natanko dve strani:
domačo z gumbom *Naroči se* in **prazno stran Cenik**. Vsebine ni.
Ni česa migrirati ali preusmerjati; domena obstaja, a Googlu ni dala ničesar.
Pikine pripombe v briefu (»popravi, ker piše salon«, »nov segment, ki manjka na spletni«)
se torej najbrž nanašajo na Lime booking, ne na to stran.

### Videti je, da ni Google profila podjetja — PREVERITI PRI PIKI
V treh iskanjih (Zemljevidi dvakrat, Iskanje enkrat) studia nisem našel.
Googlov lastni povzetek pravi, da uradnih ocen skorajda ni in da studio deluje
prek Instagrama in neposrednih naročil.

Posledici:
- Poziv »pustite oceno na Googlu« nima kam kazati.
- Studio je neviden v zemljevidnih iskanjih (»pedikura Kranj«), kar je za lepotni
  studio praviloma močnejši vir strank kot spletna stran sama.

**Odprtje profila je brezplačno in je najbrž največja posamezna poteza za povpraševanje.**
Sekcija Mnenja se zgradi tako, da se ocena, zvezdice in gumb vklopijo, ko profil zaživi.

### Kontaktni podatki (potrjeni iz Instagrama in obstoječe strani)
- Telefon **040 236 363**
- E-pošta **info.studiopikanai@gmail.com**
- Instagram **@pikanaistudio** (1.739 sledilcev, 98 objav)
- Druga znamka **@negastopal** — nega stopal, verjetno Urškin del. Preveriti, ali sodi na stran.
- Facebook stran obstaja
- Naslov z obstoječe Framer strani: Smledniška cesta 69, 4000 Kranj — potrditi

### Ime je zasedeno
Obstajajo druga podjetja »Pika na i« (spletna trgovina pikanai.si, glasbena skupina).
Zato mora vsebina ciljati na **Kranj + konkretno storitev**, ne na golo ime znamke.

### Lime ima podporo za darilne bone, a je izklopljena
V podatkih Lime je `allowRedeemingGiftCard: false`. Če Pika vklopi, bi bon lahko
prodajala po spletu. Bon se pogosto kupuje zvečer pred rojstnim dnevom, ko osebni
prevzem ne pride v poštev.

---

## Odprto

### Zame
- Statična slika zemljevida za `/kako-do-nas`.
- Pravno obvestilo, politika zasebnosti.
- Kam gre stran (Netlify?) in dnevno samodejno grajenje za osvežitev cen.

### Od Pike
- Naslov, parkirišče, opis poti od parkirišča do vhoda, delovni čas — brez tega ni `/kako-do-nas`
- Portreti Pike, Urške in Neje + daljši opis za Urško
- Trije manjkajoči odgovori v FAQ: kje kupim bon · kako rezerviram · kako do vas
- Logotip v vektorju, barve, pisave
- Kontaktni podatki, povezava za Google oceno
- Fotografija za blok »Osebni pristop« (topel kader interakcije s stranko) — edina od treh, ki je nima
- Fotografije za depilacijo in sanacije pedikure (edini skupini brez fotografij v Lime)
- Japonski cosmo lifting obraza je v briefu, v Lime ga ni — ali storitev še obstaja

### Popravki v Lime bookingu (poslati Piki)
- »Klasično vihanje trepalnic« ima opis korejskega vihanja
- Spa manikura je podvojena v skupinah Manikura in Spa tretmaji
- Podaljševanje nohtov: v opisu piše **»v našem salonu«**
- »Zahtevna pedikura« se v opisu imenuje »Medicinska pedikura«
- »dačic« namesto »dlačic« (laminacija obrvi, dvakrat)
- »Depilcija hrbet«
- Okrajšave »Odstran. laka«
- Dvojni presledki v imenih

### Tehnično
- Direktni link na posamezno storitev v Lime ni možen — enostranska aplikacija brez naslova za storitev.
  Vsi gumbi *Rezerviraj* vodijo na splošno naročanje.
- Zemljevid kot statična slika + gumb na Google Zemljevide, brez vdelanega okvira.
  Brez Googlovih piškotkov pasica o piškotkih ni potrebna.
- Statistika: Plausible ali Umami, če sploh.
- `LocalBusiness` schema z naslovom in delovnim časom.

---

# Zgrajeno

Stran stoji in teče. `npm run dev` → http://localhost:3000

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind v4 · Motion · sharp
Pisavi: **Cormorant Garamond** (naslovi) + **Poppins** (besedilo) — najbližji prosti
ustreznici tistemu, kar je bilo na Framer strani. Zamenjata se na enem mestu v `app/layout.tsx`.

## Strani

| Pot | Vsebina |
|---|---|
| `/` | Hero · Zakaj · Storitve · O nas · Galerija · Darilni bon · Mnenja · Kako do nas |
| `/storitve` | Sedem kartic skupin |
| `/storitve/<skupina>` | Cenik skupine, sedem statično generiranih podstrani |
| `/o-nas` | Pikina zgodba · ekipa · galerija |
| `/kako-do-nas` | Naslov · parkiranje · pot · delovni čas |
| `/pogosta-vprasanja` | Harmonika + `FAQPage` schema |

## Kje kaj je

```
lib/vsebina.ts          vsa besedila in podatki studia na enem mestu
lib/storitve.ts         branje cenika, skupine, čiščenje imen in »salon« → »studio«
data/lime-storitve.json zajeti cenik (56 storitev)
scripts/osvezi-cenik.mjs   zajem iz Lime z varovalko
scripts/manjka.mjs      prešteje vidne zaplate manjkajoče vsebine
components/ui/          Gumb · Sekcija · Razkrij · Harmonika · Manjka · GlavaStrani
components/layout/      Navigacija · Noga · AkcijskaVrstica · Logotip
components/sections/    sekcije domače strani + CenikSkupine
public/fotke/storitve/  29 pravih fotografij, prenesenih iz Lime
```

## Vizualne odločitve pri gradnji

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

## Preverjeno

- `npm run build` gre skozi, TypeScript brez napak, 14 statičnih strani.
- Zajem cenika iz Lime ob buildu **deluje v živo** — 56 storitev.
- Mobilni pogled 375 px in namizni 1440 px.

## Kaj še ni

- **30 zaplat manjkajoče vsebine** — `npm run manjka` jih izpiše po straneh.
  Opozorilo: trije manjkajoči odgovori v FAQ se ne preštejejo, ker so v zaprti harmoniki.
- Fotografij Pikinega prostora, ekipe, bona in poti še ni — galerija zaenkrat uporablja
  fotografije storitev iz Lime.
- Statična slika zemljevida.
- Pravno obvestilo in politika zasebnosti.
- Kontaktni obrazec (dogovorjeno, da sta telefon in Instagram primarna) — še ni postavljen.


---

# Fotografije — od kod in kje so

## Dva vira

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

## Kdo je kdo — POTREBNA POTRDITEV

Fotografiranje novembra 2025 zajema Piko in **dve sodelavki**: temnolaso in svetlolaso.
Neja je prišla kasneje in ima svoje portrete iz avgusta 2026.

- **Pika** = `portret/portret-22…29` (svetel blazer, pred polico z laki) — ujema se s
  prejšnjo Framer stranjo, kjer je pod isto fotografijo pisalo Pika Bertoncelj. Zanesljivo.
- **Neja** = `neja/` — ločena mapa, zanesljivo.
- **Urška** = ena od preostalih dveh, `portret-14…17` (temnolasa) ali `portret-18…21` (svetlolasa).
  Druga je najbrž Mariša Kern, ki je bila na Framer strani in je ni več v ekipi.
  **Dokler ni potrjeno, Urška nima portreta.**


---

# Spremembe po prvem pregledu

- **Logotip** iz `Pika_na_i_official_logo.ai` razrezan v štiri SVG različice v `public/logo/`.
  Vstavljen kot CSS maska, zato prevzame barvo besedila in deluje na svetli in temni podlagi.
- **Navigacija** je vidna od začetka, ne šele ob drsenju.
- **Hero**: pet velikih fotografij namesto sedmih majhnih. Zgoraj so zaokrožene v lok,
  ker je studio poln lokov in niš — bolj njegovo kot navaden zaobljen pravokotnik.
- **Manj vsebine na domači strani**: krajši teksti pri Zakaj, O nas in bonu;
  mnenja iz treh kartic in velikega temnega bloka v mirno vrstico.
- **Samodejno drsenje ob prehodu med stranmi** popravljeno z `data-scroll-behavior="smooth"`
  na `<html>` — Next na to sam opozarja v dnevniku.

## Delovni čas: studio ga nima

Pika dela **izključno po dogovoru**. Na strani zato nikjer ne obljubljamo ur;
povsod, kjer je bil prej delovni čas, je zdaj `studio.poDogovoru` in poziv k rezervaciji.

## Osnutki, ki jih mora Pika še potrditi

- **Urškin predstavitveni tekst** — sestavljen iz briefa in opisov na Lime bookingu.
- **FAQ »Kako lahko rezerviram termin?«** — ali sta telefon in Instagram res enakovredni poti.
- **FAQ »Kje lahko kupim darilne bone?«** — izpeljano iz sekcije Darilni bon.

## Fotografija za depilacijo

Nobena od 22 storitev depilacije nima fotografije v Lime. Namesto tega kartica skupine
uporablja `studio-50` — tretmajski prostor z ležiščem. Pristno in v pravem kontekstu,
brez potrebe po fotografiranju občutljivih storitev.

## Kartica za depilacijo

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

## Nauk za prompte

Prvi trije prompti so bili napisani za pravi ton in varnost, ne za razpoznavnost.
Kartica skupine mora najprej povedati, kaj je notri. Če bo kdaj potrebna
generirana slika, mora vsebovati **predmet, ki skupino izda** — ne le vzdušja.

## Lokacija in pot

Pina od stranke:
- **Studio** 46.224361, 14.377883 — s tem je Smledniška cesta 69 potrjena
- **Parkirišče** 46.225448, 14.375388

Med njima je približno **230 m proti jugovzhodu**, kake tri minute hoje.
Podatek je na strani, ker je uporaben sam po sebi.

Gumba `Navigacija do studia` in `Navigacija do parkirišča` vodita na
`google.com/maps/dir/?api=1&destination=<lat>,<lon>`, kar na telefonu odpre
aplikacijo za zemljevide.

**Zemljevida ne vdelamo in ne slikamo.** Vdelan okvir naloži Googlove piškotke in s tem
zahteva pasico, na mobilnem pa krade drsenje; statična slika pa ne zna ne približati
ne preračunati poti. Povezava naredi oboje bolje.

### Fotografija z ulice

`public/fotke/pot/ulica-vhod.jpg` — pogled z ulice z oznako **VHOD** nad vrati v živi meji.
Oznaka je vrisana v sliko. Kader je obrezan tako, da odpade večina ceste v ospredju.

Komponenta `FotografijaZOznako` zna oznako narisati tudi sama (`oznaka` z odstotkoma
`x` in `y`) — za primer, ko fotografijo zamenja neobdelan posnetek.

**Odprto:** če je izvorni posnetek iz Google Street View, ga pred objavo zamenjaj
s Pikino telefonsko fotografijo — Googlovi pogoji take uporabe ne dovoljujejo.
