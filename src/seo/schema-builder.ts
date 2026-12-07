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
      '@type': 'Organization',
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
        'Bespoke architectural cabinetry, solid timber in-frame kitchens, home coffee corners, bathroom vanities, pantry larders and fitted wooden storage crafted for UK residences.',
      email: 'enquiries@cabivella.co.uk',
      telephone: '+447898262110',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom'
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'London',
        addressCountry: 'GB'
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
