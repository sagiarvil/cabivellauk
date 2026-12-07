import type { SeoPageRecord } from './registry.types';

export const CABIVELLA_PAGES: SeoPageRecord[] = [
  {
    route: '/',
    locale: 'en-GB',
    role: 'home',
    indexDirective: 'index, follow',
    canonicalRoute: '/',
    title: 'Bespoke Kitchens, Coffee Corners & Fitted Cabinetry | Cabivella',
    metaDescription: 'Bespoke in-frame kitchens, 32 LED-lit coffee corners, bathroom vanities and fitted oak storage crafted to measure for London & UK homes. Request a 48h quote.',
    h1: 'Bespoke Kitchens, Coffee Corners & Fitted Cabinetry for UK Homes',
    image: '/assets/img/homepage-hero-approved.webp',
    primaryIntent: 'Commission bespoke kitchens, home coffee corners, bathroom vanities, pantry larders and fitted wooden storage across the UK.',
    primaryEntity: {
      id: 'https://cabivella.co.uk/#organization',
      name: 'Cabivella UK',
      type: 'Organization',
      sameAs: ['https://wa.me/447898262110', 'https://cabivella.co.uk/our-story/']
    },
    semanticTriples: [
      { subject: 'Cabivella UK', predicate: 'manufactures', object: 'Bespoke In-Frame Kitchens, Home Coffee Corners and Fitted Wooden Storage' },
      { subject: 'Cabivella UK', predicate: 'deliversTo', object: 'London, Wimbledon Village SW19 and All UK Mainland Postcodes' },
      { subject: 'Cabivella Joinery', predicate: 'engineeredTo', object: 'BS 6222-2 Structural Standards with 18mm MR Cores and Blum Hardware' }
    ],
    heroAnswerEngine: 'Cabivella manufactures made-to-measure bespoke kitchens, 32 18mm full-MDF home coffee corners, AquaShield bathroom vanities, pantry larders and floor-to-ceiling fitted wooden storage for London and UK residences. Engineered with 18mm BS 6222-2 moisture-resistant carcasses, kiln-dried European oak and ash, 60mm scribing fillets for uneven period walls and Blum 200,000-cycle soft-close hardware, rigid modules ship in reinforced export crating direct to UK homes in 4 to 6 weeks.',
    keywords: [
      'bespoke kitchens uk',
      'in-frame kitchens london',
      'bespoke coffee corner cabinet uk',
      'fitted wooden storage london',
      'bespoke alcove cupboards uk'
    ],
    faqs: [
      {
        question: 'Does Cabivella build bespoke cupboards and fitted wooden storage to exact UK alcove measurements?',
        answer: 'Yes. Every Cabivella cupboard, alcove unit and floor-to-ceiling fitted wooden storage run is CNC-machined to millimetric site dimensions with 60mm solid timber scribing fillets for uneven Victorian and Edwardian walls across London and the UK.'
      },
      {
        question: 'Do you supply solid timber in-frame kitchens to Wimbledon Village and Greater London?',
        answer: 'Yes. We manufacture 22mm solid hardwood in-frame Shaker kitchens with dovetailed oak drawer boxes and deliver rigid pre-assembled modules direct to Wimbledon Village (SW19), Richmond, Kensington and nationwide UK postcodes within 4 to 6 weeks.'
      },
      {
        question: 'Are your 32 Home Coffee Corner cabinets built from chipboard or full MDF?',
        answer: 'Every Cabivella Home Coffee Corner is fabricated exclusively from 18mm Grade-A full MDF across both carcass and fascia doors, paired with contactless daylight LED lighting, 6mm tempered glass vitrines and damped telescopic drawers.'
      }
    ],
    publishedAt: '2026-01-15T09:00:00+00:00',
    modifiedAt: '2026-12-01T12:00:00+00:00',
    bodyContentHash: 'uk-home-2026-12-v2',
    breadcrumbs: [
      { name: 'Home', item: '/' }
    ],
    mobile: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      primaryAction: 'form',
      bottomNavEnabled: true,
      thumbZonePosition: 'bottom-center',
      touchTargetsValidated: true,
      horizontalScrollFree: true,
      thumbSafeHeroAnswer: true,
      voiceQueryPatterns: [
        'Where can I order bespoke cupboards and fitted wooden storage in the UK?',
        'Does Cabivella deliver in-frame kitchens to Wimbledon Village London?'
      ],
      speakableSelectors: ['#hero-answer-engine', 'main h1'],
      pwaInstallable: true
    },
    mobileCwvBudget: { lcpMs: 1500, inpMs: 85, cls: 0.01, ttfbMs: 120, htmlKb: 46 }
  },
  {
    route: '/coffee-corners/',
    locale: 'en-GB',
    role: 'hub',
    indexDirective: 'index, follow',
    canonicalRoute: '/coffee-corners/',
    title: '32 Bespoke MDF Home Coffee Corners (90–170cm) | Cabivella UK',
    metaDescription: 'Explore 32 bespoke 18mm full-MDF home coffee corners (90–170 cm) with sensor LED lighting, smoked glass vitrines, soft-close drawers and UK mainland delivery.',
    h1: '32 Bespoke MDF Coffee Corners for British Kitchens & Living Spaces',
    image: '/images/coffee-stations/hero-fluted-walnut-barista-station.webp',
    primaryIntent: 'Browse and request quotes for 32 bespoke 18mm full-MDF domestic coffee corner cabinets for UK homes.',
    primaryEntity: {
      id: 'https://cabivella.co.uk/coffee-corners/#collection',
      name: 'Cabivella Home Coffee Corners',
      type: 'CollectionPage',
      sameAs: ['https://cabivella.co.uk/#organization', 'https://cabivella.co.uk/collections/coffee-stations/']
    },
    semanticTriples: [
      { subject: 'Cabivella Coffee Corners', predicate: 'comprisesModels', object: '32 Bespoke 18mm Full-MDF Domestic Coffee Stations (90–170 cm)' },
      { subject: 'Cabivella Coffee Corners', predicate: 'featuresHardware', object: 'Contactless Daylight LED Illumination, Tempered Smoked Glass Vitrines and Soft-Close Drawers' }
    ],
    heroAnswerEngine: 'Cabivella manufactures 32 bespoke domestic coffee corner models ranging from 90 cm compact arched alcove stations to 130 cm single-vitrine and 170 cm twin-vitrine dining room credenzas. Fabricated exclusively from 18 mm Grade-A full MDF with contactless hand-wave or touch-sensor daylight LED illumination, 6 mm tempered smoked glass display shelving, soft-close telescopic drawers and optional flush UK worktop sockets, every unit ships in reinforced export crating direct to UK homes.',
    keywords: [
      'home coffee corner uk',
      'bespoke coffee station cabinet',
      'mdf coffee bar cupboard uk',
      'kitchen coffee corner unit'
    ],
    faqs: [
      {
        question: 'What carcass and door material is used across the 32 Home Coffee Corner models?',
        answer: 'Every single model in our domestic coffee corner collection is fabricated from 18 mm Grade-A full MDF carcasses and membrane or tempered glass doors—never low-density chipboard—providing superior screw retention and moisture resistance against daily espresso steam.'
      },
      {
        question: 'Which width should I choose for my British kitchen, utility alcove, or dining room?',
        answer: 'Our 90–93 cm compact modules fit neatly into Victorian and Edwardian kitchen alcoves or apartment hallways; 130–140 cm single-vitrine and wide-worktop units suit standard kitchen-diners; and 170 cm twin-vitrine consoles create a commanding architectural centrepiece in open-plan living and dining rooms.'
      },
      {
        question: 'Is the worktop clearance suitable for bean-to-cup espresso machines and integrated LED lighting?',
        answer: 'Yes. Concealed daylight LED illumination (contactless hand-wave sensor or touch sensor) is fitted as standard across our arched and glazed series, and the 56–65 cm vertical alcove clearance comfortably accommodates domestic espresso machines, grinders, pour-over stands, and boiling-water taps.'
      },
      {
        question: 'How are the coffee corners packaged, delivered, and installed in the UK?',
        answer: 'All units are exported in reinforced shock-absorbing crates directly to UK mainland postcodes with numbered assembly diagrams and pre-drilled soft-close hinge and runner fittings. You can request a direct single-unit or multi-unit trade quote via WhatsApp or our enquiry desk.'
      }
    ],
    publishedAt: '2026-02-01T10:00:00+00:00',
    modifiedAt: '2026-12-01T12:00:00+00:00',
    bodyContentHash: 'uk-cc-hub-2026-12-v2',
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'Coffee Corners', item: '/coffee-corners/' }
    ],
    mobile: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      primaryAction: 'form',
      bottomNavEnabled: true,
      thumbZonePosition: 'bottom-center',
      touchTargetsValidated: true,
      horizontalScrollFree: true,
      thumbSafeHeroAnswer: true,
      voiceQueryPatterns: [
        'Where can I buy a bespoke MDF home coffee corner cabinet in the UK?',
        'What sizes do Cabivella home coffee corners come in?'
      ],
      speakableSelectors: ['#hero-answer-engine', '#ev-col-title', 'main h1'],
      pwaInstallable: true
    },
    mobileCwvBudget: { lcpMs: 1600, inpMs: 85, cls: 0.01, ttfbMs: 130, htmlKb: 50 }
  },
  {
    route: '/collections/',
    locale: 'en-GB',
    role: 'hub',
    indexDirective: 'index, follow',
    canonicalRoute: '/collections/',
    title: 'Bespoke Cabinetry, Cupboards & Fitted Storage | Cabivella UK',
    metaDescription: 'Explore Cabivella collections: in-frame kitchens, bespoke cupboards, fitted wooden storage, bathroom vanities and larder suites built for British homes.',
    h1: 'Considered cabinetry, crafted to measure.',
    image: '/assets/img/models/shaker-kitchens.webp',
    primaryIntent: 'Browse all six core UK bespoke cabinetry collections and model specifications.',
    primaryEntity: {
      id: 'https://cabivella.co.uk/collections/#collection',
      name: 'Cabivella Architectural Cabinetry Collections',
      type: 'CollectionPage',
      sameAs: ['https://cabivella.co.uk/#organization']
    },
    semanticTriples: [
      { subject: 'Cabivella Collections', predicate: 'includesCategory', object: 'In-Frame & Handleless Kitchens, Bespoke Cupboards, Bathrooms & Fitted Storage' }
    ],
    heroAnswerEngine: 'Cabivella collections span six dedicated architectural joinery disciplines: bespoke in-frame and handleless kitchens, AquaShield moisture-sealed bathroom vanities, bespoke cupboards and concealed pantry larders, integrated coffee stations and 32 MDF coffee corners, floor-to-ceiling fitted wooden storage, and custom replacement kitchen doors.',
    keywords: [
      'bespoke cabinetry collections uk',
      'bespoke cupboards',
      'fitted wooden storage'
    ],
    publishedAt: '2026-01-20T10:00:00+00:00',
    modifiedAt: '2026-12-01T12:00:00+00:00',
    bodyContentHash: 'uk-collections-2026-12-v2',
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'Collections', item: '/collections/' }
    ],
    mobile: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      primaryAction: 'navigate',
      bottomNavEnabled: true,
      thumbZonePosition: 'bottom-center',
      touchTargetsValidated: true,
      horizontalScrollFree: true,
      thumbSafeHeroAnswer: true,
      voiceQueryPatterns: ['What bespoke cabinetry collections does Cabivella offer in the UK?'],
      speakableSelectors: ['#hero-answer-engine', 'main h1'],
      pwaInstallable: true
    },
    mobileCwvBudget: { lcpMs: 1600, inpMs: 85, cls: 0.01, ttfbMs: 130, htmlKb: 48 }
  },
  {
    route: '/collections/kitchens/',
    locale: 'en-GB',
    role: 'category',
    indexDirective: 'index, follow',
    canonicalRoute: '/collections/kitchens/',
    title: 'Bespoke & In-Frame Kitchens | London & UK | Cabivella UK',
    metaDescription: 'Made-to-measure bespoke kitchens, solid timber in-frame kitchens for Wimbledon Village and London homes, and modern handleless suites. Get a 48h estimate.',
    h1: 'KITCHENS',
    image: '/assets/img/home-category-kitchens.webp',
    primaryIntent: 'Commission bespoke handleless and solid timber in-frame kitchens for UK properties.',
    primaryEntity: {
      id: 'https://cabivella.co.uk/collections/kitchens/#collection',
      name: 'Cabivella Bespoke & In-Frame Kitchens',
      type: 'CollectionPage',
      sameAs: ['https://cabivella.co.uk/#organization']
    },
    semanticTriples: [
      { subject: 'Cabivella Kitchens', predicate: 'providesStyle', object: '22mm Solid Hardwood In-Frame Shaker and Recessed Gola Handleless' },
      { subject: 'Cabivella Kitchens', predicate: 'servesLocation', object: 'Wimbledon Village SW19, Greater London and United Kingdom' }
    ],
    heroAnswerEngine: 'Cabivella bespoke kitchens unite millimetre-accurate spatial engineering across solid hardwood in-frame Shaker cabinetry, tactile fluted timber islands, and minimalist Gola handleless runs. Tailored for period residences in Wimbledon Village (SW19), Richmond, Kensington and across Britain, our 18mm BS 6222-2 carcasses pair dovetailed oak drawers with Blum soft-close hardware and 4 to 6 week direct UK delivery.',
    keywords: [
      'in-frame kitchens wimbledon village',
      'bespoke kitchens london',
      'made to measure kitchen cabinetry uk'
    ],
    faqs: [
      {
        question: 'What distinguishes a Cabivella in-frame kitchen for Wimbledon Village period homes?',
        answer: 'Our Wimbledon Village In-Frame Shaker specification seats each 20mm solid timber door leaf inside a rigid 22mm mortise-and-tenon hardwood outer frame, preventing seasonal movement and matching Victorian and Edwardian architectural joinery in SW19.'
      },
      {
        question: 'How quickly are bespoke in-frame and handleless kitchens delivered to London?',
        answer: 'Following CAD sign-off, rigid factory-assembled kitchen cabinets and islands are crated and delivered direct to London and UK residential sites within 4 to 6 weeks, with itemised quotes issued in 48 hours.'
      }
    ],
    publishedAt: '2026-02-01T11:00:00+00:00',
    modifiedAt: '2026-12-01T12:00:00+00:00',
    bodyContentHash: 'uk-kitchens-2026-12-v2',
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'Collections', item: '/collections/' },
      { name: 'Kitchens', item: '/collections/kitchens/' }
    ],
    mobile: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      primaryAction: 'form',
      bottomNavEnabled: true,
      thumbZonePosition: 'bottom-center',
      touchTargetsValidated: true,
      horizontalScrollFree: true,
      thumbSafeHeroAnswer: true,
      voiceQueryPatterns: [
        'Who supplies bespoke in-frame kitchens in Wimbledon Village?',
        'How long does a bespoke kitchen from Cabivella take to deliver?'
      ],
      speakableSelectors: ['#hero-answer-engine', 'main h1'],
      pwaInstallable: true
    },
    mobileCwvBudget: { lcpMs: 1600, inpMs: 85, cls: 0.01, ttfbMs: 130, htmlKb: 50 }
  },
  {
    route: '/collections/kitchens/wimbledon-village-in-frame-shaker/',
    locale: 'en-GB',
    role: 'service',
    indexDirective: 'index, follow',
    canonicalRoute: '/collections/kitchens/wimbledon-village-in-frame-shaker/',
    title: 'Wimbledon Village In-Frame Shaker Kitchens | Cabivella UK',
    metaDescription: 'Bespoke solid timber in-frame kitchens designed for Wimbledon Village (SW19) period homes. 22mm mortise-and-tenon frames, dovetailed oak and 48h estimates.',
    h1: 'Wimbledon Village Solid Timber In-Frame Shaker Kitchen',
    image: '/assets/img/models/kitchen_suites/blenheim-grand-manor_1.webp',
    primaryIntent: 'Commission solid timber in-frame Shaker kitchens for Wimbledon Village SW19 and South West London period residences.',
    primaryEntity: {
      id: 'https://cabivella.co.uk/collections/kitchens/wimbledon-village-in-frame-shaker/#service',
      name: 'Wimbledon Village Solid Timber In-Frame Shaker Kitchen',
      type: 'Service',
      sameAs: ['https://cabivella.co.uk/#organization']
    },
    semanticTriples: [
      { subject: 'Wimbledon Village In-Frame Shaker Kitchen', predicate: 'featuresConstruction', object: '22mm Mortise-and-Tenon Solid Hardwood Outer Frame' },
      { subject: 'Wimbledon Village In-Frame Shaker Kitchen', predicate: 'tailoredForArea', object: 'Wimbledon Village SW19, Merton and South West London' }
    ],
    heroAnswerEngine: 'The Wimbledon Village Solid Timber In-Frame Shaker Kitchen is engineered specifically for Victorian, Edwardian and Conservation Area residences across Wimbledon Village (SW19) and South West London. Each 20mm five-piece hardwood door sits flush inside a rigid 22mm beaded timber frame, paired with solid dovetailed oak drawers, 60mm chimney-breast scribing, pocket-door breakfast cupboards and 50kg Blum Legrabox runners.',
    keywords: [
      'in-frame kitchens wimbledon village',
      'shaker kitchen sw19',
      'solid timber kitchen london'
    ],
    faqs: [
      {
        question: 'Can the Wimbledon Village In-Frame Kitchen be scribed to high Edwardian ceilings and chimney alcoves in SW19?',
        answer: 'Yes. Every carcass and tall pantry elevation is manufactured to exact architectural survey heights up to 3000mm with custom cornice moulds and 60mm solid timber scribing stiles for out-of-plumb period walls.'
      },
      {
        question: 'Which hinge and finish options are available on Cabivella in-frame kitchens?',
        answer: 'Clients can specify exposed solid brass or satin nickel butt hinges for heritage authenticity, or concealed Blum soft-close hinges, finished in bespoke colour-matched silk-matt polyurethane lacquer or natural oiled oak.'
      }
    ],
    publishedAt: '2026-03-10T10:00:00+00:00',
    modifiedAt: '2026-12-01T12:00:00+00:00',
    bodyContentHash: 'uk-wimbledon-inframe-2026-12-v2',
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'Collections', item: '/collections/' },
      { name: 'Kitchens', item: '/collections/kitchens/' },
      { name: 'Wimbledon Village In-Frame Shaker', item: '/collections/kitchens/wimbledon-village-in-frame-shaker/' }
    ],
    mobile: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      primaryAction: 'form',
      bottomNavEnabled: true,
      thumbZonePosition: 'bottom-center',
      touchTargetsValidated: true,
      horizontalScrollFree: true,
      thumbSafeHeroAnswer: true,
      voiceQueryPatterns: [
        'Where can I commission in-frame kitchens in Wimbledon Village?'
      ],
      speakableSelectors: ['#hero-answer-engine', 'main h1'],
      pwaInstallable: true
    },
    mobileCwvBudget: { lcpMs: 1600, inpMs: 85, cls: 0.01, ttfbMs: 130, htmlKb: 50 }
  },
  {
    route: '/collections/bathrooms/',
    locale: 'en-GB',
    role: 'category',
    indexDirective: 'index, follow',
    canonicalRoute: '/collections/bathrooms/',
    title: 'Architectural Bathroom Vanity Suites | Cabivella UK',
    metaDescription: 'Bespoke bathroom vanities and moisture-sealed storage joinery. AquaShield thermo-fused protection designed for luxury UK residential bathrooms.',
    h1: 'Bespoke Bathroom Vanity Suites',
    image: '/assets/img/home-category-bathrooms.webp',
    primaryIntent: 'Explore moisture-resistant bespoke bathroom vanity cabinetry and laundry armoires across 8 UK design collections.',
    primaryEntity: {
      id: 'https://cabivella.co.uk/collections/bathrooms/#collection',
      name: 'Cabivella Architectural Bathroom Vanity Suites',
      type: 'CollectionPage',
      sameAs: ['https://cabivella.co.uk/#organization']
    },
    semanticTriples: [
      { subject: 'Cabivella Bathroom Vanities', predicate: 'featuresTechnology', object: 'AquaShield Moisture-Resistant Core & PUR Edging' }
    ],
    heroAnswerEngine: 'Cabivella architectural bathroom suites pair thermo-fused moisture-resistant cores and PUR edge sealing with fluted timber, monolith lacquer and concealed laundry towers. Engineered to tolerate daily British bathroom humidity, every unit arrives rigid and pre-assembled with heavy-duty wall brackets and Austrian soft-close drawer mechanics.',
    faqs: [
      {
        question: 'Are Cabivella bathroom vanity cabinets sealed against daily steam and wetroom humidity?',
        answer: 'Yes. Carcasses use high-density moisture-resistant cores sealed with zero-joint PUR edge banding and multi-coat polyurethane lacquers designed for humid British bathrooms.'
      },
      {
        question: 'Can bathroom vanity widths and basin cut-outs be tailored to compact cloakrooms?',
        answer: 'Yes. Across our 8 design series, we manufacture compact cloakroom vanities from 450mm up to 1800mm double-basin architectural consoles tailored to your waste and tap layout.'
      }
    ],
    publishedAt: '2026-02-05T09:30:00+00:00',
    modifiedAt: '2026-12-01T12:00:00+00:00',
    bodyContentHash: 'uk-bathrooms-2026-12-v2',
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'Collections', item: '/collections/' },
      { name: 'Bathrooms', item: '/collections/bathrooms/' }
    ],
    mobile: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      primaryAction: 'form',
      bottomNavEnabled: true,
      thumbZonePosition: 'bottom-center',
      touchTargetsValidated: true,
      horizontalScrollFree: true,
      thumbSafeHeroAnswer: true,
      voiceQueryPatterns: ['Are Cabivella bathroom vanities moisture resistant?'],
      speakableSelectors: ['#hero-answer-engine', 'main h1'],
      pwaInstallable: true
    },
    mobileCwvBudget: { lcpMs: 1600, inpMs: 85, cls: 0.01, ttfbMs: 130, htmlKb: 50 }
  },
  {
    route: '/collections/pantry-larder/',
    locale: 'en-GB',
    role: 'category',
    indexDirective: 'index, follow',
    canonicalRoute: '/collections/pantry-larder/',
    title: 'Bespoke Cupboards, Pantry & Larder Joinery | Cabivella UK',
    metaDescription: 'Handcrafted bespoke cupboards, full-height pantry larders and pocket-door storage joinery built to exact UK room dimensions. Request a 48h project quote.',
    h1: 'Pantry & Larder',
    image: '/images/pantry-storage/pocket_system_1.webp',
    primaryIntent: 'Commission bespoke pantry cupboards, disappearing pocket-door breakfast larders and walk-in storage rooms.',
    primaryEntity: {
      id: 'https://cabivella.co.uk/collections/pantry-larder/#collection',
      name: 'Cabivella Bespoke Cupboards & Pantry Larders',
      type: 'CollectionPage',
      sameAs: ['https://cabivella.co.uk/#organization']
    },
    semanticTriples: [
      { subject: 'Cabivella Pantry Joinery', predicate: 'incorporatesFeature', object: 'Bi-Fold Pocket Doors, Solid Oak Spice Racks and Quartz Cold Shelves' }
    ],
    heroAnswerEngine: 'Cabivella bespoke cupboards, walk-in pantries and pocket-door larder suites combine made-to-measure 18mm rigid carcasses with smooth retractable doors, solid European oak dovetailed drawers, door-mounted spice racks, 3000K LED strips and honed quartz cold shelves crafted for British kitchens and utility rooms.',
    keywords: [
      'bespoke pantry cupboards uk',
      'pocket door breakfast larder',
      'bespoke cupboards london'
    ],
    faqs: [
      {
        question: 'Can Cabivella manufacture bespoke cupboards for awkward alcoves, utility rooms and hallways?',
        answer: 'Yes. We engineer custom-width and custom-depth bespoke cupboards from 300mm slimline utility stores up to 2400mm double-armoire pantry suites, delivered pre-assembled for rapid UK site installation.'
      },
      {
        question: 'Do bespoke pantry cupboards include solid wood internal drawers and pocket doors?',
        answer: 'Yes. Specifiers can configure retractable pocket doors, solid oak spice racks, cold marble or quartz pastry shelves, and 50kg Blum soft-close pull-out larder trays.'
      }
    ],
    publishedAt: '2026-02-10T12:00:00+00:00',
    modifiedAt: '2026-12-01T12:00:00+00:00',
    bodyContentHash: 'uk-pantry-2026-12-v2',
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'Collections', item: '/collections/' },
      { name: 'Pantry & Larder', item: '/collections/pantry-larder/' }
    ],
    mobile: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      primaryAction: 'form',
      bottomNavEnabled: true,
      thumbZonePosition: 'bottom-center',
      touchTargetsValidated: true,
      horizontalScrollFree: true,
      thumbSafeHeroAnswer: true,
      voiceQueryPatterns: ['Does Cabivella build bespoke pantry cupboards with pocket doors in the UK?'],
      speakableSelectors: ['#hero-answer-engine', 'main h1'],
      pwaInstallable: true
    },
    mobileCwvBudget: { lcpMs: 1600, inpMs: 85, cls: 0.01, ttfbMs: 130, htmlKb: 50 }
  },
  {
    route: '/collections/coffee-stations/',
    locale: 'en-GB',
    role: 'category',
    indexDirective: 'index, follow',
    canonicalRoute: '/collections/coffee-stations/',
    title: 'Bespoke Integrated Coffee Stations | Cabivella UK',
    metaDescription: 'Made-to-measure integrated coffee stations and pocket-door breakfast cupboards crafted for UK kitchens. Seamless housing for espresso setups & cabinetry.',
    h1: 'Coffee Stations',
    image: '/images/coffee-stations/tmc_park_residences_1.webp',
    primaryIntent: 'Commission integrated pocket-door and architectural built-in coffee station cabinetry for UK kitchens.',
    primaryEntity: {
      id: 'https://cabivella.co.uk/collections/coffee-stations/#collection',
      name: 'Cabivella Integrated Coffee Stations',
      type: 'CollectionPage',
      sameAs: ['https://cabivella.co.uk/#organization']
    },
    semanticTriples: [
      { subject: 'Cabivella Coffee Stations', predicate: 'supportsIntegration', object: 'Pocket-Door Retractable Facades, Power Conduits and Steam Ventilation' }
    ],
    heroAnswerEngine: 'Cabivella integrated coffee stations enclose espresso machines and grinders inside kitchen runs behind smooth bi-folding pocket doors or smoked glass display towers, featuring quartz preparation decks, rear convection channels and dedicated UK BS 1363 socket routing.',
    publishedAt: '2026-02-12T14:00:00+00:00',
    modifiedAt: '2026-12-01T12:00:00+00:00',
    bodyContentHash: 'uk-coffee-stations-2026-12-v2',
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'Collections', item: '/collections/' },
      { name: 'Coffee Stations', item: '/collections/coffee-stations/' }
    ],
    mobile: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      primaryAction: 'form',
      bottomNavEnabled: true,
      thumbZonePosition: 'bottom-center',
      touchTargetsValidated: true,
      horizontalScrollFree: true,
      thumbSafeHeroAnswer: true,
      voiceQueryPatterns: ['How can I integrate a hidden coffee station into a bespoke UK kitchen?'],
      speakableSelectors: ['#hero-answer-engine', 'main h1'],
      pwaInstallable: true
    },
    mobileCwvBudget: { lcpMs: 1600, inpMs: 85, cls: 0.01, ttfbMs: 130, htmlKb: 49 }
  },
  {
    route: '/collections/fitted-storage/',
    locale: 'en-GB',
    role: 'category',
    indexDirective: 'index, follow',
    canonicalRoute: '/collections/fitted-storage/',
    title: 'Fitted Wooden Storage & Bespoke Alcove Cupboards | Cabivella',
    metaDescription: 'Made-to-measure fitted storage, solid oak wardrobes and bespoke alcove cupboards crafted to BS 6222-2 for London and UK period homes. Get a 48h quote.',
    h1: 'Fitted Storage',
    image: '/assets/img/hero/cabivella-bespoke-fitted-storage-alcove-media-hero.webp',
    primaryIntent: 'Commission floor-to-ceiling fitted wardrobes, fitted wooden storage and bespoke alcove cupboards for UK period and contemporary homes.',
    primaryEntity: {
      id: 'https://cabivella.co.uk/collections/fitted-storage/#collection',
      name: 'Cabivella Fitted Storage & Wardrobes',
      type: 'CollectionPage',
      sameAs: ['https://cabivella.co.uk/#organization']
    },
    semanticTriples: [
      { subject: 'Cabivella Fitted Storage', predicate: 'maximizesSpace', object: 'Floor-to-Ceiling Wardrobes, Chimney Alcoves and Bespoke Cupboards' }
    ],
    heroAnswerEngine: 'Cabivella fitted storage and fitted wooden storage joinery transforms chimney alcoves, bedrooms and dressing rooms with floor-to-ceiling precision. Crafted from FSC European oak, smoked ash, walnut veneers and 18mm BS 6222-2 cores with 60mm solid scribing stiles, every run fits out-of-plumb British period walls cleanly.',
    keywords: [
      'fitted wardrobes uk',
      'fitted wooden storage',
      'bespoke alcove cupboards london'
    ],
    faqs: [
      {
        question: 'What timber species are used in Cabivella fitted wooden storage and bespoke alcove cupboards?',
        answer: 'We craft fitted wooden storage from FSC-certified European oak, smoked ash and American black walnut veneers bonded over rigid 18mm E1 moisture-resistant cores, alongside spray-lacquered Shaker and fluted timber fronts.'
      },
      {
        question: 'How does Cabivella fitted storage accommodate uneven Victorian and Georgian walls?',
        answer: 'Every fitted storage run is supplied with 60mm solid scribing stiles and top filler fascias so your site carpenter achieves a shadow-free floor-to-ceiling fit against sloped ceilings and chimney breasts.'
      }
    ],
    publishedAt: '2026-02-15T16:00:00+00:00',
    modifiedAt: '2026-12-01T12:00:00+00:00',
    bodyContentHash: 'uk-fitted-storage-2026-12-v2',
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'Collections', item: '/collections/' },
      { name: 'Fitted Storage', item: '/collections/fitted-storage/' }
    ],
    mobile: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      primaryAction: 'form',
      bottomNavEnabled: true,
      thumbZonePosition: 'bottom-center',
      touchTargetsValidated: true,
      horizontalScrollFree: true,
      thumbSafeHeroAnswer: true,
      voiceQueryPatterns: ['Can Cabivella build fitted wooden storage for uneven Victorian chimney alcoves?'],
      speakableSelectors: ['#hero-answer-engine', 'main h1'],
      pwaInstallable: true
    },
    mobileCwvBudget: { lcpMs: 1600, inpMs: 85, cls: 0.01, ttfbMs: 130, htmlKb: 50 }
  },
  {
    route: '/collections/kitchen-doors/',
    locale: 'en-GB',
    role: 'category',
    indexDirective: 'index, follow',
    canonicalRoute: '/collections/kitchen-doors/',
    title: 'Bespoke Replacement Kitchen Doors & Fronts | Cabivella UK',
    metaDescription: 'Upgrade existing kitchen cabinetry with custom replacement doors. Custom shaker, slab and fluted front panels drilled to exact hinge centres.',
    h1: 'Kitchen Doors',
    image: '/assets/img/home-category-kitchen-doors.webp',
    primaryIntent: 'Order made-to-measure Shaker, handleless and fluted replacement kitchen cabinet doors drilled to custom hinge centres.',
    primaryEntity: {
      id: 'https://cabivella.co.uk/collections/kitchen-doors/#collection',
      name: 'Cabivella Replacement Kitchen Doors',
      type: 'CollectionPage',
      sameAs: ['https://cabivella.co.uk/#organization']
    },
    semanticTriples: [
      { subject: 'Cabivella Replacement Doors', predicate: 'drilledTo', object: 'Custom 35mm Cup Hinge Centres and IKEA Metod Compatibility' }
    ],
    heroAnswerEngine: 'Cabivella custom replacement kitchen doors refresh existing sound carcasses with precision-milled Shaker, handleless J-pull, slab and fluted timber fronts pre-drilled to exact 35mm hinge centres in raw primed MDF, silk-matt polyurethane lacquer or natural wood veneers.',
    publishedAt: '2026-02-18T13:00:00+00:00',
    modifiedAt: '2026-12-01T12:00:00+00:00',
    bodyContentHash: 'uk-kitchen-doors-2026-12-v2',
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'Collections', item: '/collections/' },
      { name: 'Kitchen Doors', item: '/collections/kitchen-doors/' }
    ],
    mobile: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      primaryAction: 'form',
      bottomNavEnabled: true,
      thumbZonePosition: 'bottom-center',
      touchTargetsValidated: true,
      horizontalScrollFree: true,
      thumbSafeHeroAnswer: true,
      voiceQueryPatterns: ['Can I order made-to-measure replacement Shaker kitchen doors in the UK?'],
      speakableSelectors: ['#hero-answer-engine', 'main h1'],
      pwaInstallable: true
    },
    mobileCwvBudget: { lcpMs: 1600, inpMs: 85, cls: 0.01, ttfbMs: 130, htmlKb: 48 }
  },
  {
    route: '/materials/',
    locale: 'en-GB',
    role: 'service',
    indexDirective: 'index, follow',
    canonicalRoute: '/materials/',
    title: 'Cabinetry Materials, Solid Timber & Hardware | Cabivella UK',
    metaDescription: 'Explore FSC European oak, moisture-resistant core panels, polyurethane lacquers and Austrian Blum hardware engineered into every Cabivella cabinet.',
    h1: 'Engineered for the life of a room',
    image: '/assets/img/concept-kitchen.webp',
    primaryIntent: 'Inspect timber species, moisture-resistant cores, lacquers and motion hardware used in Cabivella UK cabinetry.',
    primaryEntity: {
      id: 'https://cabivella.co.uk/materials/#service',
      name: 'Cabivella Materials & Hardware Specification',
      type: 'Service',
      sameAs: ['https://cabivella.co.uk/#organization']
    },
    semanticTriples: [
      { subject: 'Cabivella Substrates', predicate: 'kilnDriedTo', object: '8–10% Equilibrium Moisture Content for UK Central Heating' }
    ],
    heroAnswerEngine: 'Cabivella specifies E1 low-emission moisture-resistant MDF, marine-grade birch plywood, and kiln-dried European ash and oak (8–10% moisture target) paired with multi-coat oven-cured polyurethane lacquers and Austrian Blum soft-close hardware.',
    publishedAt: '2026-02-20T10:00:00+00:00',
    modifiedAt: '2026-12-01T12:00:00+00:00',
    bodyContentHash: 'uk-materials-2026-12-v2',
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'Materials & Finishes', item: '/materials/' }
    ],
    mobile: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      primaryAction: 'navigate',
      bottomNavEnabled: true,
      thumbZonePosition: 'bottom-center',
      touchTargetsValidated: true,
      horizontalScrollFree: true,
      thumbSafeHeroAnswer: true,
      voiceQueryPatterns: ['What wood and moisture-resistant boards does Cabivella use?'],
      speakableSelectors: ['#hero-answer-engine', 'main h1'],
      pwaInstallable: true
    },
    mobileCwvBudget: { lcpMs: 1550, inpMs: 80, cls: 0.01, ttfbMs: 130, htmlKb: 46 }
  },
  {
    route: '/our-story/',
    locale: 'en-GB',
    role: 'article',
    indexDirective: 'index, follow',
    canonicalRoute: '/our-story/',
    title: 'Our Story & Direct UK Joinery Manufacturing | Cabivella UK',
    metaDescription: 'Discover Cabivella: workshop-direct bespoke cabinetry uniting specialised Turkish timber workshops with British domestic architecture.',
    h1: 'Turkish craftsmanship. Considered British homes.',
    image: '/assets/img/istanbul-heritage-panorama@2x.webp',
    primaryIntent: 'Learn about Cabivella workshop provenance, manufacturing standards and direct UK project oversight.',
    primaryEntity: {
      id: 'https://cabivella.co.uk/our-story/#article',
      name: 'Cabivella Workshop Provenance & UK Supply Model',
      type: 'Article',
      sameAs: ['https://cabivella.co.uk/#organization']
    },
    semanticTriples: [
      { subject: 'Cabivella UK', predicate: 'combines', object: 'Turkish Timber Joinery Workshops with Direct UK Logistics' }
    ],
    heroAnswerEngine: 'Cabivella operates on a transparent workshop-direct model: bespoke cabinetry is designed to British architectural proportions—Victorian alcoves, Edwardian dining rooms and contemporary London extensions—manufactured in specialised 5-axis CNC Turkish workshops and shipped in reinforced protective crating direct to UK homes and trade sites.',
    publishedAt: '2026-02-22T09:00:00+00:00',
    modifiedAt: '2026-12-01T12:00:00+00:00',
    bodyContentHash: 'uk-story-2026-12-v2',
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'Our Story', item: '/our-story/' }
    ],
    mobile: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      primaryAction: 'navigate',
      bottomNavEnabled: true,
      thumbZonePosition: 'bottom-center',
      touchTargetsValidated: true,
      horizontalScrollFree: true,
      thumbSafeHeroAnswer: true,
      voiceQueryPatterns: ['Where is Cabivella cabinetry manufactured and how does it reach the UK?'],
      speakableSelectors: ['#hero-answer-engine', 'main h1'],
      pwaInstallable: true
    },
    mobileCwvBudget: { lcpMs: 1600, inpMs: 80, cls: 0.01, ttfbMs: 130, htmlKb: 47 }
  },
  {
    route: '/trade/',
    locale: 'en-GB',
    role: 'service',
    indexDirective: 'index, follow',
    canonicalRoute: '/trade/',
    title: 'Trade & Architectural Cabinetry Supply UK | Cabivella UK',
    metaDescription: 'Trade supply, volume pricing and made-to-measure cabinetry fabrication for UK architects, interior designers and property developers. Get a 48h tender quote.',
    h1: 'Architectural Joinery for Trade Professionals',
    image: '/assets/img/homepage-hero-approved.webp',
    primaryIntent: 'Partner with Cabivella Trade for UK architectural tender pricing, custom sample boxes and volume cabinetry production.',
    primaryEntity: {
      id: 'https://cabivella.co.uk/trade/#service',
      name: 'Cabivella UK Trade & Specifier Supply',
      type: 'Service',
      sameAs: ['https://cabivella.co.uk/#organization']
    },
    semanticTriples: [
      { subject: 'Cabivella Trade', predicate: 'servesProfession', object: 'UK Architects, Interior Designers, Builders and Property Developers' }
    ],
    heroAnswerEngine: 'Cabivella Trade provides factory-direct architectural cabinetry procurement for UK architects, interior designers, prime residential developers and builders. Trade partners receive itemised 48-hour tender costings from DWG or PDF schedules, studio swatch boxes, tiered volume margins and tracked crated delivery to UK sites.',
    keywords: [
      'trade bespoke cabinetry uk',
      'architectural joinery supplier london',
      'wholesale kitchens uk developers'
    ],
    faqs: [
      {
        question: 'Can UK architects and builders submit DWG or PDF schedules for multi-unit pricing?',
        answer: 'Yes. Send your architectural elevations, DWG layouts or room schedules via our trade form or enquiries@cabivella.co.uk to receive an itemised project quotation within 48 business hours.'
      },
      {
        question: 'Do you provide timber and lacquer sample boxes for UK design studios?',
        answer: 'Yes. Registered UK architects, interior designers and developers can request complimentary timber veneer blocks, spray-lacquered door samples and hardware swatches delivered to their studio.'
      }
    ],
    publishedAt: '2026-02-25T11:00:00+00:00',
    modifiedAt: '2026-12-01T12:00:00+00:00',
    bodyContentHash: 'uk-trade-2026-12-v2',
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'Trade & Professionals', item: '/trade/' }
    ],
    mobile: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      primaryAction: 'call',
      bottomNavEnabled: true,
      thumbZonePosition: 'bottom-center',
      touchTargetsValidated: true,
      horizontalScrollFree: true,
      thumbSafeHeroAnswer: true,
      voiceQueryPatterns: ['How do UK architects and builders open a trade account with Cabivella?'],
      speakableSelectors: ['#hero-answer-engine', 'main h1'],
      pwaInstallable: true
    },
    mobileCwvBudget: { lcpMs: 1600, inpMs: 85, cls: 0.01, ttfbMs: 130, htmlKb: 48 }
  },
  {
    route: '/guides/',
    locale: 'en-GB',
    role: 'hub',
    indexDirective: 'index, follow',
    canonicalRoute: '/guides/',
    title: 'UK Bespoke Kitchen & Cabinetry Planning Guides | Cabivella',
    metaDescription: 'Technical planning guides for UK homeowners and architects: bespoke kitchen costs (£), period alcove sizing, and direct UK crated delivery timelines.',
    h1: 'UK Cabinetry & Architectural Joinery Guides',
    image: '/assets/img/concept-kitchen.webp',
    primaryIntent: 'Read objective technical planning guides covering UK bespoke kitchen pricing, alcove storage tolerances and workshop-direct delivery.',
    primaryEntity: {
      id: 'https://cabivella.co.uk/guides/#collection',
      name: 'Cabivella UK Technical Joinery Guides',
      type: 'CollectionPage',
      sameAs: ['https://cabivella.co.uk/#organization']
    },
    semanticTriples: [
      { subject: 'Cabivella UK Guides', predicate: 'coversTopics', object: 'UK Kitchen Investment Benchmarks, Alcove Scribing and Customs Logistics' }
    ],
    heroAnswerEngine: 'Cabivella technical planning guides equip UK homeowners, architects and builders with practical millimetric dimensions, material comparison tables, indicative GBP (£) project investment ranges, and transparent logistics workflows before requesting a custom joinery quotation.',
    publishedAt: '2026-12-01T09:00:00+00:00',
    modifiedAt: '2026-12-01T12:00:00+00:00',
    bodyContentHash: 'uk-guides-hub-2026-12',
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'UK Joinery Guides', item: '/guides/' }
    ],
    mobile: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      primaryAction: 'navigate',
      bottomNavEnabled: true,
      thumbZonePosition: 'bottom-center',
      touchTargetsValidated: true,
      horizontalScrollFree: true,
      thumbSafeHeroAnswer: true,
      voiceQueryPatterns: ['Where can I find Cabivella UK bespoke kitchen pricing and measurement guides?'],
      speakableSelectors: ['#hero-answer-engine', 'main h1'],
      pwaInstallable: true
    },
    mobileCwvBudget: { lcpMs: 1550, inpMs: 80, cls: 0.01, ttfbMs: 120, htmlKb: 46 }
  },
  {
    route: '/guides/bespoke-kitchen-cost-guide-uk/',
    locale: 'en-GB',
    role: 'article',
    indexDirective: 'index, follow',
    canonicalRoute: '/guides/bespoke-kitchen-cost-guide-uk/',
    title: 'Bespoke & In-Frame Kitchen Cost Guide UK | Cabivella',
    metaDescription: 'Clear GBP (£) guide to bespoke in-frame and handleless kitchen costs in the UK, comparing carcass specs, timber grades, hardware & workshop-direct savings.',
    h1: 'Bespoke & In-Frame Kitchen Cost Guide for UK Homes',
    image: '/assets/img/models/kitchen_suites/blenheim-grand-manor_1.webp',
    primaryIntent: 'Understand real UK pricing drivers, GBP investment brackets and material specifications for bespoke in-frame and handleless kitchens.',
    primaryEntity: {
      id: 'https://cabivella.co.uk/guides/bespoke-kitchen-cost-guide-uk/#article',
      name: 'Bespoke & In-Frame Kitchen Cost Guide UK',
      type: 'Article',
      sameAs: ['https://cabivella.co.uk/#organization']
    },
    semanticTriples: [
      { subject: 'Workshop-Direct UK Kitchens', predicate: 'eliminates', object: 'Multi-Tier High-Street Showroom Retail Markups' }
    ],
    heroAnswerEngine: 'In the UK, supply-only bespoke cabinetry costs vary primarily by construction method (22mm solid hardwood in-frame Shaker vs 18mm recessed Gola handleless), carcass core density (18mm MR-MDF or birch ply vs 15mm chipboard), lacquer curing stages and drawer box joinery. Direct-from-workshop manufacturing allows UK homeowners and builders to invest budget into timber thickness and Blum hardware rather than high-street showroom overheads.',
    faqs: [
      {
        question: 'Why does solid timber in-frame Shaker cabinetry cost more than standard lay-on kitchens?',
        answer: 'In-frame Shaker kitchens require a separate 22mm mortise-and-tenon solid hardwood frame around every opening, precise hand-scribed door tolerances, and dovetailed solid timber drawer boxes—adding joinery hours and solid wood volume compared with frameless lay-on doors.'
      },
      {
        question: 'What is included in a Cabivella supply-only UK kitchen quotation?',
        answer: 'Each itemised quotation includes CAD elevation drawings, pre-assembled rigid 18mm BS 6222-2 carcasses, factory-fitted Blum hinges and drawer runners, matching plinths, end panels, 60mm scribing fillets, export crating and UK customs-cleared delivery.'
      }
    ],
    publishedAt: '2026-12-01T09:30:00+00:00',
    modifiedAt: '2026-12-01T12:00:00+00:00',
    bodyContentHash: 'uk-guide-kitchen-cost-2026-12',
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'UK Joinery Guides', item: '/guides/' },
      { name: 'Kitchen Cost Guide UK', item: '/guides/bespoke-kitchen-cost-guide-uk/' }
    ],
    mobile: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      primaryAction: 'form',
      bottomNavEnabled: true,
      thumbZonePosition: 'bottom-center',
      touchTargetsValidated: true,
      horizontalScrollFree: true,
      thumbSafeHeroAnswer: true,
      voiceQueryPatterns: ['What affects the cost of a bespoke in-frame kitchen in the UK?'],
      speakableSelectors: ['#hero-answer-engine', 'main h1'],
      pwaInstallable: true
    },
    mobileCwvBudget: { lcpMs: 1550, inpMs: 80, cls: 0.01, ttfbMs: 120, htmlKb: 48 }
  },
  {
    route: '/guides/bespoke-alcove-cupboards-fitted-storage-uk/',
    locale: 'en-GB',
    role: 'article',
    indexDirective: 'index, follow',
    canonicalRoute: '/guides/bespoke-alcove-cupboards-fitted-storage-uk/',
    title: 'Bespoke Alcove Cupboards & Fitted Storage UK Guide | Cabivella',
    metaDescription: 'Complete British period home guide to fitted alcove cupboards & wardrobes: chimney-breast depths, 60mm wall scribing, oak cores and installation notes.',
    h1: 'Bespoke Alcove Cupboards & Fitted Storage Guide for UK Homes',
    image: '/assets/img/hero/cabivella-bespoke-fitted-storage-alcove-media-hero.webp',
    primaryIntent: 'Plan made-to-measure chimney-breast alcove cupboards and floor-to-ceiling fitted wardrobes for Victorian, Edwardian and Georgian UK properties.',
    primaryEntity: {
      id: 'https://cabivella.co.uk/guides/bespoke-alcove-cupboards-fitted-storage-uk/#article',
      name: 'Bespoke Alcove Cupboards & Fitted Storage UK Guide',
      type: 'Article',
      sameAs: ['https://cabivella.co.uk/#organization']
    },
    semanticTriples: [
      { subject: 'Period Alcove Cabinetry', predicate: 'requires', object: '60mm Solid Scribing Stiles for Out-of-Plumb Plaster Walls' }
    ],
    heroAnswerEngine: 'Victorian and Edwardian chimney breasts across London and the UK rarely sit square or plumb, often drifting 15 to 35 mm from skirting to cornice. Purpose-made alcove cupboards and fitted wardrobes engineered with 60mm solid timber scribing fillets, adjustable levelling plinths and breathable rear ventilation voids allow local carpenters to achieve crisp built-in lines without warping.',
    faqs: [
      {
        question: 'What is the ideal depth for UK living room alcove cupboards vs bedroom wardrobes?',
        answer: 'Living room chimney-breast alcove cupboards typically sit between 350mm and 450mm deep to align flush with fireplace piers, whereas bedroom fitted wardrobes require 580mm to 620mm internal/overall depth to hang adult coats without sleeve crushing.'
      },
      {
        question: 'How should I measure an uneven Victorian alcove before requesting a quote?',
        answer: 'Measure width at three heights (skirting, waist and ceiling), depth at both left and right sides, and floor-to-ceiling height at front and back. Recording the tightest narrow width ensures rigid carcasses slide in cleanly while 60mm scribing trims close plaster gaps.'
      }
    ],
    publishedAt: '2026-12-01T10:00:00+00:00',
    modifiedAt: '2026-12-01T12:00:00+00:00',
    bodyContentHash: 'uk-guide-alcoves-2026-12',
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'UK Joinery Guides', item: '/guides/' },
      { name: 'Alcove & Fitted Storage Guide', item: '/guides/bespoke-alcove-cupboards-fitted-storage-uk/' }
    ],
    mobile: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      primaryAction: 'form',
      bottomNavEnabled: true,
      thumbZonePosition: 'bottom-center',
      touchTargetsValidated: true,
      horizontalScrollFree: true,
      thumbSafeHeroAnswer: true,
      voiceQueryPatterns: ['What depth should bespoke alcove cupboards be in a Victorian London home?'],
      speakableSelectors: ['#hero-answer-engine', 'main h1'],
      pwaInstallable: true
    },
    mobileCwvBudget: { lcpMs: 1550, inpMs: 80, cls: 0.01, ttfbMs: 120, htmlKb: 48 }
  },
  {
    route: '/guides/direct-workshop-delivery-uk-customs-fitting/',
    locale: 'en-GB',
    role: 'article',
    indexDirective: 'index, follow',
    canonicalRoute: '/guides/direct-workshop-delivery-uk-customs-fitting/',
    title: 'Direct Workshop Delivery to the UK: Customs & Fitting | Cabivella',
    metaDescription: 'How Cabivella delivers crated kitchens, coffee corners & fitted wardrobes from our Turkish joinery workshops to UK doors: lead times, customs & fitting.',
    h1: 'Workshop-Direct Delivery to the UK: Lead Times, Crating & Fitting',
    image: '/assets/img/homepage-hero-approved.webp',
    primaryIntent: 'Understand shipping timelines, UK customs clearance, rigid crated packaging and local installation prep for Cabivella cabinetry.',
    primaryEntity: {
      id: 'https://cabivella.co.uk/guides/direct-workshop-delivery-uk-customs-fitting/#article',
      name: 'Workshop-Direct UK Delivery, Customs & Fitting Guide',
      type: 'Article',
      sameAs: ['https://cabivella.co.uk/#organization']
    },
    semanticTriples: [
      { subject: 'Cabivella UK Logistics', predicate: 'deliversRigidModulesIn', object: '4 to 6 Weeks Following CAD Sign-Off' }
    ],
    heroAnswerEngine: 'Every Cabivella bespoke order follows a four-stage workshop-to-UK workflow: 48-hour itemised quotation, architectural CAD sign-off and UK swatch dispatch, 4 to 6 weeks of CNC fabrication and rigid dry-fit inspection (or 2 to 3 weeks on selected stocked coffee corner runs), followed by reinforced timber-crated road freight with coordinated UK customs clearance to your property.',
    faqs: [
      {
        question: 'Do Cabivella cabinets arrive flat-packed or pre-assembled?',
        answer: 'All kitchen, vanity, pantry and coffee corner carcasses are factory pre-assembled as rigid 18mm modules with hardware pre-fitted where practical, reducing on-site assembly errors and ensuring square tolerances.'
      },
      {
        question: 'Who handles installation once my cabinetry reaches my UK address?',
        answer: 'Cabivella operates on a supply-only workshop-direct basis, shipping with full elevation drawings, unit labels and 60mm scribing fillets so your appointed UK kitchen fitter, carpenter or main contractor installs efficiently.'
      }
    ],
    publishedAt: '2026-12-01T10:30:00+00:00',
    modifiedAt: '2026-12-01T12:00:00+00:00',
    bodyContentHash: 'uk-guide-delivery-2026-12',
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'UK Joinery Guides', item: '/guides/' },
      { name: 'UK Delivery & Fitting Guide', item: '/guides/direct-workshop-delivery-uk-customs-fitting/' }
    ],
    mobile: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      primaryAction: 'form',
      bottomNavEnabled: true,
      thumbZonePosition: 'bottom-center',
      touchTargetsValidated: true,
      horizontalScrollFree: true,
      thumbSafeHeroAnswer: true,
      voiceQueryPatterns: ['How does Cabivella ship bespoke cabinetry from Turkey to the UK?'],
      speakableSelectors: ['#hero-answer-engine', 'main h1'],
      pwaInstallable: true
    },
    mobileCwvBudget: { lcpMs: 1550, inpMs: 80, cls: 0.01, ttfbMs: 120, htmlKb: 48 }
  },
  {
    route: '/enquire/',
    locale: 'en-GB',
    role: 'tool',
    indexDirective: 'index, follow',
    canonicalRoute: '/enquire/',
    title: 'Enquire About a Project | 48h Cabinetry Quote | Cabivella UK',
    metaDescription: 'Submit room dimensions, floorplans or model selections for an itemised 48-hour quotation on bespoke kitchens, coffee corners, pantries and fitted storage.',
    h1: 'Tell us about your room & project',
    image: '/assets/img/homepage-hero-approved.webp',
    primaryIntent: 'Submit bespoke cabinetry measurements, selected models or CAD plans for a 48-hour UK quotation.',
    primaryEntity: {
      id: 'https://cabivella.co.uk/enquire/#service',
      name: 'Cabivella UK Quotation Desk',
      type: 'Service',
      sameAs: ['https://cabivella.co.uk/#organization']
    },
    semanticTriples: [
      { subject: 'Cabivella Quotation Desk', predicate: 'issuesEstimateWithin', object: '48 Business Hours' }
    ],
    heroAnswerEngine: 'Begin your bespoke cabinetry quotation by sharing room dimensions, hand sketches, architectural drawings or your active Coffee Corners Quote List. Our specification team verifies sizing, scribing allowances and delivery logistics to return an itemised written estimate within 48 business hours.',
    publishedAt: '2026-03-01T08:00:00+00:00',
    modifiedAt: '2026-12-01T12:00:00+00:00',
    bodyContentHash: 'uk-enquire-2026-12-v2',
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'Enquire', item: '/enquire/' }
    ],
    mobile: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      primaryAction: 'form',
      bottomNavEnabled: true,
      thumbZonePosition: 'bottom-center',
      touchTargetsValidated: true,
      horizontalScrollFree: true,
      thumbSafeHeroAnswer: true,
      voiceQueryPatterns: ['How do I request a bespoke cabinetry quote from Cabivella UK?'],
      speakableSelectors: ['#hero-answer-engine', 'main h1'],
      pwaInstallable: true
    },
    mobileCwvBudget: { lcpMs: 1550, inpMs: 85, cls: 0.01, ttfbMs: 120, htmlKb: 48 }
  },
  {
    route: '/image-credits/',
    locale: 'en-GB',
    role: 'legal',
    indexDirective: 'index, follow',
    canonicalRoute: '/image-credits/',
    title: 'Image Information & Visual Transparency | Cabivella UK',
    metaDescription: 'Transparency statement on architectural visualizations, editorial concepts and workshop photography featured across Cabivella UK digital channels.',
    h1: 'Photography & Visual Media Information',
    image: '/assets/img/homepage-hero-approved.webp',
    primaryIntent: 'Review photographic attribution and visual media standards on Cabivella UK.',
    primaryEntity: {
      id: 'https://cabivella.co.uk/image-credits/#webpage',
      name: 'Cabivella Visual Media Policy',
      type: 'WebPage',
      sameAs: ['https://cabivella.co.uk/#organization']
    },
    semanticTriples: [
      { subject: 'Cabivella Visual Media', predicate: 'categorises', object: 'Design Models, Heritage Line Art and Technical Joinery Details' }
    ],
    heroAnswerEngine: 'Cabivella visual media illustrates model configurations, door profiles and technical joinery cross-sections, with every commissioned UK project confirmed via exact architectural shop drawings prior to manufacturing.',
    publishedAt: '2026-01-01T00:00:00+00:00',
    modifiedAt: '2026-12-01T12:00:00+00:00',
    bodyContentHash: 'uk-image-credits-2026-12',
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'Image Information', item: '/image-credits/' }
    ],
    mobile: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      primaryAction: 'navigate',
      bottomNavEnabled: false,
      thumbZonePosition: 'bottom-center',
      touchTargetsValidated: true,
      horizontalScrollFree: true,
      thumbSafeHeroAnswer: true,
      voiceQueryPatterns: ['What do the product images on Cabivella represent?'],
      speakableSelectors: ['main h1'],
      pwaInstallable: false
    },
    mobileCwvBudget: { lcpMs: 1500, inpMs: 70, cls: 0.01, ttfbMs: 120, htmlKb: 42 }
  },
  {
    route: '/privacy/',
    locale: 'en-GB',
    role: 'legal',
    indexDirective: 'index, follow',
    canonicalRoute: '/privacy/',
    title: 'Privacy Policy | UK GDPR Compliance | Cabivella UK',
    metaDescription: 'Cabivella UK privacy notice detailing how we collect, process and protect your personal data under the UK Data Protection Act 2018 and UK GDPR.',
    h1: 'UK Privacy & Data Protection Notice',
    image: '/assets/img/homepage-hero-approved.webp',
    primaryIntent: 'Review UK GDPR compliance and data handling privacy policies.',
    primaryEntity: {
      id: 'https://cabivella.co.uk/privacy/#legal',
      name: 'Cabivella UK Privacy Policy',
      type: 'WebPage',
      sameAs: ['https://cabivella.co.uk/#organization']
    },
    semanticTriples: [
      { subject: 'Cabivella Privacy Policy', predicate: 'compliesWith', object: 'UK GDPR and Data Protection Act 2018' }
    ],
    heroAnswerEngine: 'Cabivella processes client project data strictly in compliance with UK GDPR and the Data Protection Act 2018 for estimating, shop drawings and UK delivery logistics.',
    publishedAt: '2026-01-01T00:00:00+00:00',
    modifiedAt: '2026-12-01T12:00:00+00:00',
    bodyContentHash: 'uk-privacy-2026-12-v2',
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'Privacy Policy', item: '/privacy/' }
    ],
    mobile: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      primaryAction: 'navigate',
      bottomNavEnabled: false,
      thumbZonePosition: 'bottom-center',
      touchTargetsValidated: true,
      horizontalScrollFree: true,
      thumbSafeHeroAnswer: true,
      voiceQueryPatterns: ['How does Cabivella handle UK client project data?'],
      speakableSelectors: ['main h1'],
      pwaInstallable: false
    },
    mobileCwvBudget: { lcpMs: 1500, inpMs: 70, cls: 0.01, ttfbMs: 120, htmlKb: 42 }
  },
  {
    route: '/cookies/',
    locale: 'en-GB',
    role: 'legal',
    indexDirective: 'index, follow',
    canonicalRoute: '/cookies/',
    title: 'Cookie Policy | Consent & PECR Compliance | Cabivella UK',
    metaDescription: 'Cabivella cookie policy outlining essential browser storage for your Quote List and optional privacy-preserving analytics under UK PECR.',
    h1: 'Cookies & Storage Technologies',
    image: '/assets/img/homepage-hero-approved.webp',
    primaryIntent: 'Understand essential cookies, localStorage Quote List and analytics consent under UK PECR.',
    primaryEntity: {
      id: 'https://cabivella.co.uk/cookies/#legal',
      name: 'Cabivella UK Cookie Policy',
      type: 'WebPage',
      sameAs: ['https://cabivella.co.uk/#organization']
    },
    semanticTriples: [
      { subject: 'Cabivella Cookie Policy', predicate: 'followsDirective', object: 'UK PECR Privacy and Electronic Communications Regulations' }
    ],
    heroAnswerEngine: 'Cabivella uses minimal browser storage solely to maintain your active Quote List and consent state, alongside optional Google Analytics 4 metrics upon explicit visitor consent.',
    publishedAt: '2026-01-01T00:00:00+00:00',
    modifiedAt: '2026-12-01T12:00:00+00:00',
    bodyContentHash: 'uk-cookies-2026-12-v2',
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'Cookie Policy', item: '/cookies/' }
    ],
    mobile: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      primaryAction: 'navigate',
      bottomNavEnabled: false,
      thumbZonePosition: 'bottom-center',
      touchTargetsValidated: true,
      horizontalScrollFree: true,
      thumbSafeHeroAnswer: true,
      voiceQueryPatterns: ['Does Cabivella track cookies without consent?'],
      speakableSelectors: ['main h1'],
      pwaInstallable: false
    },
    mobileCwvBudget: { lcpMs: 1500, inpMs: 70, cls: 0.01, ttfbMs: 120, htmlKb: 40 }
  },
  {
    route: '/our-team/',
    locale: 'en-GB',
    role: 'article',
    indexDirective: 'index, follow',
    canonicalRoute: '/our-team/',
    title: 'Our Team & Joinery Specialists | Cabivella UK',
    metaDescription: 'Meet the leadership, architects, interior designers, finance, logistics and skilled joinery specialists behind Cabivella bespoke cabinetry.',
    h1: 'The people behind considered interiors.',
    image: '/our-team/assets/people/cem-yesilay.webp',
    primaryIntent: 'Meet the leadership, design, finance, logistics and craftsmanship personnel behind Cabivella UK cabinetry.',
    primaryEntity: {
      id: 'https://cabivella.co.uk/our-team/#aboutpage',
      name: 'Cabivella UK Team & Leadership',
      type: 'AboutPage',
      sameAs: ['https://cabivella.co.uk/#organization']
    },
    semanticTriples: [
      { subject: 'Cabivella UK Team', predicate: 'comprisesDisciplines', object: 'Executive Leadership, Architecture, Interior Design, Finance, Logistics and Joinery Craftspeople' }
    ],
    heroAnswerEngine: 'Cabivella coordinates bespoke UK and European cabinetry projects directly through company leadership, architects, interior designers, finance governance, logistics and site craftspeople—maintaining clear specification accountability from initial room brief to crated delivery.',
    publishedAt: '2026-03-01T10:00:00+00:00',
    modifiedAt: '2026-12-07T12:00:00+00:00',
    bodyContentHash: 'uk-our-team-2026-12-v3',
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'Our Team', item: '/our-team/' }
    ],
    mobile: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      primaryAction: 'navigate',
      bottomNavEnabled: true,
      thumbZonePosition: 'bottom-center',
      touchTargetsValidated: true,
      horizontalScrollFree: true,
      thumbSafeHeroAnswer: true,
      voiceQueryPatterns: ['Who leads Cabivella UK bespoke joinery and client coordination?'],
      speakableSelectors: ['#hero-answer-engine', 'main h1'],
      pwaInstallable: true
    },
    mobileCwvBudget: { lcpMs: 1550, inpMs: 80, cls: 0.01, ttfbMs: 120, htmlKb: 48 }
  },
  {
    route: '/international-delivery/',
    locale: 'en-GB',
    role: 'service',
    indexDirective: 'index, follow',
    canonicalRoute: '/international-delivery/',
    title: 'International Cabinetry Delivery & Freight Terms | Cabivella',
    metaDescription: 'Understand how Cabivella manages bespoke cabinetry enquiries for the UK and Europe: technical specifications, quotations, crated transit & fitting scope.',
    h1: 'International delivery starts with a precise specification.',
    image: '/assets/img/homepage-hero-approved.webp',
    primaryIntent: 'Review project-specific UK and European freight arrangements, Incoterms, import duties, crating and installation boundaries.',
    primaryEntity: {
      id: 'https://cabivella.co.uk/international-delivery/#service',
      name: 'Cabivella International & UK Freight Specification',
      type: 'Service',
      sameAs: ['https://cabivella.co.uk/#organization']
    },
    semanticTriples: [
      { subject: 'Cabivella Freight Terms', predicate: 'definedBy', object: 'Written Quotation Scope, Destination Postcode, Incoterms and Delivery Boundary' }
    ],
    heroAnswerEngine: 'Cabivella handles bespoke cabinetry enquiries for the United Kingdom and European destinations on a written project-by-project basis. Every quotation defines product scope, currency, Incoterms, importer duties or VAT treatment, crated packaging, carrier routing and site delivery boundaries clearly before manufacturing begins.',
    faqs: [
      {
        question: 'Does Cabivella export cabinetry from Turkey?',
        answer: 'Cabivella is positioned as a Turkey-based cabinetry exporter serving enquiries from the UK and Europe. Delivery feasibility, responsibilities and documents are established with each quotation.'
      },
      {
        question: 'Are import duties and VAT included?',
        answer: 'No blanket duty or tax inclusion is stated. The written quote must identify the importer, destination, applicable tax treatment and delivery terms.'
      },
      {
        question: 'Who arranges installation?',
        answer: 'The site currently describes UK kerbside delivery and installation by a chosen contractor. Any additional service must be explicitly included in the agreed project scope.'
      },
      {
        question: 'How can buyers request transport pricing?',
        answer: 'Send the product dimensions, approximate quantities and full destination country or postcode through Cabivella’s enquiry channel to receive a project-specific response.'
      }
    ],
    publishedAt: '2026-03-05T10:00:00+00:00',
    modifiedAt: '2026-12-07T12:00:00+00:00',
    bodyContentHash: 'uk-intl-delivery-2026-12-v3',
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'International Delivery', item: '/international-delivery/' }
    ],
    mobile: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      primaryAction: 'form',
      bottomNavEnabled: true,
      thumbZonePosition: 'bottom-center',
      touchTargetsValidated: true,
      horizontalScrollFree: true,
      thumbSafeHeroAnswer: true,
      voiceQueryPatterns: ['How does Cabivella handle UK and European customs duties and crated cabinetry delivery?'],
      speakableSelectors: ['#hero-answer-engine', 'main h1'],
      pwaInstallable: true
    },
    mobileCwvBudget: { lcpMs: 1550, inpMs: 80, cls: 0.01, ttfbMs: 120, htmlKb: 46 }
  },
  {
    route: '/trade/europe/',
    locale: 'en-GB',
    role: 'service',
    indexDirective: 'index, follow',
    canonicalRoute: '/trade/europe/',
    title: 'European Wholesale Bespoke Cabinetry Supply | Cabivella',
    metaDescription: 'Source made-to-measure kitchen, bathroom and fitted cabinetry from Turkey for European projects. Share your specifications for a tailored trade quote.',
    h1: 'Wholesale cabinetry from Turkey, specified for European projects.',
    image: '/assets/img/homepage-hero-approved.webp',
    primaryIntent: 'Commission wholesale and multi-unit made-to-measure kitchen, bathroom and fitted cabinetry from Turkey for European trade developments.',
    primaryEntity: {
      id: 'https://cabivella.co.uk/trade/europe/#service',
      name: 'Cabivella European Wholesale & Trade Supply',
      type: 'Service',
      sameAs: ['https://cabivella.co.uk/#organization']
    },
    semanticTriples: [
      { subject: 'Cabivella European Supply', predicate: 'supportsBuyers', object: 'European Cabinetry Distributors, Architects, Interior Designers and Property Developers' }
    ],
    heroAnswerEngine: 'Cabivella supplies European distributors, architects, interior designers and multi-unit developers with made-to-measure kitchen, bathroom, coffee corner and fitted storage packages manufactured in Turkey. All volume pricing, production slots, transport documentation, import handling and installation scope are confirmed per project in writing.',
    faqs: [
      {
        question: 'Can I buy cabinetry from Turkey for a European project?',
        answer: 'Cabivella accepts project enquiries involving made-to-measure cabinetry manufactured in Turkey. Destination, delivery scope and commercial terms are confirmed individually during quotation.'
      },
      {
        question: 'Do you support trade quantities?',
        answer: 'Trade buyers can submit volume requirements. Quantity-based pricing, production scheduling and documentation are assessed for each project, not assumed.'
      },
      {
        question: 'Do you provide prices on the website?',
        answer: 'Cabivella cabinetry is quoted to the agreed specification. Send measurements or drawings to request itemised pricing.'
      },
      {
        question: 'Do you install cabinetry in my country?',
        answer: 'Installation arrangements are project- and destination-dependent. Do not assume installation is included until your written quotation confirms it.'
      }
    ],
    publishedAt: '2026-03-05T11:00:00+00:00',
    modifiedAt: '2026-12-07T12:00:00+00:00',
    bodyContentHash: 'uk-trade-europe-2026-12-v3',
    breadcrumbs: [
      { name: 'Home', item: '/' },
      { name: 'Trade', item: '/trade/' },
      { name: 'European Wholesale', item: '/trade/europe/' }
    ],
    mobile: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      primaryAction: 'form',
      bottomNavEnabled: true,
      thumbZonePosition: 'bottom-center',
      touchTargetsValidated: true,
      horizontalScrollFree: true,
      thumbSafeHeroAnswer: true,
      voiceQueryPatterns: ['How do European developers and trade distributors source bespoke cabinetry from Cabivella?'],
      speakableSelectors: ['#hero-answer-engine', 'main h1'],
      pwaInstallable: true
    },
    mobileCwvBudget: { lcpMs: 1550, inpMs: 80, cls: 0.01, ttfbMs: 120, htmlKb: 48 }
  }
];

export function getPageRecord(route: string): SeoPageRecord | undefined {
  const clean = route === '/' ? '/' : (route.endsWith('/') ? route : `${route}/`);
  return CABIVELLA_PAGES.find((p) => p.route === clean || p.canonicalRoute === clean);
}
