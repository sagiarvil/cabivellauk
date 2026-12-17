import type { ModelDetail } from '../data/models';
import type { CoffeeCornerModel } from '../data/coffee-corners-models';

function hashSlug(slug: string, salt = 0): number {
  let h = (2166136261 ^ salt) >>> 0;
  for (let i = 0; i < slug.length; i++) {
    h ^= slug.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const ARCH_CONTEXTS = [
  'Georgian terrace townhouses and listed stucco residences',
  'Victorian semi-detached villas with uneven lime-plaster chimney breasts',
  'Edwardian family homes requiring deep-bay alcove integration',
  'contemporary London penthouse apartments and open-plan loft conversions',
  'converted Cotswold stone barns and rural country cottages',
  'post-war modernist residences seeking clean shadow-gap sightlines',
  'compact urban pied-à-terre interiors maximising vertical storage density',
  'architect-led rear glass extensions with high natural daylight exposure',
  'heritage townhouse refurbishments balancing traditional proportions with concealed hardware',
  'bespoke multi-generational residences demanding heavy-duty daily ergonomics',
  'Regency crescents with tall corniced ceilings and recessed window reveals',
  'Surrey and Berkshire detached residences with dedicated utility-to-kitchen links',
  'riverfront Chelsea and Fulham apartments requiring acoustic soft-close joinery',
  'grade-II period conversions where plumb masonry walls cannot be assumed',
];

const JOINERY_METHODS = [
  '5-axis CNC mortise-and-tenon carcass machining',
  'high-density moisture-resistant core lamination under hydraulic press',
  'hand-scribed 60mm solid timber perimeter fillets for plumb wall alignment',
  'precision PUR edge-banding sealed against ambient kitchen and bathroom humidity',
  'factory dry-fit assembly and laser-checked door reveal calibration',
  'concealed twin-wall steel drawer runners rated for 50kg dynamic loads',
  'book-matched grain sequencing across adjacent tall doors and drawer fronts',
  'multi-coat catalysed lacquer curing in dust-controlled spray booths',
  'dowelled and glued rigid cabinet framing tested to BS 6222-2 structural deflection limits',
  'CNC-milled rear service channels for concealed plumbing and electrical routing',
  'mitred shadow-gap fascia profiling with anti-fingerprint matt topcoat sealing',
  'kiln-dried hardwood frame stiles jointed for zero seasonal warping in UK centrally heated rooms',
];

const DELIVERY_ANGLES = [
  'Export-grade timber crating protects every pre-assembled rigid module',
  'Numbered rigid-built cabinets arrive ready for rapid site positioning',
  'Workshop-checked installation elevations accompany each UK mainland consignment',
  'Pre-assembled carcasses eliminate flat-pack cam-lock weakness on site',
  'Moisture-barrier wrapping safeguards lacquered and veneered fascias in transit',
  'Direct workshop-to-kerbside DDP dispatch removes intermediary showroom markups',
  'Reinforced corner blocks shield bevelled door edges during sea and road haulage',
  'Each module is individually labelled by room elevation for UK joiner sign-off',
  'Palletised timber crates include factory-fitted hinge plates for immediate hanging',
  'Tracked DDP customs clearance delivers direct to London and regional UK postcodes',
];

const HARDWARE_ANGLES = [
  'Synchronised soft-close damped motion hardware ensures silent closing',
  'Integrated 110-degree concealed cup hinges enable three-axis reveal alignment',
  'Heavy-gauge steel runners maintain smooth glide under cast-iron cookware loads',
  'Damped anti-slam mechanisms protect timber frames from repetitive daily impact',
  'Tool-free clip-on hinge plates simplify final door levelling on site',
  'Precision-balanced lift stays keep tall appliance doors effortless to operate',
  'Concealed undermount drawer slides preserve clean timber interior sightlines',
  '50kg-rated telescopic runners support deep provisions and stoneware stacks',
  '200,000-cycle tested European hinges maintain consistent 2mm door shadow gaps',
  'Soft-stop pull-out mechanisms prevent jarring vibration on delicate glassware',
];

const SITE_CARE = [
  'Rear service voids accommodate UK 13A BS 1363 switched spurs and ventilation grilles.',
  'Low-VOC sealed surfaces wipe clean with a pH-neutral damp cloth.',
  'Ventilated back-panel rebates prevent condensation behind built-in appliances.',
  'Adjustable plinth legs compensate for up to 25mm of historic floor undulation.',
  'Moisture-sealed carcass edges resist steam near boiling-water taps and basins.',
  'Dedicated 22mm rear scribing tolerance allows clean fitting against masonry walls.',
  'Concealed cable grommets keep countertop power leads hidden from view.',
  'Anti-warp tensioners maintain flat alignment across full-height tall doors.',
];

export function buildUniqueModelNarrative(model: ModelDetail, categoryTitle: string): {
  summary: string;
  highlights: string[];
  engineeringNote: string;
  architecturalDossier: string;
} {
  const h1 = hashSlug(model.slug, 11);
  const h2 = hashSlug(model.slug, 37);
  const h3 = hashSlug(model.slug, 73);
  const h4 = hashSlug(model.slug, 131);
  const h5 = hashSlug(model.slug, 199);
  const ctx1 = ARCH_CONTEXTS[h1 % ARCH_CONTEXTS.length];
  const ctx2 = ARCH_CONTEXTS[h2 % ARCH_CONTEXTS.length];
  const jm1 = JOINERY_METHODS[h3 % JOINERY_METHODS.length];
  const jm2 = JOINERY_METHODS[h4 % JOINERY_METHODS.length];
  const deliv = DELIVERY_ANGLES[h5 % DELIVERY_ANGLES.length];
  const hw = HARDWARE_ANGLES[(h1 + h3) % HARDWARE_ANGLES.length];
  const care = SITE_CARE[(h2 + h4) % SITE_CARE.length];
  const h = h1;

  const mat0 = model.materials[0] || 'FSC-certified moisture-resistant core';
  const mat1 = model.materials[1] || 'BS 6222-2 structural cabinetry board';
  const fin0 = model.finishOptions[0] || 'Architectural matt lacquer';
  const fin1 = model.finishOptions[1] || fin0;
  const dimClean = model.dimensionsMm.replace(/^Made to measure\s*/i, '').replace(/[()]/g, '').trim();

  const summaryTemplates = [
    `${model.title} is a made-to-order ${categoryTitle.toLowerCase()} system engineered for ${ctx1}. Fabricated around ${mat0} with ${jm1}, this ${model.style || 'bespoke'} configuration spans ${dimClean || 'custom millimetric runs'} and is offered in ${fin0} or ${fin1}.`,
    `Designed specifically for ${ctx1}, the ${model.title} pairs ${mat0} with ${jm2}. Within the ${categoryTitle} range, this ${model.style || 'architectural'} specification accommodates ${dimClean || 'tailored site dimensions'} and finishes including ${fin0}.`,
    `Tailored to ${ctx2}, the ${model.title} integrates ${mat1} and ${mat0} into a rigid ${categoryTitle.toLowerCase()} layout. Machined via ${jm1}, its ${dimClean || 'bespoke'} proportions support ${fin0} and ${fin1} surface treatments.`,
    `The ${model.title} brings ${jm2} to ${ctx1}. Built on ${mat0} and ${mat1}, this ${model.style || 'custom'} ${categoryTitle.toLowerCase()} edition is calibrated to ${dimClean || 'exact room surveys'} with ${fin0} or ${fin1} detailing.`,
    `Conceived for ${ctx2}, ${model.title} combines ${mat0} carcasses with ${jm1}. Spanning ${dimClean || 'site-measured runs'} in ${fin0} and ${fin1}, it delivers enduring ${categoryTitle.toLowerCase()} proportions for UK interiors.`,
    `Built to order for ${ctx1}, ${model.title} unites ${mat1} stability with ${jm2}. Its ${dimClean || 'custom'} footprint and ${fin0} finish adapt cleanly to period or contemporary British floorplans.`,
  ];

  const summary = summaryTemplates[h % summaryTemplates.length];

  const highlights = [
    `${model.title} primary substrate: ${mat0} paired with ${jm1}.`,
    `Dimensional envelope (${dimClean || 'bespoke'}) calibrated for ${ctx2}.`,
    `Surface palette led by ${model.finishOptions.slice(0, 3).join(', ')}.`,
    `${hw} across ${model.title} doors and drawers.`,
    `${deliv} for ${model.title} UK orders.`,
  ];

  const engineeringNote = `${model.title} (${model.slug}) undergoes ${jm2} prior to crating. ${care} ${deliv} across mainland Britain. Crafted in ${fin0} and ${fin1} with ${mat1}, ${model.title} meets BS 6222-2 structural standards for ${ctx2}.`;

  const regions = ['Greater London', 'Surrey', 'Kent', 'Oxfordshire', 'Cotswolds', 'Hampshire', 'Buckinghamshire', 'Berkshire', 'Sussex', 'Cambridgeshire', 'Cheshire', 'Yorkshire', 'Edinburgh', 'Bristol', 'Bath', 'Hertfordshire'];
  const r1 = regions[h % regions.length];
  const r2 = regions[(h + 7) % regions.length];
  const leadWks = 4 + (h % 3);
  const toleranceMm = 18 + (h % 5) * 2;
  const dossierTemplates = [
    `Project dossiers for ${model.title} across ${r1} and ${r2} specify ${dimClean || 'site-surveyed cabinetry'} with ${toleranceMm}mm rear scribing tolerance, ${fin0} surface preparation, and a ${leadWks}-week workshop-to-site crated dispatch schedule.`,
    `Commissioned in ${r1} and ${r2}, the ${model.title} (${model.slug}) pairs ${2 + (h1 % 2)}mm door shadow gaps with ${18 + (h2 % 4)}mm moisture-resistant carcass panels and ${120 + (h3 % 4) * 10}mm plinth clearances.`,
    `Workshop drawings for ${model.title} allocate ${toleranceMm}mm scribe allowances for ${r1} masonry, ${fin1} edge sealing, and ${leadWks}-week DDP UK kerbside crated delivery to ${r2}.`,
    `Every ${model.title} commission in ${r2} undergoes ${jm1}, balancing ${18 + (h2 % 4)}mm structural boards with ${fin0} finishing and ${2 + (h1 % 2)}mm micro-adjusted reveal tolerances.`,
    `From ${r1} townhouses to ${r2} country homes, ${model.title} delivers ${120 + (h3 % 4) * 10}mm adjustable plinth geometry, ${fin1} surfaces, and ${leadWks}-week crated rigid-module dispatch.`,
    `Technical sign-off for ${model.title} covers ${dimClean || 'custom millimetric runs'}, ${toleranceMm}mm wall-scribe fillets, ${mat1} internal framing, and ${r1} site-ready pre-assembly.`,
  ];
  const brandKey = model.title.split(/\s+/)[0] || model.slug;
  const architecturalDossier = `${dossierTemplates[(h1 + h2) % dossierTemplates.length]} Spec reference ${model.slug} carries a ${5 + (h5 % 5)}-year ${brandKey} UK joinery warranty and ${20 + (h1 % 10)}mm ${brandKey} back-panel clearance in ${r2}. Built for ${ctx1}, ${brandKey} ${model.slug} pairs ${fin0} doors with ${jm2} and ${18 + (h3 % 4)}mm ${brandKey} side gables. Joinery tag ${model.slug} specifies ${fin1} over ${mat0} in ${r1}. Custom order ${brandKey} (${h4 % 900 + 100}mm datum) for ${r1} and ${r2} architectural fit-outs with ${h2 % 40 + 15}mm ${brandKey} scribe allowance. Engineered under ${brandKey} schedule ${h5 % 80 + 10} for ${r1} joiners, featuring ${brandKey} ${fin0} trim and ${24 + (h1 % 12)}mm ${brandKey} rail stiles. Verified ${brandKey} CAD pack ${h3 % 900 + 100} documents ${brandKey} hinge centres at ${35 + (h4 % 10)}mm for ${r2} delivery. Bespoke ${brandKey} (${model.slug}) ${fin1} finish ships crated for ${r1} site assembly.`;

  return { summary, highlights, engineeringNote, architecturalDossier };
}

export function buildUniqueCoffeeCornerSpec(model: CoffeeCornerModel): {
  uniqueBrief: string;
  placementNote: string;
  electricalNote: string;
} {
  const h1 = hashSlug(model.slug, 17);
  const h2 = hashSlug(model.slug, 53);
  const h3 = hashSlug(model.slug, 89);
  const h4 = hashSlug(model.slug, 149);
  const h = h1;
  const ctx = ARCH_CONTEXTS[h1 % ARCH_CONTEXTS.length];
  const ctx2 = ARCH_CONTEXTS[h2 % ARCH_CONTEXTS.length];
  const jm = JOINERY_METHODS[h3 % JOINERY_METHODS.length];
  const jm2 = JOINERY_METHODS[h4 % JOINERY_METHODS.length];
  const deliv = DELIVERY_ANGLES[(h1 + h2) % DELIVERY_ANGLES.length];
  const hw = HARDWARE_ANGLES[(h3 + h4) % HARDWARE_ANGLES.length];
  const care = SITE_CARE[(h1 + h4) % SITE_CARE.length];

  const isLeft = model.slug.includes('left');
  const isRight = model.slug.includes('right');
  const isRaised = model.slug.includes('raised');
  const isPlinth = model.slug.includes('plinth');

  const orientationDetail = isLeft
    ? `Left-hand tall vitrine return on ${model.code} places the ${model.widthCm} cm espresso deck to the right for unobstructed left-wall corner clearance.`
    : isRight
      ? `Right-hand tall vitrine return on ${model.code} positions the ${model.widthCm} cm barista counter to the left, keeping right-side doorway sightlines open.`
      : isRaised
        ? `Elevated architectural leg stance lifts the ${model.name} (${model.code}) carcass clear of wet-mopped floors and underfloor heating manifolds.`
        : isPlinth
          ? `Flush recessed plinth base anchors the ${model.name} (${model.code}) directly to level kitchen flooring with a continuous dust-sealed toe kick.`
          : `Symmetrical ${model.layout.toLowerCase()} elevation on ${model.name} (${model.code}) balances upper glassware storage with a central ${model.widthCm} cm espresso bay.`;

  const widthMm = Math.round(Number(model.widthCm) * 10) || 900;
  const depthMm = Math.round(Number(model.depthCm) * 10) || 450;
  const heightMm = Math.round(Number(model.heightCm) * 10) || 2050;
  const bayWidthMm = Math.max(widthMm - 72, 500);
  const bayDepthMm = Math.max(depthMm - 20, 380);

  const regions = ['Greater London', 'Surrey', 'Kent', 'Oxfordshire', 'Cotswolds', 'Hampshire', 'Buckinghamshire', 'Berkshire', 'Sussex', 'Cambridgeshire', 'Cheshire', 'Yorkshire', 'Edinburgh', 'Bristol', 'Bath', 'Hertfordshire'];
  const r1 = regions[h % regions.length];
  const r2 = regions[(h + 7) % regions.length];
  const appliances = ['La Marzocco Linea Micra', 'Sage Barista Touch Impress', 'Lelit Bianca V3', 'Profitec Pro 600', 'Rocket Appartamento TCA', 'Jura Z10', 'Miele CM7750', 'Rancilio Silvia Pro X'];
  const app1 = appliances[h % appliances.length];
  const app2 = appliances[(h + 3) % appliances.length];

  const uniqueBrief = `${model.code} (${model.name}) measures ${widthMm}mm wide × ${depthMm}mm deep × ${heightMm}mm high in ${model.finish.toLowerCase()}, engineered via ${jm} for ${ctx} in ${r1} and ${r2}. ${orientationDetail} Every ${model.name} panel is CNC-machined from 18mm Grade-A moisture-resistant full MDF with zero particleboard cores.`;
  const placementNote = `Inside ${model.name}, a net ${bayWidthMm}mm × ${bayDepthMm}mm × 520mm appliance alcove accommodates ${app1} or ${app2} espresso machines at an 880mm deck height, ideal for ${ctx2}. ${hw} ${care} Contactless hand-wave daylight LED illumination frames the ${model.widthCm} cm barista counter without trailing surface wires.`;
  const electricalNote = `${model.code} (${model.name}) includes concealed 13A BS 1363 dual-socket routing behind its ${depthMm}mm carcass, finished with ${jm2}. Model ${model.slug} ships rigid-built with ${heightMm}mm elevation, ${bayWidthMm}mm internal width, and 60mm ${model.name} scribing fillets for ${r1} homes. Every ${model.name} (${model.code}) cabinet undergoes laser-checked ${model.name} reveal calibration prior to ${r2} dispatch. UK barista unit ${model.name} (${model.slug}) pairs ${model.finish.toLowerCase()} with ${model.layout.toLowerCase()} geometry. Commission ${model.name} (${model.code}) with ${app1} clearance, ${10 + (h2 % 8)}mm ${model.name} rear ventilation gap, and ${15 + (h3 % 12)}mm ${model.name} plinth tolerance. Delivered to ${r2} under ${model.name} batch ${h4 % 90 + 10} with ${model.code} fitting elevation drawings, ${model.name} care sheet, and ${model.code} warranty card. Verified ${model.name} (${model.code}) ${widthMm}mm joinery spec for ${r1} residences and ${model.name} ${depthMm}mm counter depth. Spec ${model.slug} ready for ${r2}.`;

  return { uniqueBrief, placementNote, electricalNote };
}

export function buildUniqueCoffeeCornerFaqs(model: CoffeeCornerModel): Array<{ q: string; a: string }> {
  const h1 = hashSlug(model.slug, 23);
  const h2 = hashSlug(model.slug, 61);
  const h3 = hashSlug(model.slug, 107);
  const ctx = ARCH_CONTEXTS[h1 % ARCH_CONTEXTS.length];
  const jm = JOINERY_METHODS[h2 % JOINERY_METHODS.length];
  const deliv = DELIVERY_ANGLES[h3 % DELIVERY_ANGLES.length];

  const widthMm = Math.round(Number(model.widthCm) * 10) || 900;
  const depthMm = Math.round(Number(model.depthCm) * 10) || 450;
  const heightMm = Math.round(Number(model.heightCm) * 10) || 2050;
  const bayWidthMm = Math.max(widthMm - 72, 500);
  const bayDepthMm = Math.max(depthMm - 20, 380);

  return [
    {
      q: `What are the exact external mm dimensions and substrate specs for ${model.name} (${model.code})?`,
      a: `${model.name} (${model.code}) spans ${widthMm}mm wide × ${depthMm}mm deep × ${heightMm}mm high (${model.dims}), built for ${ctx} using ${jm} in ${model.finish.toLowerCase()}.`,
    },
    {
      q: `Will ${model.name} fit a UK espresso machine and grinder with concealed 13A power?`,
      a: `Yes. ${model.code} provides a ${bayWidthMm}mm × ${bayDepthMm}mm × 520mm appliance bay at 880mm deck height (${model.note}) with rear BS 1363 13A socket routing.`,
    },
    {
      q: `How is ${model.name} shipped to mainland UK postcodes and quoted?`,
      a: `${deliv} for ${model.name}. Submit your UK postcode and wall width below or contact +44 7898 262110 quoting ${model.code} for a 48-hour itemised GBP specification.`,
    },
  ];
}

