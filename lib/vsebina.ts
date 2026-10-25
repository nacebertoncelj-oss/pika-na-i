/**
 * Vsa besedila in podatki studia na enem mestu.
 *
 * `null` pomeni, da podatka od stranke še nimamo. Komponente ga v tem primeru
 * prikažejo kot vidno opozorilo (glej `<Manjka>`), da se ne izgubi med gradnjo.
 */

export const studio = {
  ime: 'Pika na i',
  polnoIme: 'Pika na i · Studio',
  // Naslov je z obstoječe Framer strani — potrditi pri Piki.
  naslov: 'Smledniška cesta 69',
  posta: '4000 Kranj',
  telefon: '040 236 363',
  telefonKlic: '+38640236363',
  eposta: 'info.studiopikanai@gmail.com',
  instagram: 'https://www.instagram.com/pikanaistudio',
  instagramIme: '@pikanaistudio',
  lime: 'https://form.lime-booking.com/sl/pikanaistudio/service',
  /** Google profila podjetja najbrž še ni — dokler ga ni, se poziv za oceno skrije. */
  googleOcena: null as string | null,
  googleProfil: null as string | null,
  /**
   * Studio nima stalnega delovnega časa — dela izključno po dogovoru.
   * Zato na strani nikjer ne obljubljamo ur, ampak povsod vodimo na rezervacijo.
   */
  poDogovoru: 'Delamo po dogovoru — termin rezervirate na spletu ali po telefonu.',
}

export const hero = {
  naslov: 'Popolnost ni naključje, je pika na i.',
  podnaslov: 'Butični kozmetični studio v Kranju.',
  /**
   * Pet velikih kadrov iz brandingovega fotografiranja: izmenjujeta se prostor in
   * človek, da pas ni samo katalog interierja.
   */
  fotografije: [
    { src: '/fotke/studio/studio-59.jpg', alt: 'Niša z osvetljenimi policami lakov' },
    { src: '/fotke/proces/proces-05.jpg', alt: 'Oblikovanje obrvi v studiu' },
    { src: '/fotke/studio/studio-42.jpg', alt: 'Kotiček za pedikuro' },
    { src: '/fotke/studio/studio-47.jpg', alt: 'Kava v studiu' },
    { src: '/fotke/studio/studio-44.jpg', alt: 'Notranjost studia z lokom' },
  ],
}

export const zakaj = {
  nadnaslov: 'Zakaj Pika na i',
  naslov: 'Detajli, ki naredijo vaš videz popoln.',
  uvod: 'S profesionalnim pristopom in natančnostjo poskrbimo za detajle — od nog do glave.',
  razlogi: [
    {
      naslov: 'Osebni pristop',
      besedilo: 'Vsaki stranki se posvetimo osebno in storitev prilagodimo njenim željam.',
      slika: '/fotke/proces/proces-09.jpg',
    },
    {
      naslov: 'Toplo domače okolje',
      besedilo: 'Butični prostor v naravnih tonih, kjer diši po sveži kavi in se takoj počutite domače.',
      slika: '/fotke/studio/studio-40.jpg',
    },
    {
      naslov: 'Storitve, ki navdušijo',
      besedilo: 'Redno se izobražujemo in sledimo trendom, da vam ponudimo najboljše.',
      slika: '/fotke/proces/proces-04.jpg',
    },
  ],
}

export const oNas = {
  nadnaslov: 'O nas',
  naslov: 'Sem Pika.',
  podpis: 'Pika, ustanoviteljica',
  portret: '/fotke/portret/portret-22.jpg',
  /** Na domači strani samo dva odstavka — cela zgodba je na /o-nas. */
  izsek: [
    'Kozmetičarka, ustanoviteljica studia in ustvarjalka, ki s srcem skrbi za vsako podrobnost.',
    'Studio je nastal iz ljubezni do lepote in dela z ljudmi. Ekipo sestavljamo tri strokovnjakinje — z Urško in Nejo vsaka skrbi za svoje področje.',
  ],
  celotno: [
    'Sem Pika — kozmetičarka, ustanoviteljica Studia Pika na i in ustvarjalka, ki s srcem skrbi za vsako podrobnost.',
    'Studio Pika na i je nastal iz moje ljubezni do lepote, ustvarjanja in dela z ljudmi. Z veliko topline, občutka in pozornosti do detajlov ustvarjam prostor, kjer si lahko vzamete čas zase in se prepustite razvajanju.',
    'Z ljubeznijo do svojega dela in občutkom za estetiko v studio vedno prinašam novosti, toplino in pridih luksuza. Prostor objema vonj sveže kave, prijetna glasba, sproščen klepet in iskren smeh.',
    'Ekipo sestavljamo strokovnjakinje, ki s srcem in znanjem vsaka posebej skrbimo za svoje področje.',
    'Moja posebna strast so obrvi — oblikovane z natančnostjo in različnimi tehnikami, vključno s poltrajnimi in trajnimi metodami. Ob tem rada ustvarjam tudi kreativne nohte ter urejam trepalnice, s katerimi poudarim naravno lepoto vsake stranke.',
    'Verjamem, da je kakovostna storitev več kot le nega — je čas, ki si ga podarimo zase.',
  ],
}

export const ekipa = [
  {
    ime: 'Pika',
    vloga: 'Ustanoviteljica studia',
    opis: 'Ustvarjalka, ki s srcem skrbi za vsako podrobnost. Njena posebna strast so obrvi — od oblikovanja do poltrajnih in trajnih tehnik.',
    portret: '/fotke/portret/portret-22.jpg',
  },
  {
    ime: 'Urška',
    vloga: 'Estetska in medicinska pedikura',
    /**
     * Osnutek — sestavljen iz briefa in opisov storitev na Lime bookingu.
     * Pred objavo naj ga Urška oziroma Pika potrdi ali popravi.
     */
    opis:
      'Urška skrbi za stopala — od klasične in spa pedikure do zahtevnih primerov, kjer je potrebna strokovna nega. Vraščeni nohti, kurja očesa, otiščanci, razpoke in glivice; po potrebi tudi protetika nohta. Pod njenimi rokami so stopala urejena in predvsem zdrava. Poleg tega izvaja depilacije celega telesa s toplim in filmskim voskom.',
    portret: '/fotke/portret/portret-20.jpg',
  },
  {
    ime: 'Neja',
    vloga: 'Nohti',
    opis: 'Strokovnjakinja za nohte — od BIAB manikure do podaljševanja in oblikovanja.',
    portret: '/fotke/neja/neja-20260819.jpg',
    /** Kader je cel, pri Piki in Urški do pasu — približamo, da so obrazi enako veliki. */
    izrez: 'scale-[1.3] origin-top',
  },
]

/** Zdaj pravi prostor iz brandingovega fotografiranja. Postavitev pričakuje pet fotografij, prva je velika. */
export const galerija = [
  { src: '/fotke/studio/studio-64.jpg', alt: 'Lok z osvetljenimi policami' },
  { src: '/fotke/studio/studio-51.jpg', alt: 'Stena z laki' },
  { src: '/fotke/studio/studio-67.jpg', alt: 'Fotelj v jutranji svetlobi' },
  { src: '/fotke/studio/studio-58.jpg', alt: 'Umivalnik z zlato armaturo' },
  { src: '/fotke/studio/studio-62.jpg', alt: 'Niše s policami' },
]

export const bon = {
  nadnaslov: 'Darilni bon',
  naslov: 'Včasih je najlepše darilo trenutek zase.',
  besedilo: [
    'Izbirate lahko med posamezno storitvijo ali poljubnim zneskom. Bon prevzamete osebno v studiu.',
  ],
  slika: '/fotke/studio/studio-56.jpg',
}

export const mnenja = {
  nadnaslov: 'Mnenja strank',
  naslov: 'Kaj pravijo naše stranke',
  /**
   * Prevzeto z obstoječe Framer strani, beseda »salon« popravljena v »studio«.
   * Pred objavo preveriti, ali so mnenja prava in ali imamo dovoljenje za objavo z imenom.
   * Emoji ob imenu je iz izvirnika — stranke so ga zapisale same, zato ostane.
   */
  seznam: [
    {
      besedilo:
        'Pika s svojo ekipo deklet vedno poskrbi, da se v studiu počutim najboljše — sproščeno, ženstveno in na koncu termina urejeno do potankosti. Njihovim rokam se, zaradi dolgoletnih izkušenj, popolnoma prepustimo pri čisto vsaki storitvi.',
      avtor: 'Eva',
      emoji: '🤍',
    },
    {
      besedilo:
        'V studio hodim od samega začetka. Storitve so zares na profesionalnem nivoju, punce so predane detailom in ustrežejo vsaki naši želji. Zelo priporočam!',
      avtor: 'Urška',
      emoji: '✨',
    },
    {
      besedilo:
        'Ambient in punce v studiu so res super, storitve pa na vrhunskem nivoju. Rezultat je vsakič nad pričakovanji! Vedno komaj čakam, da se vrnem.',
      avtor: 'Pina',
      emoji: '🌸',
    },
  ],
  poziv: {
    naslov: 'Ste bili pri nas?',
    besedilo: 'Vaša ocena na Googlu pomaga naslednji stranki, da nas najde.',
    gumb: 'Pustite oceno',
  },
}

export type Vprasanje = {
  vprasanje: string
  odgovor: string[] | null
  koraki?: { naslov: string; koraki: string[] }[]
  /** Povezava pod odgovorom, kadar je pravi odgovor na drugi strani. */
  povezava?: { href: string; besedilo: string }
}

export const vprasanja: Vprasanje[] = [
  {
    vprasanje: 'Kako lahko rezerviram termin?',
    // Osnutek — potrditi pri Piki, ali sta telefon in Instagram res enakovredni poti.
    odgovor: [
      'Najlažje prek spletnega naročanja, kjer vidite vse proste termine in se naročite kadarkoli, tudi zvečer.',
      'Lahko pa nas tudi pokličete ali nam pišete na Instagram. Delamo po dogovoru, zato termin vedno potrdimo posebej.',
    ],
  },
  {
    vprasanje: 'Kaj se zgodi, če odpovem termin ali nanj ne pridem?',
    odgovor: [
      'Drage stranke, ker je vaš termin čas, ki si ga vzamem izključno za vas, vas prosim, da morebitno odpoved sporočite pravočasno.',
      'Če termina ne odpoveste vsaj 24 ur pred dogovorjenim časom ali nanj ne pridete, zaračunam 50 % cene storitve. Razumem, da se včasih zaplete in da načrtov ni vedno mogoče držati, a termina, ki ostane prazen, v zadnjem trenutku ne moremo več zapolniti.',
      'Zahvaljujemo se za razumevanje in se že veselimo vašega obiska.',
    ],
  },
  {
    vprasanje: 'Kako lahko odpovem ali prestavim termin?',
    odgovor: null,
    koraki: [
      {
        naslov: 'Odpoved termina',
        koraki: [
          'Odprite potrditveni e-mail ali SMS za rezervacijo.',
          'Kliknite »Upravljanje rezervacije«, »Prekliči termin« ali podobno povezavo.',
          'Izberite »Prekliči« in potrdite odpoved.',
          'Preverite, ali ste prejeli potrdilo o odpovedi.',
        ],
      },
      {
        naslov: 'Prestavitev termina',
        koraki: [
          'Odprite potrditveni e-mail ali SMS za rezervacijo.',
          'Kliknite »Upravljanje rezervacije« ali »Spremeni termin«.',
          'Izberite nov datum in uro ter potrdite spremembo.',
          'Preverite, ali ste prejeli novo potrdilo z novim terminom.',
        ],
      },
    ],
  },
  {
    vprasanje: 'Kako lahko plačam?',
    odgovor: ['Plačilo je samo gotovinsko.'],
  },
  {
    vprasanje: 'Kje lahko kupim darilne bone?',
    // Osnutek iz sekcije Darilni bon — potrditi pri Piki.
    odgovor: [
      'Darilni bon prevzamete osebno v studiu. Izberete lahko posamezno storitev ali poljuben znesek.',
      'Pokličite ali nam pišite na Instagram, pa se dogovorimo za prevzem.',
    ],
  },
  {
    vprasanje: 'Kako do vas in kje parkiram?',
    odgovor: ['Studio je na Smledniški cesti 69 v Kranju. Parkirišči, pot do vhoda in navigacijo najdete na strani Kako do nas.'],
    povezava: { href: '/kako-do-nas', besedilo: 'Kako do nas' },
  },
]

export const kakoDoNas = {
  nadnaslov: 'Kako do nas',
  naslov: 'Najdete nas v Kranju.',

  /** Koordinate iz Pikinih pinov. Iz njih gradimo povezave za navigacijo. */
  studio: { lat: 46.224361, lon: 14.377883 },
  parkirisce: { lat: 46.225448, lon: 14.375388 },

  /** Zračna razdalja med pinoma je ~230 m; zaokroženo na pošteno oceno hoje. */
  hoja: 'Od parkirišča je do studia približno 230 m, kake tri minute hoje.',

  parkiranje:
    'Na zračnem posnetku sta označeni dve parkirišči, kjer lahko pustite avto. Izberite tisto, ki vam je bližje.' as
      | string
      | null,
  pot: [
    'Avto pustite na enem od dveh označenih parkirišč.',
    'Od parkirišča sledite ulici proti studiu — studio se vidi v daljavi, na fotografiji je označen.',
    'Vhod je skozi vrata v živi meji.',
  ] as string[] | null,

  /** Glavna fotografija strani: pogled skozi obok v studio. */
  glavna: {
    src: '/fotke/pot/studio-obok.jpg',
    alt: 'Pogled skozi obok v studio Pika na i',
    oznaka: null,
  },

  /** Zračni posnetek z obema parkiriščema in smerjo do salona; oznake so vrisane v sliko. */
  zemljevid: {
    src: '/fotke/pot/parkirisca-zrak.jpg',
    alt: 'Zračni posnetek okolice studia z označenima parkiriščema in smerjo do Pikinega salona',
    oznaka: null,
  },

  /** Pogled po ulici proti studiu; napis »Pikin salon« je vrisan v sliko. */
  pogled: {
    src: '/fotke/pot/ulica-pogled.jpg',
    alt: 'Pogled po ulici proti studiu, ki je označen s krogom',
    oznaka: null,
  },

  /**
   * Pogled z ulice z namigom, kje se vstopi.
   *
   * Pri tej fotografiji je oznaka »VHOD« že vrisana v sliko, zato `oznaka` ni podana.
   * Če bo kdaj zamenjana z neobdelano fotografijo, se oznako doda tu in jo komponenta
   * nariše čez — `x` in `y` sta odstotka širine in višine.
   */
  ulica: {
    src: '/fotke/pot/ulica-vhod.jpg',
    alt: 'Studio Pika na i z ulice — vhod je skozi vrata v živi meji',
    oznaka: null,
  } as { src: string; alt: string; oznaka: { x: number; y: number; napis: string } | null } | null,
}

/** Povezavi za navigacijo — odpreta se v telefonovi aplikaciji za zemljevide. */
export const navigacija = {
  studio: `https://www.google.com/maps/dir/?api=1&destination=${46.224361},${14.377883}`,
  parkirisce: `https://www.google.com/maps/dir/?api=1&destination=${46.225448},${14.375388}`,
}

/**
 * Skrivnost za Piko in dedka: fotografija z gradnje oboka, skrita za enim od lokov v
 * ozadju (components/skrivnost/SkritiObok.tsx). Samo slika in en stavek.
 */
export const skrivnost = {
  slika: '/fotke/skrito/obok.jpg',
  alt: 'Dedek in fant med gradnjo oboka v studiu',
  stavek: 'Nekateri oboki nosijo strop, ta nosi spomin.',
}
