/* ================================================================== *
 *  Vayèn, Run Coach (jeugd, 14 jaar) · nieuw blok
 *  14 weken vanaf ma 14 sep 2026. Eerst 5 km onder de 30 (tijdrit week 7),
 *  daarna 10 km in 1:05 (finale week 14, vóór de kerstvakantie).
 *  2 loopdagen (ma + za), knie-bewust, plezier voorop.
 *  Vanaf 21 dec 2026 winterblok t/m de 5 km testloop van za 13 mrt 2027.
 * ================================================================== */

const CONFIG = {
  unit:       "km",
  zonePaceSuffix: "/km",
  footEmoji:  "🏃‍♀️",
  mottos: [
    "Zet 'm op, strijder!",
    "Lekker begonnen, strijder!",
    "Je wordt sneller, strijder.",
    "Halverwege, knap volgehouden! ⚡",
    "Je testloop komt eraan, strijder!",
    "5 km testloop gelopen! Wat een topper, strijder. 🏅",
  ],
  appName:    "Sneller worden",
  runner:     "Vayèn",
  goal:       "10 km in 1:05, dan 5 km onder 30",
  startDate:  new Date(2026, 8, 14),
  storeKey:   "vayen10k.log.v1",
  legacyKeys: ["vayen.log.v1"],           // oude sleutel: voortgang hieruit overnemen
  coachName:  "Coach Bart",
  coachHandle:"@bartlopen",
  coachPhoto: "coach.jpg",
  athleteWord:"strijder",
  catchphrase:"Zet 'm op, strijder!",
};

const RUNNER = CONFIG.runner;
const GOAL = CONFIG.goal;
const START_DATE = CONFIG.startDate;
const STORE_KEY = CONFIG.storeKey;
const TOTAL_WEEKS = 26;
const UNIT = CONFIG.unit === "min" ? "min" : "km";
const UNIT_LABEL = UNIT;
const nlNum = (v) => String(v).replace(".", ",");
const ZONE_SUFFIX = CONFIG.zonePaceSuffix ?? "/km";
const COACH_INITIAL = (CONFIG.coachName.replace(/^coach\s+/i, "")[0] || "C").toUpperCase();

const ZONES = [
  { key: "herstel",  name: "Heel rustig",      pace: "langzamer dan 7:45", info: "uitlopen · alles mag traag" },
  { key: "duur",     name: "Rustige duur",     pace: "6:55–7:35",          info: "kletstempo · praten kan makkelijk" },
  { key: "lang",     name: "Langere duurloop", pace: "7:10–7:50",          info: "rustig · het gaat om de afstand" },
  { key: "doel",     name: "Wedstrijdtempo",   pace: "6:00–6:30",          info: "5 km op 6:00 · 10 km op 6:30" },
  { key: "tempo",    name: "Tempoblokken",     pace: "6:10–6:30",          info: "stevig, maar onder controle" },
  { key: "interval", name: "Snelle stukjes",   pace: "5:30–5:50",          info: "kort en vlot · nooit sprinten" },
];
const zoneByKey = Object.fromEntries(ZONES.map((z) => [z.key, z]));

const COACH = {
  herstel: [
    "Vandaag echt rustig, strijder. Je knieën worden er blij van.",
    "Traag mag. Sterker word je juist op de rustige dagen.",
    "Niks moet vandaag. Gewoon lekker bewegen.",
    "Slim rusten is ook trainen, strijder.",
  ],
  duur: [
    "Kletstempo, strijder. Kun je geen zin uitspreken, dan loop je te hard.",
    "Rustige kilometers zijn saai maar goud waard.",
    "Ontspannen schouders, rustige adem. Jij doet dit gewoon.",
    "Zoek af en toe gras of een parkpad, dat is zachter voor je knieën.",
  ],
  lang: [
    "De langste van je week, strijder. Rustig starten, trots finishen.",
    "Het gaat om de afstand, niet om de tijd.",
    "Voelt een knie raar? Dan stoppen we. Dat is slim, niet zwak.",
    "Elke lange loop maakt de 10 km makkelijker.",
  ],
  tempo: [
    "Vlot betekent niet hard, strijder. Je moet nog kunnen doorlopen.",
    "Tussen de blokjes echt rustig joggen. Dat hoort erbij.",
    "Korte snelle stukjes maken je 5 km-tempo makkelijker.",
    "Nooit sprinten. Vlot en soepel is precies goed.",
  ],
  doel: [
    "Dit is je wedstrijdtempo, strijder. Voel goed hoe het zit.",
    "Niet sneller dan afgesproken. Beheersing is hier de training.",
    "Elke meter op dit tempo maakt je doel echter.",
    "Lukt het tempo niet? Dan loop je rustig verder. Ook prima.",
  ],
  interval: [
    "Kort en vlot, strijder. Techniek boven kracht.",
    "Soepel versnellen, geen sprint. Dat is beter voor je groeiende benen.",
    "Ruim joggen tussen de stukjes, dan blijft het leuk.",
    "Bij twijfel in je knie: overslaan. Altijd.",
  ],
};
const coachLine = (zone) => {
  const arr = COACH[zone] || COACH.duur;
  return arr[Math.floor(Math.random() * arr.length)];
};

const DONE = [
  "💪 Sterk gedaan, strijder!",
  "🔥 Weer eentje afgevinkt.",
  "👏 Lekker bezig, strijder.",
  "🌟 Zo word je sneller.",
  "✅ Weer een stukje sterker.",
  "🧡 Weer een stap richting je 10 km.",
];

const WHY = {
  herstel:  "Heel rustig bewegen houdt je los zonder nieuwe belasting. Juist op deze dagen herstellen je knieën en word je sterker van de trainingen die je al deed.",
  duur:     "Rustige duurlopen op kletstempo bouwen je basis: een sterker hart en benen die langer meegaan. Rustig is hier echt de bedoeling, en het hoort het grootste deel van je week te zijn.",
  lang:     "De langere duurloop is jouw belangrijkste training. Je went aan afstand en je hoofd leert dat lange stukken normaal zijn. Rustig tempo, gewoon volhouden.",
  doel:     "Op je wedstrijdtempo lopen leert je gevoel precies wat 6:00 of 6:30 per km betekent. Zo weet je op de dag zelf hoe je moet starten, in plaats van te gokken.",
  tempo:    "Korte vlotte blokken maken je sneller zonder dat je jezelf sloopt. We houden ze kort en met veel rust ertussen, want jouw groeiende knieën gaan vóór snelheid.",
  interval: "Korte versnellingen verbeteren je looptechniek: je loopt soepeler bij hetzelfde tempo. Bewust geen sprints, dat is te veel voor benen die nog groeien.",
};

const ma = (o) => ({ day: "ma", dayLabel: "Maandag",  kind: "Rustige duurloop",  ...o });
const za = (o) => ({ day: "za", dayLabel: "Zaterdag", kind: "Langere duurloop",  ...o });

const PLAN = [
  { week: 1, dates: "14–20 sep", phase: "Fase 1 · Bijkomen en basis", sessions: [
    ma({ zone: "duur", km: 3, kind: "Rustige duurloop", title: "Rustig weer beginnen", goal: "Je 10 km zit nog in je benen, dus rustig aan", blocks: [
      "3 km rustig op 6:55–7:35/km",
      "Kletstempo: je moet kunnen praten",
      "3x 100 m soepel versnellen op gras of een zacht pad, geen sprint",
      "Even uitlopen en rekken",
    ] }),
    za({ zone: "lang", km: 5, kind: "Langere duurloop", title: "5 km ontspannen", goal: "Bijkomen van je 10 km", blocks: [
      "5 km rustig op 7:10–7:50/km",
      "Rustig starten, het gaat om de afstand",
      "Knieën die zeuren? Stoppen mag altijd, dat is slim en niet zwak",
    ] }),
  ]},
  { week: 2, dates: "21–27 sep", phase: "Fase 1 · Bijkomen en basis", sessions: [
    ma({ zone: "duur", km: 4, kind: "Rustige duurloop", title: "4 km met 4 versnellingen", goal: "Benen weer wakker maken", blocks: [
      "4 km rustig op 6:55–7:35/km",
      "Kletstempo: je moet kunnen praten",
      "4x 100 m soepel versnellen op gras of een zacht pad, geen sprint",
      "Even uitlopen en rekken",
    ] }),
    za({ zone: "lang", km: 6, kind: "Langere duurloop", title: "6 km rustig", goal: "Basis terugpakken", blocks: [
      "6 km rustig op 7:10–7:50/km",
      "Rustig starten, het gaat om de afstand",
      "Knieën die zeuren? Stoppen mag altijd, dat is slim en niet zwak",
    ] }),
  ]},
  { week: 3, dates: "28 sep–4 okt", phase: "Fase 1 · Bijkomen en basis", sessions: [
    ma({ zone: "duur", km: 4, kind: "Rustige duurloop", title: "4 km met 5 versnellingen", goal: "Soepel worden", blocks: [
      "4 km rustig op 6:55–7:35/km",
      "Kletstempo: je moet kunnen praten",
      "5x 100 m soepel versnellen op gras of een zacht pad, geen sprint",
      "Even uitlopen en rekken",
    ] }),
    za({ zone: "lang", km: 7, kind: "Langere duurloop", title: "7 km rustig", goal: "Fase 1 afsluiten", blocks: [
      "7 km rustig op 7:10–7:50/km",
      "Rustig starten, het gaat om de afstand",
      "Knieën die zeuren? Stoppen mag altijd, dat is slim en niet zwak",
    ] }),
  ]},
  { week: 4, dates: "5–11 okt", phase: "Fase 2 · Sneller op 5 km", recovery: true, sessions: [
    ma({ zone: "herstel", km: 3.5, kind: "Heel rustig", title: "Rustige week", goal: "Elke vierde week lichter, goed voor je knieën", blocks: [
      "3,5 km heel rustig, langzamer dan 7:45/km",
      "Dit mag traag voelen, dat is de bedoeling",
      "Perfect als je knieën wat gemopperd hebben",
    ] }),
    za({ zone: "lang", km: 5, kind: "Langere duurloop", title: "5 km ontspannen", goal: "Opladen voor het snelheidswerk", blocks: [
      "5 km rustig op 7:10–7:50/km",
      "Rustig starten, het gaat om de afstand",
      "Knieën die zeuren? Stoppen mag altijd, dat is slim en niet zwak",
    ] }),
  ]},
  { week: 5, dates: "12–18 okt", phase: "Fase 2 · Sneller op 5 km", sessions: [
    ma({ zone: "tempo", km: 4, kind: "Speels & snel", title: "4x 1 min vlot", goal: "Je eerste snelheidstraining van dit blok", blocks: [
      "1 km rustig inlopen",
      "4x 1 min vlot op 6:10–6:30/km, met 2 min rustig joggen ertussen",
      "Vlot is niet hetzelfde als hard: je moet nog kunnen doorlopen",
      "Daarna rustig uitlopen tot je op 4 km zit",
    ] }),
    za({ zone: "lang", km: 6, kind: "Langere duurloop", title: "6 km met een vlotte staart", goal: "Leren doorlopen als je moe wordt", blocks: [
      "6 km rustig op 7:10–7:50/km",
      "Rustig starten, het gaat om de afstand",
      "Laatste 1,5 km iets vlotter, rond 6:30/km, als het goed voelt",
      "Knieën die zeuren? Stoppen mag altijd, dat is slim en niet zwak",
    ] }),
  ]},
  { week: 6, dates: "19–25 okt", phase: "Fase 2 · Sneller op 5 km", sessions: [
    ma({ zone: "tempo", km: 4.5, kind: "Speels & snel", title: "5x 1 min vlot", goal: "Een blokje erbij", blocks: [
      "1 km rustig inlopen",
      "5x 1 min vlot op 6:10–6:30/km, met 2 min rustig joggen ertussen",
      "Vlot is niet hetzelfde als hard: je moet nog kunnen doorlopen",
      "Daarna rustig uitlopen tot je op 4,5 km zit",
    ] }),
    za({ zone: "lang", km: 7, kind: "Langere duurloop", title: "7 km rustig", goal: "Fris naar je tijdrit", blocks: [
      "7 km rustig op 7:10–7:50/km",
      "Rustig starten, het gaat om de afstand",
      "Knieën die zeuren? Stoppen mag altijd, dat is slim en niet zwak",
    ] }),
  ]},
  { week: 7, dates: "26 okt–1 nov", phase: "Fase 2 · Sneller op 5 km", tuneup: true, raceLabel: "⏱️ Tijdrit · 5 km", tuneupTag: "5 km tijdrit", sessions: [
    ma({ zone: "duur", km: 3, kind: "Rustige duurloop", title: "3 km los + 3 versnellingen", goal: "Benen los voor zaterdag", blocks: [
      "3 km rustig op 6:55–7:35/km",
      "Kletstempo: je moet kunnen praten",
      "3x 100 m soepel versnellen op gras of een zacht pad, geen sprint",
      "Even uitlopen en rekken",
    ] }),
    za({ zone: "doel", km: 5, kind: "Tijdrit", title: "⏱️ 5 km tijdrit", goal: "Hoe snel kun je nu 5 km?", blocks: [
      "1 km rustig inlopen met 3 korte versnellingen",
      "5 km zo vlot als je vandaag eerlijk kunt",
      "Start rustiger dan je wilt: de eerste kilometer voelt te makkelijk, dat hoort",
      "Onder de 30 minuten is 6:00 per km. Lukt dat? Top. Lukt het niet? Ook top, dan weten we waar je staat",
      "Vul je tijd in de app, dan stelt Coach Bart je tempo's bij",
      "1 km rustig uitlopen",
    ] }),
  ]},
  { week: 8, dates: "2–8 nov", phase: "Fase 3 · Afstand terug opbouwen", recovery: true, sessions: [
    ma({ zone: "herstel", km: 3.5, kind: "Heel rustig", title: "Bijkomen van de tijdrit", goal: "Je hebt hard gewerkt, nu rust", blocks: [
      "3,5 km heel rustig, langzamer dan 7:45/km",
      "Dit mag traag voelen, dat is de bedoeling",
      "Perfect als je knieën wat gemopperd hebben",
    ] }),
    za({ zone: "lang", km: 6, kind: "Langere duurloop", title: "6 km ontspannen", goal: "Rustig weer opbouwen", blocks: [
      "6 km rustig op 7:10–7:50/km",
      "Rustig starten, het gaat om de afstand",
      "Knieën die zeuren? Stoppen mag altijd, dat is slim en niet zwak",
    ] }),
  ]},
  { week: 9, dates: "9–15 nov", phase: "Fase 3 · Afstand terug opbouwen", tuneup: true, tuneupTag: "Zevenheuvelennacht", raceLabel: "🏁 Zevenheuvelennacht · 7 km", raceSub: "Zevenheuvelennacht 7 km · zaterdagavond 14 november", sessions: [
    ma({ zone: "duur", km: 3.5, kind: "Rustige duurloop", title: "3,5 km los + 3 versnellingen", goal: "Benen sparen voor zaterdagavond", blocks: [
      "3,5 km rustig op 6:55–7:35/km",
      "3x 100 m soepel versnellen, geen sprint",
      "Zaterdag loop je de Zevenheuvelennacht, dus vandaag niets zwaars",
    ] }),
    za({ zone: "doel", km: 7, kind: "Wedstrijd", title: "🏁 Zevenheuvelennacht 7 km", goal: "Zaterdag 14 november · jouw eerste wedstrijd", why: "Zeven kilometer door Nijmegen in het donker, met lichtjes en muziek langs de route. Dit is je eerste echte wedstrijd en meteen je mooiste training: je leert starten tussen de drukte, je eigen tempo vasthouden en genieten van de sfeer. Een tijd hoeft niet, finishen met een grijns is het doel.", blocks: [
      "Loop 10 min rustig in met 3 korte versnellingen, tot ongeveer een kwartier voor de start",
      "Het is avond en kan koud zijn: een extra laagje dat je weg kunt doen is slim",
      "Start rustiger dan je wil, in de drukte gaat de eerste kilometer altijd te hard",
      "Richttempo 6:45–7:10/km, dan kom je rond de 48 à 50 minuten uit",
      "Voelt het na 4 km nog goed? Dan mag je de laatste 2 km lekker doorlopen",
      "Niet alles geven: dit is je tussendoel, je 10 km in december is de finale",
      "Geniet van de lichtjes, dit ga je nooit meer vergeten 🌙",
    ] }),
  ]},
  { week: 10, dates: "16–22 nov", phase: "Fase 3 · Afstand terug opbouwen", sessions: [
    ma({ zone: "herstel", km: 4, kind: "Heel rustig", title: "4 km herstel na je wedstrijd", goal: "Losmaken na de Zevenheuvelennacht", blocks: [
      "4 km heel rustig, langzamer dan 7:45/km",
      "Zaterdag liep je 7 km op wedstrijdtempo, dat voel je nu",
      "Stevig maar onder controle",
      "Rustig uitlopen tot 4,5 km",
    ] }),
    za({ zone: "lang", km: 8, kind: "Langere duurloop", title: "8 km rustig", goal: "Nieuwe langste van dit blok", blocks: [
      "8 km rustig op 7:10–7:50/km",
      "Rustig starten, het gaat om de afstand",
      "Knieën die zeuren? Stoppen mag altijd, dat is slim en niet zwak",
    ] }),
  ]},
  { week: 11, dates: "23–29 nov", phase: "Fase 3 · Afstand terug opbouwen", recovery: true, sessions: [
    ma({ zone: "herstel", km: 4, kind: "Heel rustig", title: "Rustige week", goal: "Opladen voor de laatste fase", blocks: [
      "4 km heel rustig, langzamer dan 7:45/km",
      "Dit mag traag voelen, dat is de bedoeling",
      "Perfect als je knieën wat gemopperd hebben",
    ] }),
    za({ zone: "lang", km: 6, kind: "Langere duurloop", title: "6 km ontspannen", goal: "Bijtanken", blocks: [
      "6 km rustig op 7:10–7:50/km",
      "Rustig starten, het gaat om de afstand",
      "Knieën die zeuren? Stoppen mag altijd, dat is slim en niet zwak",
    ] }),
  ]},
  { week: 12, dates: "30 nov–6 dec", phase: "Fase 4 · Naar 10 km in 1:05", sessions: [
    ma({ zone: "doel", km: 4.5, kind: "Doeltempo", title: "2x 2 km op 10 km-tempo", goal: "Wennen aan 6:30 per km", blocks: [
      "1 km rustig inlopen",
      "2x 2 km op 6:30/km, met 3 min rustig joggen ertussen",
      "Dit is precies het tempo van je 10 km-doel",
      "Rustig uitlopen tot 4,5 km",
    ] }),
    za({ zone: "lang", km: 9, kind: "Langere duurloop", title: "9 km rustig", goal: "Bijna de tien", blocks: [
      "9 km rustig op 7:10–7:50/km",
      "Rustig starten, het gaat om de afstand",
      "Knieën die zeuren? Stoppen mag altijd, dat is slim en niet zwak",
    ] }),
  ]},
  { week: 13, dates: "7–13 dec", phase: "Fase 4 · Naar 10 km in 1:05", sessions: [
    ma({ zone: "tempo", km: 4, kind: "Speels & snel", title: "4x 1 min vlot", goal: "Scherp maken, niet moe maken", blocks: [
      "1 km rustig inlopen",
      "4x 1 min vlot op 6:10–6:30/km, met 2 min rustig joggen ertussen",
      "Vlot is niet hetzelfde als hard: je moet nog kunnen doorlopen",
      "Daarna rustig uitlopen tot je op 4 km zit",
    ] }),
    za({ zone: "doel", km: 8, kind: "Langere duurloop", title: "8 km met 3 km op doeltempo", goal: "Voelen hoe 6:30 aanvoelt als je moe bent", blocks: [
      "5 km rustig op 7:10–7:50/km",
      "Daarna 3 km op 6:30/km, jouw doeltempo",
      "Lukt dat tempo niet? Dan loop je gewoon rustig verder, ook prima",
      "Rustig uitlopen",
    ] }),
  ]},
  { week: 14, dates: "14–20 dec", phase: "Fase 4 · Naar 10 km in 1:05", finish: true, raceLabel: "🏁 Jouw 10 km", sessions: [
    ma({ zone: "duur", km: 3, kind: "Rustige duurloop", title: "3 km los + 3 versnellingen", goal: "Benen los voor zaterdag", blocks: [
      "3 km rustig op 6:55–7:35/km",
      "Kletstempo: je moet kunnen praten",
      "3x 100 m soepel versnellen op gras of een zacht pad, geen sprint",
      "Even uitlopen en rekken",
    ] }),
    za({ zone: "doel", km: 10, kind: "Finale", title: "🏁 10 km", goal: "Jouw grote doel: 10 km in 1:05", blocks: [
      "Alleen doen als je knieën de laatste twee weken rustig waren, anders maken we er 7 km van",
      "Goed ontbijten, ruim op tijd, en zenuwen horen erbij",
      "1 km rustig inlopen",
      "Start op 6:35 per km. Dat voelt te makkelijk, en dat is precies goed",
      "Vanaf halverwege mag je naar 6:30 of iets sneller als het lekker loopt",
      "1:05 betekent 6:30 per km. Wandelpauze mag altijd, uitlopen telt het zwaarst",
      "Laatste kilometer: alles eruit. Wat ben je gegroeid, strijder 🧡",
    ] }),
  ]},
  /* ===== Winterblok (13 dec 2026): na de 10 km-finale van 19 dec =====
     Nog steeds 2 loopdagen (ma + za), knie-bewust. Weekvolume 8-14 km, langste loop
     9 km, rustweken 15, 19 en 23. Snelle stukjes op gras. Sluit af met een 5 km
     testloop op za 13 maart 2027 (doel: onder de 30). */
  { week: 15, dates: "21–27 dec", phase: "Fase 5 · Bijkomen na je 10 km", recovery: true, sessions: [
    ma({ zone: "herstel", km: 3, kind: "Heel rustig", title: "3 km heel rustig", goal: "Bijkomen van je 10 km", why: "Je hebt net 10 km gelopen, knap! Deze week doe je het heel rustig aan, zodat je benen en knieën kunnen herstellen. Kerstvakantie, geniet ervan.", blocks: ["3 km heel rustig, langzamer dan 7:45/km", "Dit mag traag voelen, dat is de bedoeling"] }),
    za({ zone: "duur", km: 5, kind: "Rustige duurloop", title: "5 km rustig", goal: "Tweede kerstdag: lekker lopen 🎄", blocks: ["5 km rustig op 6:55–7:35/km", "Kletstempo: je moet kunnen praten", "Knieën die zeuren? Stoppen mag altijd, dat is slim en niet zwak"] }),
  ]},
  { week: 16, dates: "28 dec–3 jan", phase: "Fase 6 · Lekker blijven lopen", sessions: [
    ma({ zone: "interval", km: 4, kind: "Speels & snel", title: "6× 30 sec vlot op gras", goal: "Speels het jaar uit", blocks: ["1,5 km rustig inlopen", "6× 30 sec vlot op 5:30–5:50/km op gras of een zacht pad, met 1,5 min rustig joggen ertussen", "Vlot is niet hetzelfde als sprinten", "Rustig uitlopen tot je op 4 km zit"] }),
    za({ zone: "lang", km: 6, kind: "Langere duurloop", title: "6 km rustig", goal: "Je eerste loop van 2027", blocks: ["6 km rustig op 7:10–7:50/km", "Knieën die zeuren? Stoppen mag altijd, dat is slim en niet zwak"] }),
  ]},
  { week: 17, dates: "4–10 jan", phase: "Fase 6 · Lekker blijven lopen", sessions: [
    ma({ zone: "tempo", km: 4.5, kind: "Speels & snel", title: "3× 3 min vlot", goal: "Lekker doorlopen", blocks: ["1 km rustig inlopen", "3× 3 min vlot op 6:10–6:30/km, met 2 min rustig joggen ertussen", "Rustig uitlopen tot je op 4,5 km zit"] }),
    za({ zone: "lang", km: 7, kind: "Langere duurloop", title: "7 km rustig", goal: "Weer wat langer", blocks: ["7 km rustig op 7:10–7:50/km", "Knieën die zeuren? Stoppen mag altijd, dat is slim en niet zwak"] }),
  ]},
  { week: 18, dates: "11–17 jan", phase: "Fase 6 · Lekker blijven lopen", sessions: [
    ma({ zone: "interval", km: 4, kind: "Speels & snel", title: "8× 30 sec vlot op gras", goal: "Snelle voeten", blocks: ["1,5 km rustig inlopen", "8× 30 sec vlot op 5:30–5:50/km op gras of een zacht pad, met 1,5 min rustig joggen ertussen", "Rustig uitlopen tot je op 4 km zit"] }),
    za({ zone: "lang", km: 7, kind: "Langere duurloop", title: "7 km, laatste km vlotter", goal: "Sterk eindigen", blocks: ["6 km rustig op 7:10–7:50/km", "Laatste km iets vlotter, rond 6:45/km, als het lekker gaat", "Knieën die zeuren? Stoppen mag altijd, dat is slim en niet zwak"] }),
  ]},
  { week: 19, dates: "18–24 jan", phase: "Fase 6 · Lekker blijven lopen", recovery: true, sessions: [
    ma({ zone: "herstel", km: 3, kind: "Heel rustig", title: "Rustige week", goal: "Opladen", blocks: ["3 km heel rustig, langzamer dan 7:45/km", "Perfect als je knieën wat gemopperd hebben"] }),
    za({ zone: "duur", km: 5, kind: "Rustige duurloop", title: "5 km ontspannen", goal: "Bijtanken", blocks: ["5 km rustig op 6:55–7:35/km"] }),
  ]},
  { week: 20, dates: "25–31 jan", phase: "Fase 7 · Sneller op 5 km", sessions: [
    ma({ zone: "tempo", km: 5, kind: "Speels & snel", title: "2× 5 min vlot", goal: "Langer vlot blijven", blocks: ["1 km rustig inlopen", "2× 5 min vlot op 6:10–6:30/km, met 3 min rustig joggen ertussen", "Rustig uitlopen tot je op 5 km zit"] }),
    za({ zone: "lang", km: 8, kind: "Langere duurloop", title: "8 km rustig", goal: "Langere duurloop", blocks: ["8 km rustig op 7:10–7:50/km", "Knieën die zeuren? Stoppen mag altijd, dat is slim en niet zwak"] }),
  ]},
  { week: 21, dates: "1–7 feb", phase: "Fase 7 · Sneller op 5 km", sessions: [
    ma({ zone: "interval", km: 4.5, kind: "Speels & snel", title: "6× 1 min snel", goal: "Sneller worden", blocks: ["1,5 km rustig inlopen", "6× 1 min op 5:40–5:55/km, met 1,5 min rustig joggen ertussen", "Op gras of een zacht pad als het kan", "Rustig uitlopen tot je op 4,5 km zit"] }),
    za({ zone: "lang", km: 8, kind: "Langere duurloop", title: "8 km rustig", goal: "Je basis", blocks: ["8 km rustig op 7:10–7:50/km", "Knieën die zeuren? Stoppen mag altijd, dat is slim en niet zwak"] }),
  ]},
  { week: 22, dates: "8–14 feb", phase: "Fase 7 · Sneller op 5 km", sessions: [
    ma({ zone: "doel", km: 5, kind: "Doeltempo", title: "3× 1 km op 6:00", goal: "Voelen hoe 5 km onder de 30 voelt", blocks: ["1 km rustig inlopen", "3× 1 km op 6:00/km, met 2,5 min rustig joggen ertussen", "Dit is precies je 5 km-doeltempo", "Rustig uitlopen tot je op 5 km zit"] }),
    za({ zone: "lang", km: 8, kind: "Langere duurloop", title: "8 km, laatste km vlotter", goal: "Sterk eindigen", blocks: ["7 km rustig op 7:10–7:50/km", "Laatste km rond 6:30/km als het lekker gaat", "Knieën die zeuren? Stoppen mag altijd, dat is slim en niet zwak"] }),
  ]},
  { week: 23, dates: "15–21 feb", phase: "Fase 7 · Sneller op 5 km", recovery: true, sessions: [
    ma({ zone: "herstel", km: 3, kind: "Heel rustig", title: "Rustige week", goal: "Opladen voor de laatste fase", blocks: ["3 km heel rustig, langzamer dan 7:45/km"] }),
    za({ zone: "duur", km: 6, kind: "Rustige duurloop", title: "6 km ontspannen", goal: "Bijtanken", blocks: ["6 km rustig op 6:55–7:35/km"] }),
  ]},
  { week: 24, dates: "22–28 feb", phase: "Fase 8 · Scherp naar je 5 km", sessions: [
    ma({ zone: "interval", km: 5, kind: "Speels & snel", title: "5× 2 min vlot", goal: "Scherper worden", blocks: ["1 km rustig inlopen", "5× 2 min op 5:50–6:05/km, met 2 min rustig joggen ertussen", "Rustig uitlopen tot je op 5 km zit"] }),
    za({ zone: "lang", km: 9, kind: "Langere duurloop", title: "9 km rustig", goal: "Langste loop van je winterblok", blocks: ["9 km rustig op 7:10–7:50/km", "Knieën die zeuren? Stoppen mag altijd, dat is slim en niet zwak"] }),
  ]},
  { week: 25, dates: "1–7 mrt", phase: "Fase 8 · Scherp naar je 5 km", sessions: [
    ma({ zone: "doel", km: 5, kind: "Doeltempo", title: "2× 1,5 km op 6:00", goal: "Je testloop-ritme", blocks: ["1 km rustig inlopen", "2× 1,5 km op 6:00/km, met 3 min rustig joggen ertussen", "Rustig uitlopen tot je op 5 km zit"] }),
    za({ zone: "duur", km: 6, kind: "Rustige duurloop", title: "6 km + 3 versnellingen", goal: "Fris naar je testweek", blocks: ["6 km rustig op 6:55–7:35/km", "3× 100 m soepel versnellen op gras, geen sprint"] }),
  ]},
  { week: 26, dates: "8–14 mrt", phase: "Fase 8 · Scherp naar je 5 km", finish: true, raceLabel: "⏱️ Testloop · 5 km", raceSub: "5 km testloop · onder de 30?", sessions: [
    ma({ zone: "duur", km: 3, kind: "Rustige duurloop", title: "3 km los + 3 versnellingen", goal: "Benen los voor zaterdag", blocks: ["3 km rustig op 6:55–7:35/km", "3× 100 m soepel versnellen op gras of een zacht pad, geen sprint"] }),
    za({ zone: "doel", km: 7, kind: "Testloop", title: "⏱️ 5 km testloop", goal: "Lukt 5 km onder de 30?", why: "Geen wedstrijd, wel een meetmoment. Je hebt de hele winter rustig doorgebouwd. Nu kijken we of je 5 km onder de 30 minuten loopt. Lukt het net niet? Dan weet je precies waar je staat, en dat is ook winst.", blocks: ["1 km rustig inlopen plus 3 versnellingen", "5 km zo gelijkmatig mogelijk: start op 6:05/km en versnel als het lekker gaat", "Onder de 30 minuten betekent 6:00 per km", "Rustig uitlopen", "Vul bij afstand de 5 km van de testloop in"] }),
  ]},
];

const INFO = [
  { icon: "❄️", title: "Je winterblok", items: [
    "Na je 10 km van 19 december loop je gewoon lekker door, nog steeds twee keer per week.",
    "Maandag doe je iets snels of speels, zaterdag een rustige langere loop van 5 tot 9 km.",
    "Op zaterdag 13 maart loop je een 5 km testloop. Doel: onder de 30 minuten, dat is 6:00 per km.",
    "Er is geen wedstrijd en geen druk. Haal je het net niet? Dan weet je precies waar je staat.",
    "Snelle stukjes het liefst op gras of een zacht pad, dat is fijner voor je knieën.",
  ]},
  { icon: "🦵", title: "Groeiende knieën, luister ernaar", items: [
    "Je zit in de groei, en dan zijn knieën gevoeliger. Dat is normaal en gaat over.",
    "Wat zeurderig na een training is oké. Scherpe pijn, of pijn tijdens het lopen, is een stopteken.",
    "Twee keer op rij pijn? Sla de week over of loop alleen heel rustig, en zeg het tegen Coach Bart.",
    "Zoek zachte ondergrond: gras, een parkpad of bospad is veel vriendelijker dan stoeptegels.",
    "Elke vierde week is expres lichter (in je winterblok week 15, 19 en 23). Die weken zijn geen luiheid maar onderhoud.",
    "Blijft het aanhouden? Even langs de huisarts of een fysio. Dat is gewoon slim.",
  ]},
  { icon: "⏱️", title: "Zo loop je een goede tijdrit", items: [
    "Start rustiger dan je wilt. Bijna iedereen begint te hard en loopt daardoor langzamer.",
    "Verdeel je krachten: de tweede helft mag sneller zijn dan de eerste, andersom is zonde.",
    "Kies een vlakke, bekende route zonder stoplichten.",
    "Vul je tijd daarna in de app in, dan stelt Coach Bart je tempo's bij op wat je echt kunt.",
    "Een tijdrit is een meting, geen examen. Je kunt hem niet verliezen.",
  ]},
  { icon: "🔥", title: "Warming-up en cooling-down", items: [
    "Begin elke training met 5 minuten heel rustig lopen. Koude benen zijn stijve benen.",
    "Voor een vlotte training: daarna een paar keer kort versnellen om je benen wakker te maken.",
    "Na afloop 5 minuten uitlopen en even rekken, vooral je kuiten en bovenbenen.",
    "In de winter is dit belangrijker dan in de zomer, neem er echt de tijd voor.",
  ]},
  { icon: "🥤", title: "Eten en drinken", items: [
    "Loop niet met een lege maag. Een boterham of banaan een uurtje vooraf is prima.",
    "Drink gewoon water over de dag. Onder een uur hoef je onderweg niets mee.",
    "Vanaf 8 km mag je wat water meenemen, zeker als het warm is.",
    "Eet na een lange loop binnen een uur iets. Brood, yoghurt, fruit, wat je fijn vindt.",
    "Je zit in de groei: goed en genoeg eten maakt je sterker, niet langzamer.",
  ]},
  { icon: "🌙", title: "Donker en koud lopen", items: [
    "Dit blok loopt tot half december, dus je loopt straks vaak in het donker.",
    "Draag iets fels of reflecterends, dan zien auto's je goed.",
    "Kleed je in laagjes en start liever een tikje kouder. Na 10 minuten warm je flink op.",
    "Loop een bekende, verlichte route en laat thuis weten waar je bent.",
    "Gladde stoep of ijzel? Niet lopen. Verzet de training gewoon.",
  ]},
  { icon: "😴", title: "Plezier, rust en groei", items: [
    "Twee keer per week is genoeg voor deze doelen. Meer is op jouw leeftijd niet beter.",
    "Slaap is je beste hersteldrankje. Acht tot tien uur is echt geen luxe.",
    "Een week overslaan door school, ziekte of een uitje? Geen ramp, pak de draad gewoon weer op.",
    "Komt een hele week niet uit? Gebruik de knop bij het schema om alles een week op te schuiven.",
    "Als het geen plezier meer is, zeg het. Dan passen we het aan. Dat is belangrijker dan elk doel.",
  ]},
];

const BADGES = [
  { id: "first",   icon: "👟", name: "Weer begonnen",   desc: "1 training afgevinkt",   test: (s) => s.done >= 1 },
  { id: "week",    icon: "✅", name: "Week compleet",   desc: "Een hele week afgerond", test: (s) => s.fullWeeks >= 1 },
  { id: "streak",  icon: "🔥", name: "Drie weken vol",  desc: "Reeks van 6 trainingen", test: (s) => s.streak >= 6 },
  { id: "zeven",   icon: "🧭", name: "Zeven",           desc: "7 km in één training",   test: (s) => s.maxDist >= 7 },
  { id: "snel",    icon: "⏱️", name: "Onder de 6",      desc: "Tempo onder 6:00/km",    test: (s) => s.bestPace > 0 && s.bestPace <= 360 },
  { id: "half",    icon: "⚡", name: "Halverwege",      desc: "50% van je schema",      test: (s) => s.done >= s.total / 2 },
  { id: "vijftig", icon: "💯", name: "Vijftig km",      desc: "50 km totaal gelopen",   test: (s) => s.km >= 50 },
  { id: "acht",    icon: "🏔️", name: "Acht",            desc: "8 km in één training",   test: (s) => s.maxDist >= 8 },
  { id: "honderd", icon: "🚀", name: "Honderd km",      desc: "100 km totaal gelopen",  test: (s) => s.km >= 100 },
  { id: "tien",    icon: "🔟", name: "Dubbele cijfers", desc: "10 km in één training",  test: (s) => s.maxDist >= 10 },
  { id: "zhn",     icon: "🌙", name: "Zevenheuvelennacht", desc: "7 km wedstrijd gelopen", test: (s) => s.zhnDone },
  { id: "finish",  icon: "🏁", name: "De 10 km",        desc: "Je finale voltooid",     test: (s) => s.finaleDone },
  { id: "winter",  icon: "❄️", name: "Winterloper",     desc: "5 km testloop gelopen",  test: (s) => s.raceDone },
];

/* ================================================================== *
 *  State
 * ================================================================== */
const LEGACY_KEYS = CONFIG.legacyKeys || [];

function leesSleutel(k) {
  try { const v = JSON.parse(localStorage.getItem(k)); return v && typeof v === "object" ? v : null; }
  catch { return null; }
}
function aantalSessies(o) { return o ? Object.keys(o).filter((k) => /^w\d+-/.test(k)).length : 0; }
function samenvoegen(hoofd, extra) { return { ...extra, ...hoofd }; }

/* Voortgang laden. Stond er iets onder een oudere opslagsleutel, dan nemen we
   dat over: zo raakt niemand zijn afgevinkte trainingen kwijt als de sleutel
   ooit verandert of als de telefoon kort een oudere versie van de app serveert. */
function loadLog() {
  let uit = leesSleutel(STORE_KEY) || {};
  const eigen = aantalSessies(uit);
  LEGACY_KEYS.forEach((k) => {
    const oud = leesSleutel(k);
    if (aantalSessies(oud)) uit = samenvoegen(uit, oud);
  });
  if (aantalSessies(uit) > eigen) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(uit)); } catch {}
  }
  return uit;
}
function saveLog() {
  log.__saved = Date.now();
  try { localStorage.setItem(STORE_KEY, JSON.stringify(log)); } catch {}
  idbZet(log);
  renderLaatstOpgeslagen();
}

/* ----- Tweede back-up in IndexedDB ---------------------------------- *
 *  localStorage kan door de browser worden opgeruimd. Elke opslag gaat
 *  daarom ook naar IndexedDB; bij opstarten halen we terug wat vollediger is.
 * -------------------------------------------------------------------- */
const IDB_NAAM = "bartlopen-runcoach", IDB_STORE = "logs";
function idbOpen() {
  return new Promise((ok, nee) => {
    if (!window.indexedDB) return nee(new Error("geen indexedDB"));
    const r = indexedDB.open(IDB_NAAM, 1);
    r.onupgradeneeded = () => {
      if (!r.result.objectStoreNames.contains(IDB_STORE)) r.result.createObjectStore(IDB_STORE);
    };
    r.onsuccess = () => ok(r.result);
    r.onerror = () => nee(r.error);
  });
}
async function idbZet(data) {
  try {
    const db = await idbOpen();
    await new Promise((ok, nee) => {
      const t = db.transaction(IDB_STORE, "readwrite");
      t.objectStore(IDB_STORE).put(JSON.parse(JSON.stringify(data)), STORE_KEY);
      t.oncomplete = ok; t.onerror = () => nee(t.error);
    });
  } catch {}
}
async function idbHaal() {
  try {
    const db = await idbOpen();
    return await new Promise((ok, nee) => {
      const t = db.transaction(IDB_STORE, "readonly");
      const q = t.objectStore(IDB_STORE).get(STORE_KEY);
      q.onsuccess = () => ok(q.result || null);
      q.onerror = () => nee(q.error);
    });
  } catch { return null; }
}
function herstelUitBackup() {
  return idbHaal().then((kopie) => {
    if (!kopie) { idbZet(log); return false; }
    if (aantalSessies(kopie) > aantalSessies(log)) {
      log = samenvoegen(log, kopie);
      saveLog(); renderAll();
      toast("Je voortgang is teruggehaald 🔄");
      return true;
    }
    idbZet(log);
    return false;
  }).catch(() => false);
}
function renderLaatstOpgeslagen() {
  const el = document.getElementById("lastSaved");
  if (!el) return;
  const t = log.__saved;
  if (!t) { el.textContent = ""; return; }
  const d = new Date(t), pad = (n) => String(n).padStart(2, "0");
  el.textContent = `Laatst opgeslagen: ${d.getDate()}-${pad(d.getMonth() + 1)} om ${pad(d.getHours())}:${pad(d.getMinutes())} · ${aantalSessies(log)} trainingen ingevuld`;
}
let log = loadLog();

const sid = (week, day) => `w${week}-${day}`;
const flatSessions = PLAN.flatMap((w) => w.sessions.map((s) => ({ ...s, week: w.week })));
const totalSessions = flatSessions.length;
const LAST_SESSION = flatSessions[flatSessions.length - 1];
/* Vaste ankers, zodat een behaalde badge niet verschuift als er weken bijkomen. */
const ZHN_SESSION = { week: 9, day: "za" };     /* Zevenheuvelennacht 7 km, 14 nov */
const FINALE_SESSION = { week: 14, day: "za" }; /* 10 km finale, 19 dec */
const DAY_OFFSET = { ma: 0, di: 1, wo: 2, do: 3, vr: 4, za: 5, zo: 6, d1: 0, d2: 2, d3: 4, d4: 6 };

const escapeHtml = (value = "") => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#039;");

function dateAtDay(dayIndex) {
  const date = new Date(schedStartMs());
  date.setDate(date.getDate() + dayIndex);
  date.setHours(12, 0, 0, 0);
  return date;
}

function sessionDate(week, day) {
  return dateAtDay((week - 1) * 7 + (DAY_OFFSET[day] ?? 0));
}

function isoDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function planningEntries() {
  return Array.isArray(log.__planning) ? log.__planning : [];
}

function planningForWeek(week) {
  const start = isoDate(dateAtDay((week - 1) * 7));
  const end = isoDate(dateAtDay((week - 1) * 7 + 6));
  return planningEntries().filter((entry) => entry.start <= end && (entry.end || entry.start) >= start);
}

function parseTime(str) {
  if (!str) return null;
  const parts = String(str).split(":").map((p) => parseInt(p, 10));
  if (parts.some((n) => Number.isNaN(n))) return null;
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return parts[0] * 60;
}

function durationParts(str) {
  const total = parseTime(str) || 0;
  return { minutes: Math.floor(total / 60), seconds: total % 60 };
}

function durationValue(minutes, seconds) {
  const m = Math.max(0, parseInt(minutes, 10) || 0);
  const s = Math.min(59, Math.max(0, parseInt(seconds, 10) || 0));
  return `${m}:${String(s).padStart(2, "0")}`;
}
function paceSeconds(distance, timeStr) {
  const d = parseFloat(String(distance).replace(",", "."));
  const sec = parseTime(timeStr);
  if (!d || !sec) return null;
  return sec / d;
}
function fmtPace(perKm) {
  if (!perKm) return null;
  const m = Math.floor(perKm / 60);
  const s = Math.round(perKm % 60);
  return `${m}:${String(s).padStart(2, "0")} /km`;
}

/* Afgeleide statistieken uit de log */
function computeStats() {
  let done = 0, km = 0, maxDist = 0, maxTime = 0, bestPace = 0, secs = 0, raceDone = false, testDone = false;
  flatSessions.forEach((s) => {
    const e = log[sid(s.week, s.day)];
    if (!e || !e.done) return;
    done++;
    const d = parseFloat(String(e.distance || "").replace(",", ".")) || 0;
    km += d;
    if (d > maxDist) maxDist = d;
    const t = parseTime(e.time) || 0;
    secs += t;
    secs += t;
    if (t > maxTime) maxTime = t;
    const p = paceSeconds(e.distance, e.time);
    if (p && (bestPace === 0 || p < bestPace)) bestPace = p;
    if (s.week === LAST_SESSION.week && s.day === LAST_SESSION.day) raceDone = true;
    if (s.test) testDone = true;
  });
  let streak = 0, run = 0;
  flatSessions.forEach((s) => {
    const e = log[sid(s.week, s.day)];
    if (e && e.done) { run++; streak = Math.max(streak, run); } else run = 0;
  });
  let fullWeeks = 0;
  PLAN.forEach((w) => {
    if (w.sessions.every((s) => log[sid(w.week, s.day)]?.done)) fullWeeks++;
  });
  const klaar = (a) => !!log[sid(a.week, a.day)]?.done;
  const zhnDone = klaar(ZHN_SESSION), finaleDone = klaar(FINALE_SESSION);
  return { done, total: totalSessions, km, maxDist, maxTime, bestPace, secs, raceDone, testDone, zhnDone, finaleDone, streak, fullWeeks };
}

function currentWeek() {
  const diff = Math.floor((Date.now() - schedStartMs()) / (7 * 864e5));
  /* Uit PLAN afleiden, niet uit TOTAL_WEEKS: anders blijft de huidige week
     hangen op de oude laatste week zodra er weken bijkomen. */
  return Math.min(PLAN[PLAN.length - 1].week, Math.max(1, diff + 1));
}

/* ================================================================== *
 *  Rendering
 * ================================================================== */
const $ = (id) => document.getElementById(id);

function animateCount(el, to, suffix = "") {
  const dur = 700, t0 = performance.now();
  const dec = to % 1 !== 0;
  function step(t) {
    const k = Math.min(1, (t - t0) / dur);
    const v = to * (1 - Math.pow(1 - k, 3));
    el.textContent = (dec ? v.toFixed(1).replace(".", ",") : Math.round(v)) + suffix;
    if (k < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function renderHero(stats) {
  $("runnerName").textContent = RUNNER;
  $("goalText").textContent = GOAL;
  const pct = Math.round((stats.done / stats.total) * 100);
  $("ringPct").textContent = `${pct}%`;
  const r = 52, c = 2 * Math.PI * r;
  const fg = $("ringFg");
  fg.style.strokeDasharray = c;
  fg.style.strokeDashoffset = c;
  requestAnimationFrame(() => { fg.style.strokeDashoffset = c * (1 - pct / 100); });
  const mottos = CONFIG.mottos || ["Zet 'm op, strijder!", "Lekker bezig, strijder!", "Je bouwt 'm rustig op, strijder.", "Halverwege, knap volgehouden! ⚡", "Bijna race-klaar, strijder!", "Finisher! Wat een prestatie, strijder. 🏅"];
  $("heroMotto").textContent =
    stats.raceDone ? mottos[5] : pct >= 80 ? mottos[4] : pct >= 50 ? mottos[3] : pct >= 20 ? mottos[2] : pct > 0 ? mottos[1] : mottos[0];
  renderCountdown();
  renderSubgoal();
}

function raceTarget() {
  /* Het eerstvolgende doel dat nog moet komen. Gelopen = datum voorbij óf afgevinkt. */
  const vandaag = new Date().setHours(0, 0, 0, 0);
  /* Via dateAtDay rekenen, niet met rauwe milliseconden: anders schuift alles
     een dag op zodra de zomertijd ingaat of eindigt. */
  const datumVan = (w) => {
    const d = w.sessions[w.sessions.length - 1].day;
    return dateAtDay((w.week - 1) * 7 + (DAY_OFFSET[d] ?? 6)).setHours(0, 0, 0, 0);
  };
  const doelen = PLAN.filter((w) => w.race || w.finish || w.tuneup);
  const gelopen = (w) => {
    const d = w.sessions[w.sessions.length - 1].day;
    return datumVan(w) < vandaag || !!log[sid(w.week, d)]?.done;
  };
  const volgende = doelen.find((w) => !gelopen(w));
  const rw = volgende || doelen[doelen.length - 1] || PLAN[PLAN.length - 1];
  const rs = rw.sessions[rw.sessions.length - 1];
  return { rw, rs, date: new Date(datumVan(rw)), allesGelopen: !volgende };
}

function raceInfo() {
  const { rs, allesGelopen, date } = raceTarget();
  const days = Math.round((new Date(date).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 864e5);
  return { days: allesGelopen ? -1 : days, name: rs.title.replace(/^[^\p{L}\d]+/u, "").trim() };
}

const NL_DAG = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];
const NL_MAAND = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];
function renderSubgoal() {
  const el = document.querySelector(".hero-subgoal");
  if (!el) return;
  const { rw, rs, date, allesGelopen } = raceTarget();
  const voorbij = allesGelopen || new Date(date).setHours(12, 0, 0, 0) < new Date().setHours(0, 0, 0, 0);
  const soort = rs.kind === "Testloop" ? "Testloop" : rw.finish ? "Finale" : rw.race ? "Doelrace" : "Tussendoel";
  const kop = `${voorbij ? "🎉 Gelopen" : "🏁 " + soort} · ${NL_DAG[new Date(date).getDay()]} ${new Date(date).getDate()} ${NL_MAAND[new Date(date).getMonth()]}`;
  el.innerHTML = `<span>${kop}</span><strong>${rw.raceSub || rs.title.replace(/^[^\p{L}\d]+/u, "").trim()}</strong>`;
}

function renderCountdown() {
  const motto = $("heroMotto");
  if (!motto) return;
  let el = $("raceCountdown");
  if (!el) {
    el = document.createElement("p");
    el.id = "raceCountdown";
    el.className = "hero-countdown";
    motto.after(el);
  }
  const { days, name } = raceInfo();
  const wks = Math.round(days / 7), mon = Math.round(days / 30);
  el.textContent =
    days > 180 ? `🗓️ jouw grote doel: over ~${mon} maanden · ${name}` :
    days > 14 ? `🗓️ nog ${wks} weken tot je ${name}` :
    days > 1 ? `🗓️ nog ${days} dagen tot je ${name}` :
    days === 1 ? `🗓️ morgen is het zover: ${name}!` :
    days === 0 ? `🔥 vandaag is het zover: ${name}!` :
    `🎉 ${name} volbracht, chapeau!`;
}

function renderStats(stats) {
  animateCount($("statDone"), stats.done);
  animateCount($("statKm"), Math.round(stats.km * 10) / 10, " km");
  animateCount($("statStreak"), stats.streak);
  const cw = currentWeek();
  const wk = PLAN.find((w) => w.week === cw);
  const wkDone = wk.sessions.filter((s) => log[sid(cw, s.day)]?.done).length;
  $("statWeek").textContent = `${wkDone}/${wk.sessions.length}`;
}

function renderNextUp() {
  const cw = currentWeek();
  const next =
    flatSessions.find((s) => s.week >= cw && !log[sid(s.week, s.day)]?.done) ||
    flatSessions.find((s) => !log[sid(s.week, s.day)]?.done);
  const box = $("nextUp");
  if (!next) {
    box.innerHTML = `<div class="nextup-card done"><span class="nextup-eyebrow">🏅 Schema compleet</span><strong>Alles afgevinkt, chapeau, ${RUNNER}!</strong></div>`;
    return;
  }
  const z = zoneByKey[next.zone];
  box.innerHTML = `
    <button class="nextup-card zone-${next.zone}" data-week="${next.week}" data-day="${next.day}">
      <span class="nextup-eyebrow">Volgende training · week ${next.week} · ${next.dayLabel}</span>
      <strong>${next.title}</strong>
      <span class="nextup-meta">${nlNum(next[UNIT])} ${UNIT_LABEL} · ${z.name}</span>
      <span class="nextup-go">Openen ›</span>
    </button>`;
  box.querySelector(".nextup-card").addEventListener("click", () => openDetail(next.week, next.day));
}

const PLANNING_META = {
  race: {
    icon: "🏁", label: "Tussentijdse race",
    advice: "Laat deze race je lange training vervangen. Houd de training ervoor rustig en plan daarna minimaal één hersteldag.",
  },
  vacation: {
    icon: "🌴", label: "Vakantie",
    advice: "Gemiste trainingen hoef je niet in te halen. Pak bij thuiskomst de eerstvolgende rustige training op.",
  },
  rest: {
    icon: "🩹", label: "Rust / blessure",
    advice: "Herstel gaat voor het schema. Hervat pas pijnvrij en bouw de eerste week extra rustig op.",
  },
};

function formatPlanDate(value) {
  if (!value) return "";
  const date = new Date(`${value}T12:00:00`);
  return date.toLocaleDateString("nl-NL", { day: "numeric", month: "short", year: "numeric" });
}

function renderPlanning() {
  const list = $("planningList");
  if (!list) return;
  const entries = [...planningEntries()].sort((a, b) => a.start.localeCompare(b.start));
  if (!entries.length) {
    list.innerHTML = `<div class="planning-empty"><span>🗓️</span><p>Nog niets gepland. Voeg een vakantie of oefenwedstrijd toe zodra je die weet.</p></div>`;
    return;
  }
  list.innerHTML = entries.map((entry) => {
    const meta = PLANNING_META[entry.type] || PLANNING_META.rest;
    const period = entry.end && entry.end !== entry.start
      ? `${formatPlanDate(entry.start)} – ${formatPlanDate(entry.end)}`
      : formatPlanDate(entry.start);
    return `<article class="planning-item plan-${entry.type}">
      <span class="planning-icon">${meta.icon}</span>
      <div class="planning-copy">
        <span class="planning-type">${meta.label} · ${period}</span>
        <strong>${escapeHtml(entry.title)}</strong>
        ${entry.note ? `<p>${escapeHtml(entry.note)}</p>` : ""}
        <p class="planning-advice"><b>Coachadvies:</b> ${meta.advice}</p>
      </div>
      <button class="planning-remove" type="button" data-plan-id="${escapeHtml(entry.id)}" aria-label="${escapeHtml(entry.title)} verwijderen">×</button>
    </article>`;
  }).join("");
  list.querySelectorAll(".planning-remove").forEach((button) => {
    button.addEventListener("click", () => {
      log.__planning = planningEntries().filter((entry) => entry.id !== button.dataset.planId);
      saveLog();
      renderAll();
      toast("Uit je planning verwijderd");
    });
  });
}

function renderZones() {
  $("zonesList").innerHTML = ZONES.map((z) => `
    <div class="zone-row zone-${z.key}">
      <span class="zone-dot"></span>
      <div class="zone-main"><strong>${z.name}</strong><span>${z.info}</span></div>
      <span class="zone-pace">${z.pace}${ZONE_SUFFIX ? `<small>${ZONE_SUFFIX}</small>` : ""}</span>
    </div>`).join("");
}

function renderChart() {
  const volumeSub = document.querySelector("#volumeChart")?.closest(".panel")?.querySelector(".panel-sub");
  if (volumeSub) volumeSub.textContent = `${(typeof UNIT !== "undefined" ? UNIT : "min") === "min" ? "minuten" : "kilometers"} · gepland · gedaan`;
  const cwBar = currentWeek();
  const max = Math.max(...PLAN.map((w) => w.sessions.reduce((n, s) => n + s[UNIT], 0)));
  $("volumeChart").innerHTML = PLAN.map((w) => {
    const planned = w.sessions.reduce((n, s) => n + s[UNIT], 0);
    const doneMin = w.sessions.reduce((n, s) => n + (log[sid(w.week, s.day)]?.done ? s[UNIT] : 0), 0);
    const h = Math.round((planned / max) * 100);
    const fill = planned ? Math.round((doneMin / planned) * 100) : 0;
    const cls = ((w.race || w.tuneup || w.finish) ? "is-race" : w.recovery ? "is-rest" : "") + (w.week === cwBar ? " is-now" : "");
    return `
      <div class="bar ${cls}" title="Week ${w.week}: ${nlNum(Math.round(planned * 10) / 10)} ${UNIT_LABEL} gepland">
        <div class="bar-track" style="height:${h}%">
          <div class="bar-fill" style="height:${fill}%"></div>
        </div>
        <span class="bar-x">${w.week}</span>
      </div>`;
  }).join("");
}

function tagOf(w) {
  if (w.finish) return `<span class="week-tag tag-race">Finale</span>`;
  if (w.race) return `<span class="week-tag tag-race">Raceweek</span>`;
  if (w.tuneup) return `<span class="week-tag tag-tuneup">${w.tuneupTag || "Wedstrijd"}</span>`;
  if (w.recovery) return `<span class="week-tag tag-rest">Herstel</span>`;
  if (w.taper) return `<span class="week-tag tag-taper">Taper</span>`;
  return "";
}

function renderWeeks() {
  const cw = currentWeek();
  const todayIso = isoDate(new Date());
  let html = "", lastPhase = "";
  PLAN.forEach((w, i) => {
    if (w.phase !== lastPhase) { html += `<h4 class="sub-phase reveal">${w.phase}</h4>`; lastPhase = w.phase; }
    const sess = w.sessions.map((s) => {
      const e = log[sid(w.week, s.day)] || {};
      const z = zoneByKey[s.zone];
      const pace = fmtPace(paceSeconds(e.distance, e.time));
      const bits = [];
      if (e.distance) bits.push(`${e.distance} km`);
      if (pace) bits.push(pace);
      if (e.hr) bits.push(`${e.hr} bpm`);
      const logged = bits.length ? `<span class="session-logged">📊 ${bits.join(" · ")}</span>` : "";
      const lastDay = w.sessions[w.sessions.length - 1].day;
      const isRaceSession = (w.race || w.tuneup || w.finish) && s.day === lastDay;
      const isToday = isoDate(sessionDate(w.week, s.day)) === todayIso;
      const raceKicker = isRaceSession
        ? `<span class="session-race-kicker">${w.raceLabel || (w.race ? "🏅 Doelrace" : w.tuneup ? "🏁 Wedstrijd" : "🏁 Finale")}</span>`
        : "";
      return `
        <button class="session zone-${s.zone} ${isRaceSession ? "is-race-session" : ""} ${e.done ? "is-done" : ""} ${isToday ? "is-today" : ""}" data-week="${w.week}" data-day="${s.day}">
          <span class="session-day">${isRaceSession ? "<small>🏁</small>" : ""}${s.dayLabel.slice(0, 2)}</span>
          <span class="session-body">
            ${raceKicker}
            <span class="session-title">${s.title}${isToday ? ' <span class="today-badge">Vandaag</span>' : ""}</span>
            <span class="session-meta">${nlNum(s[UNIT])} ${UNIT_LABEL} · ${s.kind}</span>
            ${logged}
          </span>
          <span class="session-check">${e.done ? "✓" : ""}</span>
        </button>`;
    }).join("");
    const weekPlans = planningForWeek(w.week);
    const planStrip = weekPlans.length ? `<div class="week-planning">${weekPlans.map((entry) => {
      const meta = PLANNING_META[entry.type] || PLANNING_META.rest;
      return `<span>${meta.icon} ${escapeHtml(entry.title)}</span>`;
    }).join("")}</div>` : "";
    html += `
      <article class="week-card reveal ${w.tuneup ? "is-tuneup-week" : ""} ${w.race ? "is-goal-race-week" : ""} ${w.week === cw ? "is-current" : ""} ${w.week < cw ? (w.sessions.every((x) => log[sid(w.week, x.day)]?.done) ? "is-complete" : "is-missed") : ""}" style="--i:${i % 4}">
        <header class="week-head">
          <div><span class="week-no">Week ${w.week}</span><span class="week-dates">${weekDateLabel(w)}</span></div>
          ${w.week === cw ? `<span class="week-tag tag-now">Nu</span>` : w.week < cw ? (w.sessions.every((x) => log[sid(w.week, x.day)]?.done) ? `<span class="week-tag tag-done">✓ af</span>` : `<span class="week-tag tag-missed">gemist</span>`) : tagOf(w)}
        </header>
        ${planStrip}
        <div class="session-list">${sess}</div>
      </article>`;
  });
  $("weeksList").innerHTML = html;
  /* Koppen altijd kloppend met het schema */
  const schemaKop = [...document.querySelectorAll(".phase-head")].find((e) => /Het schema/.test(e.textContent));
  if (schemaKop) schemaKop.textContent = `Het schema · ${PLAN.length} weken`;
  $("weeksList").querySelectorAll(".session").forEach((b) =>
    b.addEventListener("click", () => openDetail(+b.dataset.week, b.dataset.day)));
  observeReveals();
}

function renderBadges(stats) {
  $("badgeGrid").innerHTML = BADGES.map((b) => {
    const got = b.test(stats);
    return `
      <div class="badge ${got ? "got" : "locked"}" title="${b.desc}">
        <span class="badge-icon">${got ? b.icon : "🔒"}</span>
        <strong>${b.name}</strong>
        <span class="badge-desc">${b.desc}</span>
      </div>`;
  }).join("");
}

function renderInfo() {
  /* Open kaarten blijven open als de lijst opnieuw wordt getekend. */
  const open = new Set([...document.querySelectorAll("#infoList details[open]")].map((d) => d.dataset.i));
  const eerste = !document.querySelector("#infoList details");
  $("infoList").innerHTML = INFO.map((c, i) => `
    <details class="info-card" data-i="${i}" ${(eerste && i === 0) || open.has(String(i)) ? "open" : ""}>
      <summary><span class="info-icon">${c.icon}</span><span class="info-title">${c.title}</span></summary>
      <ul>${c.items.map((t) => `<li>${t}</li>`).join("")}</ul>
    </details>`).join("");
}

/* ----- Snelknop: gelijk naar je trainingen ------------------------------ */
function renderNaarTrainingen() {
  const hero = document.querySelector("#listView .hero");
  if (!hero) return;
  let btn = document.getElementById("naarTrainingen");
  if (!btn) {
    btn = document.createElement("button");
    btn.id = "naarTrainingen";
    btn.type = "button";
    btn.className = "naar-trainingen";
    btn.addEventListener("click", naarTrainingen);
    hero.insertAdjacentElement("afterend", btn);
  }
  const cw = currentWeek();
  const laatste = PLAN[PLAN.length - 1].week;
  const volgende = flatSessions.find((s) => s.week >= cw && !log[sid(s.week, s.day)]?.done);
  const sub = volgende
    ? `Week ${cw} van ${laatste} · volgende: ${volgende.title.replace(/^[^\p{L}\d]+/u, "").trim()}`
    : `Week ${cw} van ${laatste} · bekijk je schema`;
  const emoji = (typeof CONFIG !== "undefined" && CONFIG.footEmoji) || "🏃";
  btn.setAttribute("aria-label", `Gelijk naar je trainingen. ${sub}`);
  btn.innerHTML = `<span class="nt-icoon" aria-hidden="true">${emoji}</span>` +
    `<span class="nt-tekst"><strong>Gelijk naar je trainingen</strong><small>${escapeHtml(sub)}</small></span>` +
    `<span class="nt-pijl" aria-hidden="true">↓</span>`;
}
function naarTrainingen() {
  const doel = document.querySelector(".week-card.is-current") || document.querySelector(".weeks");
  if (!doel) return;
  doel.classList.add("in");
  const bar = document.querySelector(".topbar");
  const y = doel.getBoundingClientRect().top + window.scrollY - (bar ? bar.offsetHeight : 0) - 8;
  window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
}

function addJumpButton() {
  const head = document.querySelector(".weeks .phase-head");
  if (!head || document.getElementById("jumpNow")) return;
  const btn = document.createElement("button");
  btn.id = "jumpNow";
  btn.type = "button";
  btn.className = "jump-now";
  btn.textContent = "Naar deze week ↓";
  btn.addEventListener("click", () =>
    document.querySelector(".week-card.is-current")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  head.insertAdjacentElement("afterend", btn);
}

/* ----- Extra's: begroeting, records, consistentie ------------------- */
function greetingWord() {
  const h = new Date().getHours();
  return h < 6 ? "Goedenacht" : h < 12 ? "Goedemorgen" : h < 18 ? "Goedemiddag" : "Goedenavond";
}
function renderGreeting() {
  const copy = document.querySelector(".hero-copy");
  if (!copy) return;
  let el = document.getElementById("heroGreeting");
  if (!el) {
    el = document.createElement("p");
    el.id = "heroGreeting";
    el.className = "hero-greeting";
    copy.insertBefore(el, copy.firstChild);
  }
  el.textContent = `${greetingWord()}, ${RUNNER.split(" ")[0]} 👋`;
}
function renderRecords(stats) {
  const anchor = document.querySelector(".weeks");
  if (!anchor) return;
  let sec = document.getElementById("recordsPanel");
  if (!sec) {
    sec = document.createElement("section");
    sec.id = "recordsPanel";
    sec.className = "panel reveal";
    anchor.parentNode.insertBefore(sec, anchor);
  }
  const pace = fmtPace(stats.bestPace);
  const longest = UNIT === "min"
    ? (stats.maxTime ? `${Math.round(stats.maxTime / 60)} min` : "–")
    : (stats.maxDist ? `${nlNum(stats.maxDist)} km` : "–");
  const totaalMin = stats.secs ? `${Math.round(stats.secs / 60)} min` : "–";
  const rows = UNIT === "min"
    ? [
        stats.bestPace ? ["⚡ Snelste tempo", pace] : ["✅ Trainingen gedaan", String(stats.done)],
        ["⏱️ Langste loop", longest],
        ["📊 Totaal gelopen", totaalMin],
        ["🔥 Langste reeks", String(stats.streak)],
      ]
    : [
        ["⚡ Snelste tempo", pace || "–"],
        ["🏔️ Verste loop", longest],
        ["📊 Totaal gelopen", `${nlNum(Math.round(stats.km * 10) / 10)} km`],
        ["🔥 Langste reeks", String(stats.streak)],
      ];
  sec.innerHTML = `<h3 class="panel-head">Jouw records</h3>
    <div class="records">${rows.map(([l, v]) =>
      `<div class="record"><span class="record-val">${v}</span><span class="record-label">${l}</span></div>`).join("")}</div>`;
}
function renderConsistency() {
  const grid = document.querySelector(".stats-grid");
  if (!grid) return;
  let sec = document.getElementById("consistencyStrip");
  if (!sec) {
    sec = document.createElement("section");
    sec.id = "consistencyStrip";
    sec.className = "panel consistency-panel reveal";
    grid.parentNode.insertBefore(sec, grid.nextSibling);
  }
  const todayIso = isoDate(new Date());
  const cw = currentWeek();
  let done = 0, total = 0;
  const cols = PLAN.map((w) => {
    const cells = w.sessions.map((s) => {
      const e = log[sid(w.week, s.day)] || {};
      const dIso = isoDate(sessionDate(w.week, s.day));
      total++;
      if (e.done) done++;
      const cls = e.done ? "is-done" : dIso < todayIso ? "is-missed" : "is-todo";
      return `<span class="ccell ${cls}${dIso === todayIso ? " is-today" : ""}" title="Week ${w.week} \u00b7 ${s.dayLabel}"></span>`;
    }).join("");
    return `<div class="cweek${w.week === cw ? " is-current" : ""}"><div class="ccells">${cells}</div><span class="cweek-no">${w.week}</span></div>`;
  }).join("");
  const pct = total ? Math.round((done / total) * 100) : 0;
  sec.innerHTML = `
    <h3 class="panel-head">Consistentie <span class="panel-sub">elk blokje is een training</span></h3>
    <div class="cweeks">${cols}</div>
    <div class="cons-foot">
      <div class="cons-legend"><span><i class="ck ck-done"></i>afgerond</span><span><i class="ck ck-missed"></i>gemist</span><span><i class="ck ck-todo"></i>komt nog</span></div>
      <span class="cons-score"><strong>${done}/${total}</strong> gedaan \u00b7 ${pct}%</span>
    </div>`;
}

/* ----- Schema opschuiven (drukke week) ------------------------------ */
const NL_MND = ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];
function weekOffset() { return (log && log.__weekOffset) || 0; }
function schedStartMs() { return START_DATE.getTime() + weekOffset() * 7 * 864e5; }
function weekDateLabel(w) {
  if (!weekOffset()) return w.dates;
  const mon = dateAtDay((w.week - 1) * 7), sun = dateAtDay((w.week - 1) * 7 + 6);
  return `${mon.getDate()} ${NL_MND[mon.getMonth()]}–${sun.getDate()} ${NL_MND[sun.getMonth()]}`;
}
function renderShiftControl() {
  const head = document.querySelector(".weeks .phase-head");
  if (!head) return;
  let el = document.getElementById("shiftControl");
  if (!el) {
    el = document.createElement("div");
    el.id = "shiftControl";
    el.className = "shift-control reveal";
    head.insertAdjacentElement("afterend", el);
  }
  const off = weekOffset();
  const wk = (n) => `${n} week${n > 1 ? "en" : ""}`;
  el.innerHTML = off > 0
    ? `<div class="shift-copy"><strong>Schema ${wk(off)} opgeschoven</strong><span>Je hele schema loopt nu ${wk(off)} langer. Niks staat op gemist.</span></div><div class="shift-btns"><button id="shiftMore" type="button">Nog een week</button><button id="shiftReset" type="button" class="ghost">Ongedaan maken</button></div>`
    : `<div class="shift-copy"><strong>Drukke week gehad?</strong><span>Schuif je hele schema een week op, dan raak je niks kwijt.</span></div><div class="shift-btns"><button id="shiftMore" type="button">Schuif 1 week op ↦</button></div>`;
  el.querySelector("#shiftMore").addEventListener("click", () => {
    if (!confirm("Je hele schema een week opschuiven?\n\nAlle trainingen schuiven mee. Je kunt dit altijd terugzetten.")) return;
    log.__weekOffset = weekOffset() + 1; saveLog(); renderAll();
    toast("Schema een week opgeschoven 📅");
  });
  const rs = el.querySelector("#shiftReset");
  if (rs) rs.addEventListener("click", () => {
    log.__weekOffset = 0; saveLog(); renderAll();
    toast("Opschuiven ongedaan gemaakt");
  });

  /* Duidelijke melding bovenaan: een per ongeluk verschoven schema moet je
     meteen zien, niet pas als je ver naar beneden scrollt. */
  const hero = document.querySelector(".hero");
  let notice = document.getElementById("shiftNotice");
  if (off > 0 && hero) {
    if (!notice) {
      notice = document.createElement("div");
      notice.id = "shiftNotice";
      notice.className = "shift-notice";
      hero.insertAdjacentElement("afterend", notice);
    }
    notice.innerHTML = `<div class="shift-copy"><strong>\u{1F4C5} Je schema staat ${wk(off)} opgeschoven</strong><span>Daardoor sta je ${wk(off)} eerder in je schema dan de kalender. Klopt dat niet? Zet het gewoon terug.</span></div><div class="shift-btns"><button id="noticeReset" type="button">Zet terug</button></div>`;
    notice.querySelector("#noticeReset").addEventListener("click", () => {
      log.__weekOffset = 0; saveLog(); renderAll();
      toast("Schema teruggezet \u{1F4C5}");
    });
  } else if (notice) {
    notice.remove();
  }
}

function renderAll() {
  const stats = computeStats();
  renderHero(stats);
  renderNaarTrainingen();
  renderStats(stats);
  renderGreeting();
  renderConsistency();
  renderNextUp();
  renderPlanning();
  renderChart();
  renderZones();
  renderWeeks();
  addJumpButton();
  renderShiftControl();
  renderBadges(stats);
  renderRecords(stats);
  renderInfo();
  observeReveals();
}

/* ----- Detailweergave ------------------------------------------------ */
function openDetail(week, day) {
  const w = PLAN.find((x) => x.week === week);
  const s = w.sessions.find((x) => x.day === day);
  /* Alleen de wedstrijd zelf is een wedstrijd, niet de andere trainingen in die week. */
  const isRaceDetail = (w.race || w.tuneup || w.finish) && s.day === w.sessions[w.sessions.length - 1].day;
  const id = sid(week, day);
  const e = log[id] || {};
  const z = zoneByKey[s.zone];
  const enteredTime = durationParts(e.time);

  $("detailTitle").textContent = `Week ${week} · ${s.dayLabel}`;
  $("detailBody").innerHTML = `
    <div class="detail-hero zone-${s.zone}">
      <span class="detail-kind">${s.kind} · ${nlNum(s[UNIT])} ${UNIT_LABEL}</span>
      <h2>${s.title}</h2>
      <p class="detail-goal">${s.goal}</p>
      <span class="detail-zone">${z.name} · ${z.info}</span>
    </div>

    <div class="coach-bubble">
      <div class="coach-ava">
        <img src="${CONFIG.coachPhoto}" alt="${CONFIG.coachName}" onerror="this.style.display='none'">
        <span>${COACH_INITIAL}</span>
      </div>
      <div class="coach-text">
        <strong>${CONFIG.coachName} <span class="coach-handle">${CONFIG.coachHandle}</span></strong>
        <p>${coachLine(s.zone)}</p>
      </div>
    </div>

    <section class="detail-block why">
      <h4>${isRaceDetail ? (w.finish ? "Waarom deze mijlpaal" : "Waarom deze wedstrijd") : "Waarom deze training"}</h4>
      <p>${s.why || WHY[s.zone] || ""}</p>
    </section>

    <section class="detail-block">
      <h4>Opbouw</h4>
      <ol class="block-list">${s.blocks.map((b) => `<li>${b}</li>`).join("")}</ol>
    </section>

    <section class="detail-block">
      <h4>${isRaceDetail ? (w.finish ? "Invullen na je mijlpaal" : "Invullen na de wedstrijd") : "Invullen na de training"}</h4>
      <div class="form-grid">
        <label>Afstand (km)
          <input id="fDistance" type="text" inputmode="decimal" placeholder="bv. 6,2" value="${escapeHtml(e.distance ?? "")}">
        </label>
        <label>Tijd
          <span class="duration-input">
            <input id="fTimeMinutes" type="number" inputmode="numeric" min="0" max="999" placeholder="36" value="${enteredTime.minutes || ""}" aria-label="Minuten">
            <span>min</span>
            <input id="fTimeSeconds" type="number" inputmode="numeric" min="0" max="59" placeholder="30" value="${enteredTime.seconds || ""}" aria-label="Seconden">
            <span>sec</span>
          </span>
        </label>
        <label class="full">Gemiddeld tempo
          <output id="fPace" class="pace-out">${fmtPace(paceSeconds(e.distance, e.time)) || "–"}</output>
        </label>
        <label>Hartslag (bpm)
          <input id="fHr" type="number" inputmode="numeric" placeholder="bv. 152" value="${escapeHtml(e.hr ?? "")}">
        </label>
        <label>Gevoel / zwaarte
          <select id="fFeel">
            ${["", "1 · heel licht", "2 · licht", "3 · prima", "4 · pittig", "5 · zwaar"]
              .map((o) => `<option value="${o}" ${String(e.feel ?? "") === o ? "selected" : ""}>${o || "Kies…"}</option>`).join("")}
          </select>
        </label>
        <label class="full">Notitie
          <textarea id="fNote" rows="2" placeholder="Hoe ging het?">${escapeHtml(e.note ?? "")}</textarea>
        </label>
      </div>
    </section>

    <div class="detail-actions">
      <button id="toggleDone" class="btn-primary ${e.done ? "is-done" : ""}">${e.done ? "✓ Gedaan" : "Markeer als gedaan"}</button>
      <button id="saveSession" class="btn-ghost">Opslaan</button>
    </div>`;

  const readTime = () => {
    if (!$("fTimeMinutes").value && !$("fTimeSeconds").value) return "";
    return durationValue($("fTimeMinutes").value, $("fTimeSeconds").value);
  };
  const recalc = () => ($("fPace").textContent = fmtPace(paceSeconds($("fDistance").value, readTime())) || "–");
  $("fDistance").addEventListener("input", recalc);
  $("fTimeMinutes").addEventListener("input", recalc);
  $("fTimeSeconds").addEventListener("input", () => {
    if (+$("fTimeSeconds").value > 59) $("fTimeSeconds").value = "59";
    recalc();
  });

  const collect = () => ({
    ...log[id],
    distance: $("fDistance").value.trim(),
    time: readTime(),
    hr: $("fHr").value.trim(),
    feel: $("fFeel").value,
    note: $("fNote").value.trim(),
  });

  $("saveSession").addEventListener("click", () => {
    log[id] = collect(); saveLog();
    toast("Opgeslagen 💾");
    closeDetail();
  });
  $("toggleDone").addEventListener("click", () => {
    const cur = collect();
    cur.done = !cur.done;
    log[id] = cur; saveLog();
    if (cur.done) {
      celebrate();
      toast(!isRaceDetail ? DONE[Math.floor(Math.random() * DONE.length)] : w.finish ? "🏁 10 km gelopen! Wat een topper, strijder!" : w.race ? "🏅 Finisher! Wat een prestatie, strijder!" : w.tuneup ? "🏁 Wedstrijd voltooid, sterk gepacet!" : DONE[Math.floor(Math.random() * DONE.length)]);
    }
    closeDetail();
  });

  showView("detail");
}

function closeDetail() { renderAll(); showView("list"); }

function showView(name) {
  const list = $("listView"), detail = $("detailView"), back = $("backButton");
  if (name === "detail") {
    list.classList.add("hidden");
    detail.classList.remove("hidden");
    requestAnimationFrame(() => detail.classList.add("is-in"));
    back.classList.remove("hidden");
    window.scrollTo(0, 0);
  } else {
    detail.classList.remove("is-in");
    back.classList.add("hidden");
    setTimeout(() => {
      detail.classList.add("hidden");
      list.classList.remove("hidden");
      window.scrollTo(0, 0);
    }, 280);
  }
}

/* ----- Invliegende beelden -------------------------------------------- */
let io, initialRevealDone = false;
function observeReveals() {
  // Na de eerste keer: nieuw getekende blokken meteen tonen (geen her-animatie bij navigeren)
  if (initialRevealDone) {
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => el.classList.add("in"));
    return;
  }
  io = io || new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
}

/* ----- Toast ----------------------------------------------------------- */
let toastT;
function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ----- Confetti --------------------------------------------------------- */
function celebrate() {
  const cv = $("confetti");
  const ctx = cv.getContext("2d");
  cv.width = innerWidth; cv.height = innerHeight;
  const cs = getComputedStyle(document.documentElement);
  const colors = ["--volt", "--flame", "--pastel-blue", "--violet"]
    .map((v) => cs.getPropertyValue(v).trim()).filter(Boolean).concat("#ffffff");
  const parts = Array.from({ length: 140 }, () => ({
    x: innerWidth / 2, y: innerHeight / 3,
    vx: (Math.random() - 0.5) * 14, vy: Math.random() * -16 - 4,
    s: Math.random() * 7 + 4, c: colors[(Math.random() * colors.length) | 0],
    r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.4,
  }));
  let frame = 0;
  (function loop() {
    frame++;
    ctx.clearRect(0, 0, cv.width, cv.height);
    parts.forEach((p) => {
      p.vy += 0.45; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6);
      ctx.restore();
    });
    if (frame < 120) requestAnimationFrame(loop);
    else ctx.clearRect(0, 0, cv.width, cv.height);
  })();
}

/* ================================================================== *
 *  Init
 * ================================================================== */
/* Branding uit CONFIG zetten (zodat templaten makkelijk is) */
document.title = `${CONFIG.appName} · ${CONFIG.coachHandle}`;
if ($("appName")) $("appName").textContent = CONFIG.appName;
if ($("brandHandle")) $("brandHandle").textContent = CONFIG.coachHandle;
if ($("footCredit")) {
  $("footCredit").innerHTML =
    `<span class="catch">${CONFIG.catchphrase}</span>` +
    `Coaching door ${CONFIG.coachName} · TikTok <strong>${CONFIG.coachHandle}</strong> ${CONFIG.footEmoji || "🏃\u200d♀️"}`;
}

function setPlanningForm(open) {
  const form = $("planningForm");
  const toggle = $("togglePlanningForm");
  form.classList.toggle("hidden", !open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "× Sluiten" : "＋ Toevoegen";
  if (open && !$("planStart").value) $("planStart").value = isoDate(new Date());
}

$("togglePlanningForm").addEventListener("click", () => {
  setPlanningForm($("planningForm").classList.contains("hidden"));
});
$("cancelPlanning").addEventListener("click", () => setPlanningForm(false));
$("planningForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const start = $("planStart").value;
  const end = $("planEnd").value || start;
  if (end < start) {
    toast("De einddatum ligt vóór de startdatum");
    return;
  }
  const entry = {
    id: `plan-${Date.now()}`,
    type: $("planType").value,
    title: $("planTitle").value.trim(),
    start,
    end,
    note: $("planNote").value.trim(),
  };
  log.__planning = [...planningEntries(), entry];
  saveLog();
  $("planningForm").reset();
  setPlanningForm(false);
  renderAll();
  toast("Toegevoegd aan je schema 🗓️");
});

$("backButton").addEventListener("click", closeDetail);
$("resetButton").addEventListener("click", () => {
  if (confirm("Alle ingevulde voortgang wissen?")) { log = {}; saveLog(); renderAll(); toast("Voortgang gewist"); }
});

/* ----- Back-up: exporteren / importeren ------------------------------- */
function downloadJSON(filename, obj) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" }));
  a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function downloadText(filename, text, type) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function icsEscape(value) {
  return String(value || "")
    .replaceAll("\\", "\\\\")
    .replaceAll(/\r?\n/g, "\\n")
    .replaceAll(",", "\\,")
    .replaceAll(";", "\\;");
}

function icsDay(value) {
  const date = typeof value === "string" ? new Date(`${value}T12:00:00`) : value;
  return isoDate(date).replaceAll("-", "");
}

function addDays(value, amount) {
  const date = typeof value === "string" ? new Date(`${value}T12:00:00`) : new Date(value);
  date.setDate(date.getDate() + amount);
  return date;
}

function calendarFile() {
  const stamp = new Date().toISOString().replaceAll(/[-:]/g, "").replace(/\.\d{3}/, "");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "PRODID:-//bartlopen//Run Coach//NL",
    `X-WR-CALNAME:${icsEscape(CONFIG.appName)} · ${icsEscape(RUNNER)}`,
  ];
  flatSessions.forEach((session) => {
    const date = sessionDate(session.week, session.day);
    const z = zoneByKey[session.zone];
    lines.push(
      "BEGIN:VEVENT",
      `UID:${sid(session.week, session.day)}-${icsDay(date)}@bartlopen.nl`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${icsDay(date)}`,
      `DTEND;VALUE=DATE:${icsDay(addDays(date, 1))}`,
      `SUMMARY:${icsEscape(`${CONFIG.footEmoji || "🏃\u200d♀️"} ${session.title}`)}`,
      `DESCRIPTION:${icsEscape(`${nlNum(session[UNIT])} ${UNIT_LABEL} · ${z.name}\n${session.goal}\n\n${session.blocks.join("\n")}`)}`,
      "TRANSP:TRANSPARENT",
      "END:VEVENT",
    );
  });
  planningEntries().forEach((entry) => {
    const meta = PLANNING_META[entry.type] || PLANNING_META.rest;
    lines.push(
      "BEGIN:VEVENT",
      `UID:${icsEscape(entry.id)}@bartlopen.nl`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${icsDay(entry.start)}`,
      `DTEND;VALUE=DATE:${icsDay(addDays(entry.end || entry.start, 1))}`,
      `SUMMARY:${icsEscape(`${meta.icon} ${entry.title}`)}`,
      `DESCRIPTION:${icsEscape(`${entry.note ? `${entry.note}\n\n` : ""}Coachadvies: ${meta.advice}`)}`,
      "TRANSP:TRANSPARENT",
      "END:VEVENT",
    );
  });
  lines.push("END:VCALENDAR");
  return `${lines.join("\r\n")}\r\n`;
}
$("exportBtn").addEventListener("click", () => {
  downloadJSON(`${CONFIG.appName.replace(/\s+/g, "-")}-voortgang.json`, {
    app: "bartlopen-runcoach", storeKey: STORE_KEY, runner: RUNNER,
    exportedAt: new Date().toISOString(), log,
  });
  toast("Back-up opgeslagen ⬇︎");
});
$("importBtn").addEventListener("click", () => $("importFile").click());
$("importFile").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      const incoming = data && data.log ? data.log : data;
      if (!incoming || typeof incoming !== "object") throw new Error("ongeldig");
      log = { ...log, ...incoming };
      saveLog(); renderAll();
      toast("Back-up geladen ⬆︎, welkom terug!");
    } catch {
      toast("Kon dit bestand niet lezen");
    }
    e.target.value = "";
  };
  reader.readAsText(file);
});

$("calendarBtn").addEventListener("click", () => {
  downloadText(`${CONFIG.appName.replace(/\s+/g, "-")}-schema.ics`, calendarFile(), "text/calendar;charset=utf-8");
  toast("Agenda-bestand staat klaar 🗓️");
});

$("pdfBtn").addEventListener("click", () => {
  document.body.classList.add("print-schema");
  const cleanup = () => document.body.classList.remove("print-schema");
  window.addEventListener("afterprint", cleanup, { once: true });
  window.print();
  setTimeout(cleanup, 1500);
});

/* Alles tekenen */
renderAll();
renderLaatstOpgeslagen();
herstelUitBackup();
/* Na de intro-animatie geen her-fade meer; failsafe die alles zeker toont */
setTimeout(() => { initialRevealDone = true; }, 900);
setTimeout(() => document.querySelectorAll(".reveal:not(.in)").forEach((el) => el.classList.add("in")), 1600);

/* Intro-splash netjes weg laten faden (tikken slaat 'm over) */
(function () {
  const splash = $("splash");
  if (!splash) return;
  const hide = () => splash.classList.add("gone");
  setTimeout(hide, 1100);
  splash.addEventListener("click", hide);
  setTimeout(() => splash.remove(), 1700);
})();

/* Service worker voor offline gebruik (alleen op http/https, niet via file://) */
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  /* Auto-verversen: nieuwe versie neemt over -> pagina herlaadt zichzelf een keer */
  const hadController = !!navigator.serviceWorker.controller;
  let autoReloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController || autoReloaded) return;
    autoReloaded = true;
    window.location.reload();
  });
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

/* Vraag de browser om je voortgang echt te bewaren. Zonder dit mag een
   browser opgeslagen gegevens opruimen als er ruimte nodig is, en dan ben
   je je afgevinkte trainingen kwijt. */
if (navigator.storage && navigator.storage.persist) {
  navigator.storage.persisted()
    .then((al) => (al ? true : navigator.storage.persist()))
    .catch(() => {});
}
