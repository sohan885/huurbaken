import type { Dict } from './nl';

// Central English dictionary — typed against the Dutch shape.
const en: Dict = {
  meta: {
    title: 'Huurbaken — Sell your rented property with a clear way forward (demo)',
    description:
      'Huurbaken (fictional brand, portfolio demo) buys rented homes, apartments and residential buildings directly from owners in Germany. Tell us about your property.',
  },

  common: {
    skip: 'Skip to content',
    optional: 'optional',
    required: 'required',
    close: 'Close',
    conceptImage: 'Concept image',
    scroll: 'Scroll',
    progress: 'Page progress',
  },

  header: {
    homeLabel: 'Huurbaken — back to the start',
    langGroup: 'Choose language',
    langNl: 'Nederlands',
    langEn: 'English',
    cta: 'Tell us about your property',
    menu: 'Menu',
    menuOpen: 'Open the menu',
    menuClose: 'Close the menu',
    menuTitle: 'Navigation',
    ctaAlt: 'No obligation',
    groups: { about: 'About Huurbaken', property: 'Property', contact: 'Contact' },
    groupsLabel: 'Main navigation',
  },

  nav: {
    chapter: 'A new chapter',
    situation: 'Your situation',
    how: 'How it works',
    types: 'Property types',
    conversation: 'The first conversation',
    principles: 'Principles',
    faq: 'Questions',
    inquiry: 'Tell us about your property',
  },

  menu: {
    note: 'Huurbaken is a fictional brand. This website is a portfolio demo.',
  },

  preloader: 'Loading page',

  hero: {
    kicker: 'For owners of rented property in Germany',
    titleLines: ['Sell your', 'rented property.'],
    accent: 'With a clear way forward.',
    flankLeft: 'For owners',
    flankRight: 'in Germany',
    support: 'Huurbaken buys rented homes and residential buildings directly from owners in Germany.',
    cta: 'Tell us about your property',
    secondary: 'How it works',
    lightGroup: 'Photo lighting',
    day: 'Day',
    dusk: 'Dusk',
    dayLabel: 'Show the courtyard in daylight',
    duskLabel: 'Show the courtyard at dusk',
    scrollHint: 'Scroll to the next chapter',
    caption: 'Concept image · fictional brand',
  },

  chapter: {
    eyebrow: '02 — Your property',
    arc: 'A new chapter for your property',
    label: 'Sell directly, at your own pace',
    titleLines: ['A new chapter'],
    accent: 'for your property.',
    footnote: 'Personal and without obligation',
    arcLeft: 'Germany',
    arcRight: 'Rented property',
    body: 'Perhaps the question has been on your mind for a while: keep or sell? With Huurbaken you can explore a direct sale without obligation. It starts with a clear first conversation about your property and your plans.',
    statement: ['Familiar buildings.', 'A new owner.'],
    statementBody:
      'Huurbaken focuses on rented homes that are already part of a neighbourhood: lived in, familiar and with a history of their own.',
  },

  location: {
    eyebrow: 'Across Germany',
    titleLines: ['From a single home', 'to an entire building.'],
    body: 'Whether your property is in a large city or a smaller town, we are happy to explore what is possible together.',
    caption: 'Concept image of a residential area, not a real address',
  },

  situation: {
    eyebrow: '04 — Your situation',
    titleLines: ['Your property.', 'Your next', 'step.'],
    label: 'Germany',
    smallTitle: 'Plans change',
    body: [
      'Perhaps you have less time for management, want to simplify your portfolio or are thinking about the future of your property.',
      'Whatever your reason, you set the pace. We listen first and help you think through a suitable next step.',
    ],
    reasons: ['Changing plans', 'Less time for management', 'Thinking about the future'],
    reasonsLabel: 'Common reasons',
  },

  path: {
    eyebrow: '05 — How it works',
    title: 'A clear path',
    accent: 'step by step',
    intro:
      'Four straightforward steps, at your pace. There is no fixed timeline or guarantee: every property and every situation is different.',
    stepLabel: 'Step',
    steps: [
      {
        title: 'Tell us about your property',
        body: 'Share a few basics: the type of property, its location and the rental situation.',
      },
      {
        title: 'Discuss the possibilities',
        body: 'In a personal conversation we go through your questions and wishes together.',
      },
      {
        title: 'Review a proposal',
        body: 'If it suits your situation, you receive a proposal to review in your own time.',
      },
      {
        title: 'Agree the next steps together',
        body: 'You decide whether and how to continue. We agree the next steps together.',
      },
    ],
    cta: 'Start with step 1',
  },

  types: {
    eyebrow: '06 — Property types',
    titleLines: ['Three kinds of', 'rented property.'],
    intro: 'Huurbaken buys rented property in several forms. Choose the one that fits your situation.',
    action: 'Enquire about this property type',
    metaLabel: 'For owners of',
    closing: 'From a single rented home to an entire residential building: every conversation starts with your situation.',
    items: {
      home: {
        title: 'Rented home',
        meta: 'Single-family, terraced or detached house',
        body: 'A rented house you are considering selling, with one or more tenants.',
      },
      apartment: {
        title: 'Rented apartment',
        meta: 'One apartment or several individual apartments',
        body: 'A rented apartment in a larger building, including when you own several.',
      },
      building: {
        title: 'Residential building',
        meta: 'An entire building with several units',
        body: 'A complete residential building with several units, fully or partly let.',
      },
    },
  },

  concept: {
    label: 'The concept',
    statement: 'Huurbaken buys rented homes, apartments and residential buildings directly from owners in Germany. Personal, clear and without pressure.',
    body: 'We take the time to understand your situation. You speak directly with Huurbaken and decide for yourself whether and when to continue.',
  },

  dusk: {
    title: 'Clarity starts with a conversation.',
    body: 'The same building, a different light. Sometimes that is enough: a quiet moment to set out the options.',
  },

  conversation: {
    arc: 'A personal conversation',
    arcLeft: 'Personal',
    arcRight: 'No obligation',
    arcLabel: 'The first conversation, at your pace',
    eyebrow: '08 — The first conversation',
    titleLines: ['Room', 'for'],
    accent: 'your questions.',
    body: 'A first conversation is personal and without obligation. We take the time to understand your situation before any proposal is discussed.',
    topicsTitle: 'What we discuss together',
    topics: [
      { title: 'The type of property', body: 'A home, an apartment or an entire residential building.' },
      { title: 'The location', body: 'The town or postcode in Germany and its surroundings.' },
      { title: 'The rental situation', body: 'Fully or partly let, and the number of units.' },
      { title: 'Your wishes', body: 'What matters to you, now and in the future.' },
    ],
    caption: 'Stock photo · illustrative',
    gardenAlt: 'A quiet leafy courtyard with a timber bench.',
    keysAlt: 'House keys with a house-shaped key ring on a timber table.',
    cta: 'Arrange a first conversation',
  },

  principles: {
    eyebrow: '09 — Our principles',
    bigWord: 'At your pace',
    caption: 'No pressure and no rush: you decide whether and when to continue.',
    srTitle: 'Direct contact. Clear steps. Room to decide.',
    items: [
      { title: 'Direct contact.', body: 'You speak directly with Huurbaken about your property.' },
      { title: 'Clear steps.', body: 'You always know what the next step is and what it requires.' },
      { title: 'Room to decide.', body: 'An enquiry does not commit you to anything. You decide whether to continue.' },
    ],
  },

  faq: {
    eyebrow: '10 — Questions',
    titleLines: ['Questions before', 'the next step.'],
    note: 'Demo content: sample answers, not legal, tax or financial advice.',
    items: [
      {
        q: 'Can I offer a property that is currently rented out?',
        a: 'Yes. Huurbaken focuses on property that is fully or partly let. We discuss the details of your rental situation in the first conversation.',
      },
      {
        q: 'What information should I share in an enquiry?',
        a: 'For a first introduction, the type of property, the town or postcode, the rental situation and, if relevant, the number of units are enough. No documents are needed at this stage.',
      },
      {
        q: 'How does the first conversation work?',
        a: 'We get in touch by phone or email, whichever you prefer. We discuss your property, your situation and your wishes, and explain which steps could follow.',
      },
      {
        q: 'Do you also buy entire residential buildings?',
        a: 'Yes. Besides individual homes and apartments, you can also offer an entire residential building with several units.',
      },
      {
        q: 'Is my enquiry binding?',
        a: 'No. An enquiry is only a request to be contacted. You are not committed to anything and decide for yourself whether to continue after the conversation.',
      },
      {
        q: 'What happens to my data on this demo website?',
        a: 'Nothing. The form does not send or store any data. Please use test data only.',
      },
    ],
  },

  form: {
    eyebrow: '11 — Tell us about your property',
    titleLines: ['Tell us about', 'your property.'],
    intro:
      'Leave a few details. In a real setting, Huurbaken would then contact you for a first conversation without obligation.',
    demoNotice: 'Demo — use test data only.',
    formLabel: 'Enquiry form',
    stepOf: (n: number) => `Step ${n} of 2`,
    stepTitles: ['Your property', 'Your details'],
    fields: {
      type: 'Type of property',
      location: 'Town or postcode in Germany',
      locationHint: 'For example Hannover or 30159',
      rental: 'Rental status',
      rentalOptions: {
        '': 'Choose an option',
        full: 'Fully let',
        partial: 'Partly let',
        vacant: 'Currently not let',
        unknown: 'Not sure yet',
      },
      units: 'Number of units',
      name: 'Name',
      email: 'Email address',
      phone: 'Phone number',
      contact: 'Preferred contact method',
      contactOptions: { email: 'By email', phone: 'By phone' },
      message: 'Message',
      messagePlaceholder: 'Is there anything you would like us to know?',
      consentBefore: 'I agree that Huurbaken may use my details to contact me, as described in the ',
      consentLink: 'privacy notice (demo)',
      consentAfter: '.',
    },
    next: 'Next step',
    back: 'Previous step',
    submit: 'Complete enquiry (demo)',
    fillTest: 'Fill test data',
    fillTestNote: 'Fills in fictional sample details, such as Noor Jansen from Hannover.',
    selected: (type: string) => `Selected: ${type}`,
    errorSummary: 'Please check the following fields:',
    errors: {
      typeRequired: 'Choose a type of property.',
      locationRequired: 'Enter a town or postcode in Germany.',
      unitsInvalid: 'Enter a whole number of 1 or more, or leave this field empty.',
      nameRequired: 'Enter your name.',
      emailRequired: 'Enter your email address.',
      emailInvalid: 'Enter a valid email address, for example name@example.com.',
      consentRequired: 'Give your consent to continue.',
    },
    successTitle: 'Thank you.',
    success: 'Thank you. This is a demo; your enquiry has not been sent.',
    successDetail: 'No data has been sent, logged or stored.',
    restart: 'Start a new demo enquiry',
    testData: {
      location: 'Hannover',
      name: 'Noor Jansen',
      email: 'noor@example.com',
      phone: '+49 000 0000000',
      message: 'Test message: this is a fictional demo enquiry.',
    },
  },

  gallery: {
    label: 'Impressions of rented homes',
    slide: (n: number, total: number) => `Photo ${n} of ${total}`,
    alts: [
      'Bright, empty living room with parquet floor and French doors',
      'Balcony door in a home looking out onto greenery',
      'Kitchen with a large window and plants on the counter',
      'Old wooden stairwell with turned balusters',
    ],
    prev: 'Previous photo',
    next: 'Next photo',
    pause: 'Pause slideshow',
    play: 'Play slideshow',
    caption: 'Stock photos · illustrative',
  },

  footer: {
    title: ['Ready for a', 'first conversation?'],
    cta: 'Tell us about your property',
    tagline: 'Germany · Rented property',
    navLabel: 'Section navigation',
    disclosureTitle: 'Concept demo',
    disclosure:
      'Huurbaken is a fictional brand. The photographs are generated concept images and licensed stock images (Adobe Stock): the buildings and people are not acquisitions, staff or clients. The form is a demo and does not send any data.',
    privacy: 'Privacy (demo)',
    legal: 'Legal information (demo)',
    legalNavLabel: 'Legal links',
    copyright: '© 2026 Huurbaken — portfolio demo',
    top: 'Back to top',
    wordmarkLabel: 'Huurbaken',
  },

  panels: {
    badge: 'Sample text — replace before launch',
    privacy: {
      title: 'Privacy notice (demo)',
      body: [
        'This website is a portfolio demo for the fictional brand Huurbaken. There is no real data controller and no company contact details are listed.',
        'The form keeps entered details only temporarily in the memory of this page. Nothing is sent to a server, analytics service or third party, and nothing is stored in localStorage or cookies.',
        'Only your language preference (Dutch or English) is stored locally in your browser.',
        'Before a real launch, this text must be replaced by a legally reviewed privacy notice naming the actual data controller.',
      ],
    },
    legal: {
      title: 'Legal information (demo)',
      body: [
        'Huurbaken is a fictional company. For that reason there is no commercial register entry, no address, no VAT number and no phone number.',
        'The images are synthetic concept images and licensed stock images (Adobe Stock). They do not show acquisitions, staff or clients of Huurbaken.',
        'The texts are sample texts and do not constitute legal, tax or financial advice.',
        'Typefaces: Ambroise Std François and Ambroise Std (Typofonderie, via Adobe Fonts), Manrope, Bodoni Moda and Roboto Serif (SIL Open Font License 1.1).',
        'Replace with the legally required company information of the real business before launch.',
      ],
    },
  },

  mobileCta: 'Tell us about your property',

  images: {
    courtyardDay: 'A residential building with a leafy courtyard in morning light.',
    courtyardDusk: 'The same courtyard at dusk with warmly lit windows.',
    neighbourhood: 'A quiet street of brick and rendered residential buildings and mature trees.',
    interior: 'A bright living room with timber flooring and views of a leafy courtyard.',
    material: 'A timber entrance door with a brass handle beside pale plaster and brick.',
    conversation: 'Concept image of an owner and an advisor talking at a timber table.',
    aerial: 'An aerial view of a leafy German residential neighbourhood and courtyards.',
    courtyardLife: 'A quiet leafy courtyard with a timber bench beside a residential building.',
    interiorCrop: 'A bright living room with timber flooring and views of a leafy courtyard.',
    facadeCrop: 'A residential building with a leafy courtyard in morning light.',
    streetCrop: 'A quiet street of brick and rendered residential buildings and mature trees.',
  },
};

export default en;
