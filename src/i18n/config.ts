export const LOCALES = ['en', 'fr', 'zh'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_META: Record<Locale, { label: string; shortLabel: string; htmlLang: string; ogLocale: string }> = {
  en: { label: 'English', shortLabel: 'EN', htmlLang: 'en', ogLocale: 'en_US' },
  fr: { label: 'Français', shortLabel: 'FR', htmlLang: 'fr', ogLocale: 'fr_FR' },
  zh: { label: '简体中文', shortLabel: '中文', htmlLang: 'zh-CN', ogLocale: 'zh_CN' },
};

export type PageRoute = '' | 'services' | 'about' | 'insights' | 'contact' | 'privacy' | 'nda';

/**
 * Builds a clean localized path.
 * Default locale (en) lives at root: /, /services, /about, ...
 * Other locales live at /fr, /fr/services, /zh, /zh/services, ...
 */
export function getLocalizedPath(locale: Locale, route: PageRoute = ''): string {
  const cleanRoute = route ? `/${route}` : '';
  if (locale === DEFAULT_LOCALE) {
    return cleanRoute || '/';
  }
  return `/${locale}${cleanRoute}`;
}

export function getAlternateUrls(siteUrl: string, route: PageRoute) {
  const base = siteUrl.replace(/\/$/, '');
  return LOCALES.map((locale) => ({
    locale,
    hrefLang: LOCALE_META[locale].htmlLang,
    href: `${base}${getLocalizedPath(locale, route)}`,
  }));
}
