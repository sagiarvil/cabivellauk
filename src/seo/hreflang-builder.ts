export interface HreflangEntry {
  readonly lang: string;
  readonly url: string;
}

export const SUPPORTED_LOCALES = ['en-GB'] as const;

export function buildHreflangTags(route: string, domain = 'cabivella.co.uk'): HreflangEntry[] {
  const origin = `https://${domain}`;
  const cleanRoute =
    route === '/'
      ? '/'
      : route.endsWith('/') || route.endsWith('.html')
        ? route
        : `${route}/`;

  return [
    { lang: 'en-GB', url: `${origin}${cleanRoute}` },
    { lang: 'x-default', url: `${origin}${cleanRoute}` }
  ];
}
