import type { CatalogProduct } from '../catalog/catalog.schema';

export const SITE_URL = 'https://cabivella.co.uk';
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SHIPPING_POLICY_ID = `${SITE_URL}/international-delivery/#uk-ddp-policy`;
export const RETURN_POLICY_ID = `${SITE_URL}/international-delivery/#bespoke-return-policy`;

export interface HeadPayload {
  lang: 'en-GB';
  title: string;
  description: string;
  canonicalUrl: string;
  robots: string;
  ogType: 'website' | 'product' | 'article';
  ogImage: string;
  ogImageAlt: string;
  ogImageWidth: number;
  ogImageHeight: number;
  preloadHeroAvif?: string;
  jsonLdGraph: Record<string, unknown>;
}

export function buildBaseOrganizationNode() {
  return {
    '@type': ['Organization', 'HomeAndConstructionBusiness'],
    '@id': ORG_ID,
    name: 'Cabivella UK',
    legalName: 'Cabivella Bespoke Joinery & Cabinetry',
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      '@id': `${SITE_URL}/#logo`,
      url: `${SITE_URL}/assets/brand/cabivella-crest.png`,
      width: 512,
      height: 512,
    },
    email: 'enquiries@cabivella.co.uk',
    telephone: '+447898262110',
    currenciesAccepted: 'GBP',
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'United Kingdom Mainland',
      addressCountry: 'GB',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'UK Specification & Quotation Desk',
      telephone: '+447898262110',
      email: 'enquiries@cabivella.co.uk',
      areaServed: 'GB',
      availableLanguage: ['en-GB'],
    },
    hasMerchantReturnPolicy: {
      '@type': 'MerchantReturnPolicy',
      '@id': RETURN_POLICY_ID,
      applicableCountry: 'GB',
      returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
      description: 'Bespoke made-to-order cabinetry fabricated to client dimensions; transit damage covered under crated inspection warranty.',
    },
  };
}

export function buildWebSiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: 'Cabivella UK',
    inLanguage: 'en-GB',
    publisher: { '@id': ORG_ID },
  };
}

export function buildProductHeadAndGraph(
  product: CatalogProduct,
  variants: Pick<CatalogProduct, 'sku' | 'name' | 'canonicalPath' | 'exteriorMm' | 'engineering'>[]
): HeadPayload {
  const canonicalUrl = `${SITE_URL}${product.canonicalPath}`;
  const categoryPath =
    product.family === 'coffee-corners'
      ? '/coffee-corners/'
      : `/collections/${product.family}/`;
  const categoryUrl = `${SITE_URL}${categoryPath}`;
  const hero = product.media[0];

  const properties: Record<string, unknown>[] = [
    { '@type': 'PropertyValue', name: 'Carcass Substrate', value: product.engineering.carcassSubstrate },
    { '@type': 'PropertyValue', name: 'Fascia Finish', value: product.engineering.fasciaFinish },
    { '@type': 'PropertyValue', name: 'Hardware Specification', value: product.engineering.hardwareSpec },
    { '@type': 'PropertyValue', name: 'UK Electrical Provision', value: product.engineering.ukElectricalProvision },
    { '@type': 'PropertyValue', name: 'Wall & Floor Requirements', value: product.engineering.wallAndFloorRequirement },
    {
      '@type': 'PropertyValue',
      name: 'Rear Skirting Scribe Allowance',
      value: `${product.engineering.skirtingScribeMm.height}mm H × ${product.engineering.skirtingScribeMm.depth}mm D`,
    },
    { '@type': 'PropertyValue', name: 'Installation & Delivery Scope', value: product.commercial.installationScope },
  ];

  if (product.netApplianceClearanceMm) {
    properties.push({
      '@type': 'PropertyValue',
      name: 'Net Appliance Bay Clearance',
      unitCode: 'MMT',
      value: `${product.netApplianceClearanceMm.width}W × ${product.netApplianceClearanceMm.depth}D × ${product.netApplianceClearanceMm.height}H mm`,
    });
  }

  const offers =
    product.commercial.pricing.mode === 'PUBLISHED_GBP_BAND'
      ? {
          '@type': 'AggregateOffer',
          '@id': `${canonicalUrl}#offer`,
          url: canonicalUrl,
          priceCurrency: 'GBP',
          lowPrice: product.commercial.pricing.lowGbp.toFixed(2),
          highPrice: product.commercial.pricing.highGbp.toFixed(2),
          offerCount: 1,
          availability: 'https://schema.org/MadeToOrder',
          itemCondition: 'https://schema.org/NewCondition',
          priceValidUntil: product.commercial.pricing.validUntilIso,
          valueAddedTaxIncluded: product.commercial.pricing.vatIncluded,
          seller: { '@id': ORG_ID },
          shippingDetails: {
            '@type': 'OfferShippingDetails',
            '@id': SHIPPING_POLICY_ID,
            shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'GB' },
            deliveryTime: {
              '@type': 'ShippingDeliveryTime',
              transitTime: {
                '@type': 'QuantitativeValue',
                minValue: product.commercial.leadTimeWeeks.min * 7,
                maxValue: product.commercial.leadTimeWeeks.max * 7,
                unitCode: 'DAY',
              },
            },
          },
        }
      : undefined;

  const jsonLdGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBaseOrganizationNode(),
      buildWebSiteNode(),
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: product.seoTitle,
        description: product.metaDescription,
        inLanguage: 'en-GB',
        dateModified: product.lastVerifiedDate,
        isPartOf: { '@id': WEBSITE_ID },
        breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
        mainEntity: { '@id': `${canonicalUrl}#product` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: product.familyLabel, item: categoryUrl },
          { '@type': 'ListItem', position: 3, name: product.name, item: canonicalUrl },
        ],
      },
      {
        '@type': 'ProductGroup',
        '@id': `${categoryUrl}#group-${product.groupId}`,
        name: product.groupName,
        productGroupID: product.groupId,
        variesBy: ['https://schema.org/size', 'https://schema.org/color'],
        brand: { '@type': 'Brand', name: 'Cabivella' },
        hasVariant: variants.map((v) => ({
          '@type': 'Product',
          sku: v.sku,
          name: v.name,
          url: `${SITE_URL}${v.canonicalPath}`,
          color: v.engineering.fasciaFinish,
          width: { '@type': 'QuantitativeValue', value: v.exteriorMm.width, unitCode: 'MMT' },
        })),
      },
      {
        '@type': 'Product',
        '@id': `${canonicalUrl}#product`,
        sku: product.sku,
        mpn: `CAB-${product.sku}`,
        name: product.name,
        description: product.uniqueEditorialCopy,
        url: canonicalUrl,
        inLanguage: 'en-GB',
        isVariantOf: { '@id': `${categoryUrl}#group-${product.groupId}` },
        brand: { '@type': 'Brand', name: 'Cabivella' },
        manufacturer: { '@id': ORG_ID },
        material: product.engineering.carcassSubstrate,
        color: product.engineering.fasciaFinish,
        width: { '@type': 'QuantitativeValue', value: product.exteriorMm.width, unitCode: 'MMT' },
        depth: { '@type': 'QuantitativeValue', value: product.exteriorMm.depth, unitCode: 'MMT' },
        height: { '@type': 'QuantitativeValue', value: product.exteriorMm.height, unitCode: 'MMT' },
        image: product.media.map((m) => `${SITE_URL}${m.srcFallbackJpg}`),
        additionalProperty: properties,
        ...(offers ? { offers } : {}),
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        isPartOf: { '@id': `${canonicalUrl}#webpage` },
        mainEntity: product.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };

  return {
    lang: 'en-GB',
    title: product.seoTitle,
    description: product.metaDescription,
    canonicalUrl,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'product',
    ogImage: `${SITE_URL}${hero.srcFallbackJpg}`,
    ogImageAlt: hero.alt,
    ogImageWidth: hero.width,
    ogImageHeight: hero.height,
    preloadHeroAvif: hero.srcAvif,
    jsonLdGraph,
  };
}
