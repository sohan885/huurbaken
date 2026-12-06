// Central Dutch dictionary. Every visible string, alt text, aria label and
// metadata value lives here. The English dictionary is typed against this
// shape, so a missing translation is a TypeScript error.

export type PropertyType = 'home' | 'apartment' | 'building';
export type RentalStatus = '' | 'full' | 'partial' | 'vacant' | 'unknown';
export type ContactMethod = 'email' | 'phone';
export type ErrorKey =
  | 'typeRequired'
  | 'locationRequired'
  | 'unitsInvalid'
  | 'nameRequired'
  | 'emailRequired'
  | 'emailInvalid'
  | 'consentRequired';

const nl = {
  meta: {
    title: 'Huurbaken — Verkoop uw verhuurde woning met een helder plan (demo)',
    description:
      'Huurbaken (fictief merk, portfoliodemo) koopt verhuurde woningen, appartementen en woongebouwen rechtstreeks van eigenaren in Duitsland. Vertel ons over uw woning.',
  },

  common: {
    skip: 'Direct naar de inhoud',
    optional: 'optioneel',
    required: 'verplicht',
    close: 'Sluiten',
    conceptImage: 'Conceptbeeld',
    scroll: 'Scrollen',
    progress: 'Voortgang op de pagina',
  },

  header: {
    homeLabel: 'Huurbaken — terug naar het begin',
    langGroup: 'Taal kiezen',
    langNl: 'Nederlands',
    langEn: 'English',
    cta: 'Bied uw woning aan',
    menu: 'Menu',
    menuOpen: 'Open het menu',
    menuClose: 'Sluit het menu',
    menuTitle: 'Navigatie',
    ctaAlt: 'Vrijblijvend contact',
    groups: { about: 'Over Huurbaken', property: 'Vastgoed', contact: 'Contact' },
    groupsLabel: 'Hoofdnavigatie',
  },

  nav: {
    chapter: 'Een nieuw hoofdstuk',
    situation: 'Uw situatie',
    how: 'Zo werkt het',
    types: 'Soorten vastgoed',
    conversation: 'Het eerste gesprek',
    principles: 'Uitgangspunten',
    faq: 'Veelgestelde vragen',
    inquiry: 'Woning aanbieden',
  },

  menu: {
    note: 'Huurbaken is een fictief merk. Deze website is een portfoliodemo.',
  },

  preloader: 'Pagina wordt geladen',

  hero: {
    kicker: 'Voor eigenaren van verhuurd vastgoed in Duitsland',
    titleLines: ['Verkoop uw', 'verhuurde woning.'],
    accent: 'Met een helder plan.',
    flankLeft: 'Voor eigenaren',
    flankRight: 'in Duitsland',
    support:
      'Huurbaken koopt verhuurde woningen en woongebouwen rechtstreeks van eigenaren in Duitsland.',
    cta: 'Bied uw woning aan',
    secondary: 'Zo werkt het',
    lightGroup: 'Lichtsfeer van de foto',
    day: 'Dag',
    dusk: 'Schemer',
    dayLabel: 'Toon de binnenplaats bij daglicht',
    duskLabel: 'Toon de binnenplaats in de schemering',
    scrollHint: 'Scroll naar het volgende hoofdstuk',
    caption: 'Conceptbeeld · fictief merk',
  },

  chapter: {
    eyebrow: '02 — Uw vastgoed',
    arc: 'Een nieuw hoofdstuk voor uw vastgoed',
    label: 'Rechtstreeks verkopen, in uw eigen tempo',
    titleLines: ['Een nieuw hoofdstuk'],
    accent: 'voor uw vastgoed.',
    footnote: 'Persoonlijk en vrijblijvend',
    arcLeft: 'Duitsland',
    arcRight: 'Verhuurd vastgoed',
    body: 'Misschien speelt de vraag al langer: houden of verkopen? Bij Huurbaken verkent u een directe verkoop, zonder verplichtingen. Het begint met een helder eerste gesprek over uw woning en uw plannen.',
    statement: ['Vertrouwde gebouwen.', 'Een nieuwe eigenaar.'],
    statementBody:
      'Huurbaken richt zich op verhuurde woningen die al deel uitmaken van een buurt: bewoond, vertrouwd en met een eigen geschiedenis.',
  },

  location: {
    eyebrow: 'Overal in Duitsland',
    titleLines: ['Van één woning', 'tot een heel woongebouw.'],
    body: 'Of uw vastgoed nu in een grote stad of in een kleinere gemeente ligt: we bekijken graag samen wat mogelijk is.',
    caption: 'Conceptbeeld van een woonwijk, geen bestaand adres',
  },

  situation: {
    eyebrow: '04 — Uw situatie',
    titleLines: ['Uw woning.', 'Uw volgende', 'stap.'],
    label: 'Duitsland',
    smallTitle: 'Plannen veranderen',
    body: [
      'Misschien heeft u minder tijd voor het beheer, wilt u uw portefeuille eenvoudiger maken of denkt u na over de toekomst van uw vastgoed.',
      'Welke reden u ook heeft: u bepaalt het tempo. Wij luisteren eerst en denken mee over een passende volgende stap.',
    ],
    reasons: ['Veranderende plannen', 'Minder tijd voor beheer', 'Nadenken over de toekomst'],
    reasonsLabel: 'Veelgehoorde aanleidingen',
  },

  path: {
    eyebrow: '05 — Zo werkt het',
    title: 'Een helder pad',
    accent: 'stap voor stap',
    intro:
      'Vier overzichtelijke stappen, in uw tempo. Er hoort geen vaste termijn of garantie bij: elke woning en elke situatie is anders.',
    stepLabel: 'Stap',
    steps: [
      {
        title: 'Vertel ons over uw woning',
        body: 'Deel een paar basisgegevens: het soort vastgoed, de locatie en de verhuursituatie.',
      },
      {
        title: 'We bespreken de mogelijkheden',
        body: 'In een persoonlijk gesprek lopen we samen uw vragen en wensen door.',
      },
      {
        title: 'U beoordeelt een voorstel',
        body: 'Past het bij uw situatie, dan ontvangt u een voorstel dat u in alle rust bekijkt.',
      },
      {
        title: 'Samen stemmen we de vervolgstappen af',
        body: 'U beslist of en hoe u verder wilt. De volgende stappen stemmen we samen af.',
      },
    ],
    cta: 'Begin met stap 1',
  },

  types: {
    eyebrow: '06 — Soorten vastgoed',
    titleLines: ['Drie soorten', 'verhuurd vastgoed.'],
    intro: 'Huurbaken koopt verhuurd vastgoed in verschillende vormen. Kies wat bij uw situatie past.',
    action: 'Deze woning aanbieden',
    metaLabel: 'Voor eigenaren van',
    closing: 'Van één verhuurde woning tot een volledig woongebouw: elk gesprek begint bij uw situatie.',
    items: {
      home: {
        title: 'Verhuurde woning',
        meta: 'Eengezinswoning, rijtjeshuis of vrijstaand huis',
        body: 'Een verhuurd huis dat u overweegt te verkopen, met één of meer huurders.',
      },
      apartment: {
        title: 'Verhuurd appartement',
        meta: 'Eén appartement of meerdere losse appartementen',
        body: 'Een verhuurd appartement in een groter gebouw, ook als u er meerdere bezit.',
      },
      building: {
        title: 'Woongebouw',
        meta: 'Een volledig gebouw met meerdere wooneenheden',
        body: 'Een compleet woongebouw met meerdere wooneenheden, geheel of gedeeltelijk verhuurd.',
      },
    } satisfies Record<PropertyType, { title: string; meta: string; body: string }>,
  },

  concept: {
    label: 'Het concept',
    statement: 'Huurbaken koopt verhuurde woningen, appartementen en woongebouwen rechtstreeks van eigenaren in Duitsland. Persoonlijk, helder en zonder druk.',
    body: 'Wij nemen de tijd om uw situatie te begrijpen. U spreekt rechtstreeks met Huurbaken en beslist zelf of en wanneer u verdergaat.',
  },

  dusk: {
    title: 'Duidelijkheid begint met een gesprek.',
    body: 'Hetzelfde gebouw, een ander licht. Soms is dat genoeg: een rustig moment om de mogelijkheden op een rij te zetten.',
  },

  conversation: {
    arc: 'Een persoonlijk gesprek',
    arcLeft: 'Persoonlijk',
    arcRight: 'Vrijblijvend',
    arcLabel: 'Het eerste gesprek, in uw tempo',
    eyebrow: '08 — Het eerste gesprek',
    titleLines: ['Ruimte', 'voor'],
    accent: 'uw vragen.',
    body: 'Een eerste gesprek is persoonlijk en vrijblijvend. We nemen de tijd om uw situatie te begrijpen, voordat er sprake is van een voorstel.',
    topicsTitle: 'Wat we samen bespreken',
    topics: [
      { title: 'Het soort vastgoed', body: 'Een woning, een appartement of een volledig woongebouw.' },
      { title: 'De locatie', body: 'De plaats of postcode in Duitsland en de omgeving.' },
      { title: 'De verhuursituatie', body: 'Geheel of gedeeltelijk verhuurd, en het aantal wooneenheden.' },
      { title: 'Uw wensen', body: 'Wat voor u belangrijk is, nu en in de toekomst.' },
    ],
    caption: 'Stockfoto · illustratief',
    gardenAlt: 'Een rustige groene binnenplaats met een houten bank.',
    keysAlt: 'Huissleutels met een sleutelhanger in de vorm van een huis op een houten tafel.',
    cta: 'Plan een eerste gesprek',
  },

  principles: {
    eyebrow: '09 — Onze uitgangspunten',
    bigWord: 'In alle rust',
    caption: 'Geen druk en geen haast: u bepaalt zelf of en wanneer u verdergaat.',
    srTitle: 'Direct contact. Heldere stappen. Ruimte om te beslissen.',
    items: [
      { title: 'Direct contact.', body: 'U spreekt rechtstreeks met Huurbaken over uw vastgoed.' },
      { title: 'Heldere stappen.', body: 'U weet steeds wat de volgende stap is en wat daarvoor nodig is.' },
      { title: 'Ruimte om te beslissen.', body: 'Een aanvraag verplicht u tot niets. U beslist zelf of u verdergaat.' },
    ],
  },

  faq: {
    eyebrow: '10 — Veelgestelde vragen',
    titleLines: ['Vragen vóór de', 'volgende stap.'],
    note: 'Demo-inhoud: voorbeeldantwoorden, geen juridisch, fiscaal of financieel advies.',
    items: [
      {
        q: 'Kan ik een woning aanbieden die nu verhuurd is?',
        a: 'Ja. Huurbaken richt zich juist op vastgoed dat geheel of gedeeltelijk verhuurd is. Hoe uw huursituatie precies is, bespreken we in het eerste gesprek.',
      },
      {
        q: 'Welke informatie deel ik bij een aanvraag?',
        a: 'Voor een eerste kennismaking zijn het soort vastgoed, de plaats of postcode, de verhuursituatie en eventueel het aantal wooneenheden voldoende. Documenten zijn in deze fase niet nodig.',
      },
      {
        q: 'Hoe verloopt het eerste gesprek?',
        a: 'We nemen contact op per telefoon of e-mail, zoals u dat wilt. We bespreken uw woning, uw situatie en uw wensen, en leggen uit welke stappen er eventueel volgen.',
      },
      {
        q: 'Kopen jullie ook volledige woongebouwen?',
        a: 'Ja. Naast losse woningen en appartementen kunt u ook een volledig woongebouw met meerdere wooneenheden aanbieden.',
      },
      {
        q: 'Is mijn aanvraag bindend?',
        a: 'Nee. Een aanvraag is alleen een verzoek om contact. U zit nergens aan vast en beslist zelf of u na het gesprek verder wilt.',
      },
      {
        q: 'Wat gebeurt er met mijn gegevens op deze demowebsite?',
        a: 'Niets. Het formulier verstuurt geen gegevens en slaat ze niet op. Gebruik alleen testgegevens.',
      },
    ],
  },

  form: {
    eyebrow: '11 — Woning aanbieden',
    titleLines: ['Vertel ons over', 'uw woning.'],
    intro:
      'Laat een paar gegevens achter. In een echte situatie neemt Huurbaken daarna contact met u op voor een eerste, vrijblijvend gesprek.',
    demoNotice: 'Demo — gebruik alleen testgegevens.',
    formLabel: 'Aanvraagformulier',
    stepOf: (n: number) => `Stap ${n} van 2`,
    stepTitles: ['Uw vastgoed', 'Uw gegevens'],
    fields: {
      type: 'Soort vastgoed',
      location: 'Plaats of postcode in Duitsland',
      locationHint: 'Bijvoorbeeld Hannover of 30159',
      rental: 'Verhuursituatie',
      rentalOptions: {
        '': 'Maak een keuze',
        full: 'Volledig verhuurd',
        partial: 'Gedeeltelijk verhuurd',
        vacant: 'Momenteel niet verhuurd',
        unknown: 'Weet ik nog niet',
      } satisfies Record<RentalStatus, string>,
      units: 'Aantal wooneenheden',
      name: 'Naam',
      email: 'E-mailadres',
      phone: 'Telefoonnummer',
      contact: 'Voorkeur voor contact',
      contactOptions: { email: 'Per e-mail', phone: 'Per telefoon' } satisfies Record<ContactMethod, string>,
      message: 'Bericht',
      messagePlaceholder: 'Wat wilt u ons alvast laten weten?',
      consentBefore: 'Ik ga ermee akkoord dat Huurbaken mijn gegevens gebruikt om contact met mij op te nemen, zoals beschreven in de ',
      consentLink: 'privacyverklaring (demo)',
      consentAfter: '.',
    },
    next: 'Volgende stap',
    back: 'Vorige stap',
    submit: 'Aanvraag afronden (demo)',
    fillTest: 'Vul testgegevens in',
    fillTestNote: 'Vult fictieve voorbeeldgegevens in, zoals Noor Jansen uit Hannover.',
    selected: (type: string) => `Geselecteerd: ${type}`,
    errorSummary: 'Controleer de volgende velden:',
    errors: {
      typeRequired: 'Kies een soort vastgoed.',
      locationRequired: 'Vul een plaats of postcode in Duitsland in.',
      unitsInvalid: 'Vul een geheel getal van 1 of meer in, of laat dit veld leeg.',
      nameRequired: 'Vul uw naam in.',
      emailRequired: 'Vul uw e-mailadres in.',
      emailInvalid: 'Vul een geldig e-mailadres in, bijvoorbeeld naam@example.com.',
      consentRequired: 'Geef toestemming om verder te gaan.',
    } satisfies Record<ErrorKey, string>,
    successTitle: 'Bedankt.',
    success: 'Bedankt. Dit is een demo; uw aanvraag is niet verzonden.',
    successDetail: 'Er zijn geen gegevens verstuurd, gelogd of opgeslagen.',
    restart: 'Nieuwe demo-aanvraag starten',
    testData: {
      location: 'Hannover',
      name: 'Noor Jansen',
      email: 'noor@example.com',
      phone: '+49 000 0000000',
      message: 'Testbericht: dit is een fictieve demo-aanvraag.',
    },
  },

  gallery: {
    label: 'Sfeerbeelden van verhuurde woningen',
    slide: (n: number, total: number) => `Foto ${n} van ${total}`,
    alts: [
      'Lichte, lege woonkamer met parketvloer en openslaande deuren',
      'Balkondeur in een woning met uitzicht op groen',
      'Keuken met groot raam en planten op het aanrecht',
      'Oud houten trappenhuis met gedraaide balusters',
    ],
    prev: 'Vorige foto',
    next: 'Volgende foto',
    pause: 'Diavoorstelling pauzeren',
    play: 'Diavoorstelling afspelen',
    caption: 'Stockfoto’s · illustratief',
  },

  footer: {
    title: ['Klaar voor een', 'eerste gesprek?'],
    cta: 'Bied uw woning aan',
    tagline: 'Duitsland · Verhuurd vastgoed',
    navLabel: 'Sectienavigatie',
    disclosureTitle: 'Conceptdemo',
    disclosure:
      'Huurbaken is een fictief merk. De foto’s zijn gegenereerde conceptbeelden en gelicentieerde stockbeelden (Adobe Stock): de gebouwen en personen zijn geen aankopen, medewerkers of klanten. Het formulier is een demo en verstuurt geen gegevens.',
    privacy: 'Privacy (demo)',
    legal: 'Juridische informatie (demo)',
    legalNavLabel: 'Juridische links',
    copyright: '© 2026 Huurbaken — portfoliodemo',
    top: 'Terug naar boven',
    wordmarkLabel: 'Huurbaken',
  },

  panels: {
    badge: 'Voorbeeldtekst — vervangen vóór lancering',
    privacy: {
      title: 'Privacyverklaring (demo)',
      body: [
        'Deze website is een portfoliodemo voor het fictieve merk Huurbaken. Er is geen echte verwerkingsverantwoordelijke en er worden geen contactgegevens van een bedrijf vermeld.',
        'Het formulier bewaart ingevulde gegevens alleen tijdelijk in het geheugen van deze pagina. Er wordt niets verzonden naar een server, analysedienst of derde partij, en niets opgeslagen in localStorage of cookies.',
        'Alleen uw taalvoorkeur (Nederlands of Engels) wordt lokaal in uw browser bewaard.',
        'Vóór een echte lancering moet deze tekst worden vervangen door een juridisch gecontroleerde privacyverklaring met de gegevens van de werkelijke verwerkingsverantwoordelijke.',
      ],
    },
    legal: {
      title: 'Juridische informatie (demo)',
      body: [
        'Huurbaken is een fictieve onderneming. Daarom staan hier geen inschrijving in een handelsregister, geen adres, geen btw-nummer en geen telefoonnummer.',
        'De afbeeldingen zijn synthetische conceptbeelden en gelicentieerde stockbeelden (Adobe Stock). Ze tonen geen aankopen, medewerkers of klanten van Huurbaken.',
        'De teksten zijn voorbeeldteksten en vormen geen juridisch, fiscaal of financieel advies.',
        'Lettertypen: Ambroise Std François en Ambroise Std (Typofonderie, via Adobe Fonts), Manrope, Bodoni Moda en Roboto Serif (SIL Open Font License 1.1).',
        'Vóór lancering vervangen door de wettelijk vereiste bedrijfsgegevens van de echte onderneming.',
      ],
    },
  },

  mobileCta: 'Bied uw woning aan',

  images: {
    courtyardDay: 'Een woongebouw met een groene binnenplaats in ochtendlicht.',
    courtyardDusk: 'Dezelfde binnenplaats in de schemering met warm verlichte ramen.',
    neighbourhood: 'Een rustige straat met bakstenen en gepleisterde woonhuizen en volwassen bomen.',
    interior: 'Een lichte woonkamer met houten vloer en uitzicht op een groene binnenplaats.',
    material: 'Een houten entreedeur met messing handgreep naast licht stucwerk en baksteen.',
    conversation: 'Conceptbeeld van een eigenaar en een adviseur in gesprek aan een houten tafel.',
    aerial: 'Een luchtbeeld van een groene Duitse woonwijk met binnenplaatsen.',
    courtyardLife: 'Een rustige groene binnenplaats met een houten bank bij een woongebouw.',
    interiorCrop: 'Een lichte woonkamer met houten vloer en uitzicht op een groene binnenplaats.',
    facadeCrop: 'Een woongebouw met een groene binnenplaats in ochtendlicht.',
    streetCrop: 'Een rustige straat met bakstenen en gepleisterde woonhuizen en volwassen bomen.',
  },
};

export default nl;
export type Dict = typeof nl;
