export type PageRole = 'home' | 'hub' | 'category' | 'service' | 'tool' | 'article' | 'legal';
export type IndexDirective = 'index, follow' | 'noindex, follow';
export type MobilePrimaryAction = 'call' | 'navigate' | 'form';

export interface SemanticTriple {
  readonly subject: string;
  readonly predicate: string;
  readonly object: string;
}

export interface SeoEntityRef {
  readonly id: string;
  readonly name: string;
  readonly type: 'Organization' | 'CollectionPage' | 'Service' | 'Article' | 'WebPage' | 'AboutPage';
  readonly sameAs: readonly string[];
}

export interface MobileConfig {
  readonly viewport: string;
  readonly primaryAction: MobilePrimaryAction;
  readonly bottomNavEnabled: boolean;
  readonly thumbZonePosition: 'bottom-center' | 'bottom-right';
  readonly touchTargetsValidated: boolean;
  readonly horizontalScrollFree: boolean;
  readonly thumbSafeHeroAnswer: boolean;
  readonly voiceQueryPatterns: readonly string[];
  readonly speakableSelectors: readonly string[];
  readonly pwaInstallable: boolean;
}

export interface MobileCwvBudget {
  readonly lcpMs: number;
  readonly inpMs: number;
  readonly cls: number;
  readonly ttfbMs: number;
  readonly htmlKb: number;
}

export interface BreadcrumbItem {
  readonly name: string;
  readonly item: string;
}

export interface SeoFaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface SeoPageRecord {
  readonly route: `/${string}` | '/';
  readonly locale: string;
  readonly role: PageRole;
  readonly indexDirective: IndexDirective;
  readonly canonicalRoute: `/${string}` | '/';
  readonly title: string;
  readonly metaDescription: string;
  readonly h1: string;
  readonly image?: string;
  readonly primaryIntent: string;
  readonly primaryEntity: SeoEntityRef;
  readonly semanticTriples: readonly SemanticTriple[];
  readonly heroAnswerEngine: string;
  readonly keywords?: readonly string[];
  readonly faqs?: readonly SeoFaqItem[];
  readonly publishedAt: string;
  readonly modifiedAt: string;
  readonly bodyContentHash: string;
  readonly breadcrumbs: readonly BreadcrumbItem[];
  readonly mobile: MobileConfig;
  readonly mobileCwvBudget: MobileCwvBudget;
}
