import { siteConfig } from '../data/navigation';
import type { ModelDetail } from '../data/models';

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteConfig.siteUrl}/#organization`,
    'name': 'Cabivella UK',
    'alternateName': ['Cabivella', 'Cabivella Cabinetry UK'],
    'url': `${siteConfig.siteUrl}/`,
    'logo': {
      '@type': 'ImageObject',
      'url': `${siteConfig.siteUrl}/assets/img/cabivella-crest-transparent.webp`,
      'width': '898',
      'height': '892'
    },
    'image': `${siteConfig.siteUrl}/assets/img/homepage-hero-approved.webp`,
    'email': siteConfig.email,
    'telephone': siteConfig.phoneClean,
    'sameAs': [
      siteConfig.whatsappUrl
    ],
    'areaServed': {
      '@type': 'Country',
      'name': 'United Kingdom'
    },
    'address': {
      '@type': 'PostalAddress',
      'addressLocality': 'London',
      'addressCountry': 'GB'
    }
  };
}

export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.siteUrl}/#website`,
    'name': 'Cabivella UK',
    'url': `${siteConfig.siteUrl}/`,
    'publisher': { '@id': `${siteConfig.siteUrl}/#organization` },
    'inLanguage': 'en-GB',
    'potentialAction': {
      '@type': 'SearchAction',
      'target': `${siteConfig.siteUrl}/search/?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': items.map((item, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'name': item.name,
      'item': item.url.startsWith('http') ? item.url : `${siteConfig.siteUrl}${item.url}`
    }))
  };
}

export function getServiceItemPageSchema(model: ModelDetail, canonicalUrl: string) {
  const imageUrl = model.image.startsWith('http') ? model.image : `${siteConfig.siteUrl}${model.image}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemPage',
    '@id': `${canonicalUrl}#itempage`,
    'url': canonicalUrl,
    'name': model.title,
    'mainEntity': {
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      'name': model.title,
      'serviceType': `Made-to-Measure ${model.categoryTitle || 'Architectural Cabinetry'}`,
      'description': model.description,
      'image': imageUrl,
      'provider': { '@id': `${siteConfig.siteUrl}/#organization` },
      'areaServed': {
        '@type': 'Country',
        'name': 'United Kingdom'
      }
    }
  };
}

export function getCollectionPageSchema(
  title: string,
  description: string,
  canonicalUrl: string,
  items: { name: string; url: string; image: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${canonicalUrl}#collection`,
    'url': canonicalUrl,
    'name': title,
    'description': description,
    'isPartOf': { '@id': `${siteConfig.siteUrl}/#website` },
    'mainEntity': {
      '@type': 'ItemList',
      'itemListElement': items.slice(0, 30).map((it, idx) => ({
        '@type': 'ListItem',
        'position': idx + 1,
        'name': it.name,
        'url': it.url.startsWith('http') ? it.url : `${siteConfig.siteUrl}${it.url}`,
        'image': it.image.startsWith('http') ? it.image : `${siteConfig.siteUrl}${it.image}`
      }))
    }
  };
}

export function getProductSchema(model: ModelDetail, canonicalUrl: string) {
  return getServiceItemPageSchema(model, canonicalUrl);
}
