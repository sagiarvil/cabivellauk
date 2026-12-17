import type { SeoPageRecord } from './registry.types';

export function buildCompleteJsonLdGraph(
  page: SeoPageRecord,
  domain = 'cabivella.co.uk',
  extraItemList?: Record<string, any> | null,
  pageImage?: string
): string {
  const origin = `https://${domain}`;
  const pageUrl = `${origin}${page.route === '/' ? '/' : page.route}`;
  const resolvedImage = pageImage
    ? pageImage.startsWith('http')
      ? pageImage
      : `${origin}${pageImage}`
    : `${origin}${page.image || '/assets/img/homepage-hero-approved.webp'}`;

  const graph: Record<string, any>[] = [
    {
      '@type': ['Organization', 'FurnitureStore', 'HomeGoodsStore'],
      '@id': `${origin}/#organization`,
      name: 'Cabivella UK',
      alternateName: ['Cabivella', 'Cabivella Cabinetry UK'],
      url: `${origin}/`,
      logo: {
        '@type': 'ImageObject',
        '@id': `${origin}/#logo`,
        url: `${origin}/assets/img/cabivella-crest-transparent.webp`,
        width: '898',
        height: '892'
      },
      image: `${origin}/assets/img/homepage-hero-approved.webp`,
      description:
        'UK bespoke cabinetry manufacturer supplying 18mm full-MDF home coffee corner cabinets, made-to-measure solid hardwood in-frame Shaker kitchens for London and the Home Counties, bathroom vanities, pantry larders, and fitted alcove wardrobes.',
      email: 'enquiries@cabivella.co.uk',
      telephone: '+447898262110',
      currenciesAccepted: 'GBP',
      priceRange: '£1,250 - £28,000+',
      areaServed: [
        { '@type': 'Country', name: 'United Kingdom' },
        { '@type': 'City', name: 'London' }
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'London',
        addressRegion: 'Greater London',
        addressCountry: 'GB'
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        '@id': `${origin}/#uk-offer-catalog`,
        name: 'Cabivella UK Bespoke Cabinetry & Coffee Corners Catalogue (GBP)',
        itemListElement: [
          {
            '@type': 'Offer',
            url: `${origin}/coffee-corners/`,
            priceCurrency: 'GBP',
            priceSpecification: {
              '@type': 'PriceSpecification',
              priceCurrency: 'GBP',
              minPrice: 1250,
              maxPrice: 1650
            },
            itemOffered: {
              '@type': 'Service',
              name: 'Bespoke 18mm Full-MDF Home Coffee Corner Cabinet UK (90–93 cm Compact Series)',
              description: 'Pre-assembled rigid 18mm Grade-A full-MDF coffee station with hand-wave daylight LED and UK DDP kerbside delivery.'
            }
          },
          {
            '@type': 'Offer',
            url: `${origin}/coffee-corners/`,
            priceCurrency: 'GBP',
            priceSpecification: {
              '@type': 'PriceSpecification',
              priceCurrency: 'GBP',
              minPrice: 1750,
              maxPrice: 2350
            },
            itemOffered: {
              '@type': 'Service',
              name: 'Bespoke 18mm Full-MDF Home Coffee Corner Cabinet UK (130–140 cm Glazed Vitrine Series)',
              description: 'Modular 18mm full-MDF coffee cabinet with 6mm tempered smoked glass vitrine, sensor LED, and UK DDP delivery.'
            }
          },
          {
            '@type': 'Offer',
            url: `${origin}/coffee-corners/`,
            priceCurrency: 'GBP',
            priceSpecification: {
              '@type': 'PriceSpecification',
              priceCurrency: 'GBP',
              minPrice: 2350,
              maxPrice: 2950
            },
            itemOffered: {
              '@type': 'Service',
              name: 'Bespoke 18mm Full-MDF Home Coffee Corner Cabinet UK (170 cm Twin-Vitrine Suite)',
              description: 'Wide 170 cm home coffee bar credenza with twin illuminated smoked-glass towers, soft-close drawers, and UK DDP delivery.'
            }
          },
          {
            '@type': 'Offer',
            url: `${origin}/collections/kitchens/`,
            priceCurrency: 'GBP',
            priceSpecification: {
              '@type': 'PriceSpecification',
              priceCurrency: 'GBP',
              minPrice: 5500,
              maxPrice: 28000
            },
            itemOffered: {
              '@type': 'Service',
              name: 'Made-to-Measure In-Frame Shaker & Handleless Kitchens (London & UK)',
              description: '22mm solid hardwood in-frame Shaker and Gola handleless rigid kitchens built to exact room dimensions with Blum hardware.'
            }
          },
          {
            '@type': 'Offer',
            url: `${origin}/collections/fitted-storage/`,
            priceCurrency: 'GBP',
            priceSpecification: {
              '@type': 'PriceSpecification',
              priceCurrency: 'GBP',
              minPrice: 2400,
              maxPrice: 9500
            },
            itemOffered: {
              '@type': 'Service',
              name: 'Bespoke Alcove Cupboards, Fitted Wardrobes & Pantry Larders (UK)',
              description: 'Floor-to-ceiling fitted alcove joinery and solid oak breakfast pantries with 60mm solid timber scribing fillets.'
            }
          }
        ]
      },
      sameAs: ['https://wa.me/447898262110', `${origin}/our-story/`]
    },
    {
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      url: `${origin}/`,
      name: 'Cabivella UK',
      alternateName: ['Cabivella', 'cabivella.co.uk'],
      publisher: { '@id': `${origin}/#organization` },
      inLanguage: page.locale,
      significantLink: [
        `${origin}/llms.txt`,
        `${origin}/sitemap.xml`
      ],
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${origin}/search/?q={search_term_string}`
        },
        'query-input': 'required name=search_term_string'
      }
    },
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: page.title,
      description: page.metaDescription,
      isPartOf: { '@id': `${origin}/#website` },
      about: { '@id': page.primaryEntity.id },
      primaryImageOfPage: resolvedImage,
      datePublished: page.publishedAt,
      dateModified: page.modifiedAt,
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      inLanguage: page.locale,
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [...page.mobile.speakableSelectors]
      },
      potentialAction: {
        '@type': page.mobile.primaryAction === 'call' ? 'CommunicateAction' : 'ViewAction',
        target: page.mobile.primaryAction === 'call' ? 'tel:+447898262110' : pageUrl
      }
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: page.breadcrumbs.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.name,
        item: b.item.startsWith('http') ? b.item : `${origin}${b.item}`
      }))
    }
  ];

  if (page.primaryEntity.type === 'CollectionPage') {
    const collectionNode: Record<string, any> = {
      '@type': 'CollectionPage',
      '@id': page.primaryEntity.id,
      url: pageUrl,
      name: page.title,
      description: page.metaDescription,
      isPartOf: { '@id': `${origin}/#website` }
    };
    if (extraItemList) {
      collectionNode.mainEntity = extraItemList;
    }
    graph.push(collectionNode);
  } else if (page.primaryEntity.type === 'Service') {
    graph.push({
      '@type': 'ItemPage',
      '@id': `${pageUrl}#itempage`,
      url: pageUrl,
      name: page.h1,
      mainEntity: {
        '@type': 'Service',
        '@id': page.primaryEntity.id,
        name: page.primaryEntity.name,
        description: page.heroAnswerEngine,
        image: resolvedImage,
        provider: { '@id': `${origin}/#organization` },
        areaServed: {
          '@type': 'Country',
          name: 'United Kingdom'
        }
      }
    });
    } else if (page.primaryEntity.type === 'AboutPage') {
    graph.push({
      '@type': 'AboutPage',
      '@id': page.primaryEntity.id,
      url: pageUrl,
      name: page.title,
      description: page.metaDescription,
      inLanguage: page.locale,
      isPartOf: { '@id': `${origin}/#website` },
      about: { '@id': `${origin}/#organization` },
      mainEntityOfPage: { '@id': `${pageUrl}#webpage` }
    });
  } else if (page.primaryEntity.type === 'Article') {
    graph.push({
      '@type': 'Article',
      '@id': page.primaryEntity.id,
      headline: page.h1,
      description: page.metaDescription,
      image: [resolvedImage],
      datePublished: page.publishedAt,
      dateModified: page.modifiedAt,
      author: {
        '@type': 'Organization',
        '@id': `${origin}/#organization`,
        name: 'Cabivella UK Joinery & CAD Engineering Team'
      },
      publisher: { '@id': `${origin}/#organization` },
      mainEntityOfPage: { '@id': `${pageUrl}#webpage` }
    });
  }

  if (page.route === '/' || page.route === '/coffee-corners/') {
    graph.push({
      '@type': 'Product',
      '@id': `${origin}/coffee-corners/#product`,
      name: 'Bespoke 18mm Full-MDF Home Coffee Corner Cabinet UK (32 Models, 90–170 cm)',
      sku: 'CAB-UK-CC-SERIES',
      category: 'Home Coffee Corners & Barista Cabinets',
      description:
        '32 made-to-measure 18mm Grade-A full-MDF home coffee corner cabinets (90–170 cm) with contactless daylight LED lighting, 6mm tempered smoked glass vitrines, soft-close drawers, and UK DDP kerbside delivery.',
      brand: { '@type': 'Brand', name: 'Cabivella UK' },
      manufacturer: { '@id': `${origin}/#organization` },
      material: '18mm Grade-A Full MDF & 6mm Tempered Smoked Glass',
      url: `${origin}/coffee-corners/`,
      image: [
        `${origin}/assets/kk-evsel/kk-ev-01-riva-90-kum-beji-01.webp`,
        `${origin}/assets/kk-evsel/kk-ev-04-riva-170-kum-beji-01.webp`,
        `${origin}/assets/kk-evsel/kk-ev-11-claro-170-beyaz-01.webp`,
        `${origin}/assets/kk-evsel/kk-ev-26-toscana-140-01.webp`
      ],
      offers: {
        '@type': 'AggregateOffer',
        '@id': `${origin}/coffee-corners/#aggregate-offer`,
        url: `${origin}/coffee-corners/`,
        priceCurrency: 'GBP',
        lowPrice: '1250',
        highPrice: '2950',
        offerCount: 32,
        availability: 'https://schema.org/MadeToOrder',
        itemCondition: 'https://schema.org/NewCondition',
        priceSpecification: {
          '@type': 'PriceSpecification',
          priceCurrency: 'GBP',
          minPrice: 1250,
          maxPrice: 2950
        },
        seller: { '@id': `${origin}/#organization` },
        shippingDetails: {
          '@type': 'OfferShippingDetails',
          shippingRate: {
            '@type': 'MonetaryAmount',
            value: '0',
            currency: 'GBP'
          },
          shippingDestination: {
            '@type': 'DefinedRegion',
            addressCountry: 'GB'
          },
          deliveryTime: {
            '@type': 'ShippingDeliveryTime',
            handlingTime: {
              '@type': 'QuantitativeValue',
              minValue: 14,
              maxValue: 28,
              unitCode: 'DAY'
            },
            transitTime: {
              '@type': 'QuantitativeValue',
              minValue: 7,
              maxValue: 14,
              unitCode: 'DAY'
            }
          }
        },
        hasMerchantReturnPolicy: {
          '@type': 'MerchantReturnPolicy',
          applicableCountry: 'GB',
          returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted'
        }
      }
    });
  }

  if (page.faqs && page.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: page.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer
        }
      }))
    });
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}
