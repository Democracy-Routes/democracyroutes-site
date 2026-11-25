import en from './en';
import it from './it';
import fr from './fr';
import de from './de';
import es from './es';
import len from './landing/en';
import lit from './landing/it';
import lfr from './landing/fr';
import lde from './landing/de';
import les from './landing/es';
import { langs, defaultLang, type Lang } from '../data/site';
import { landingKeys, type LandingKey } from '../data/landing';

export const t: Record<Lang, typeof en> = { en, it, fr, de, es };
// Texts of the product pages (Citizens, Nextcloud app, self-hosting, Polis).
export const tl: Record<Lang, typeof len> = { en: len, it: lit, fr: lfr, de: lde, es: les };

export type BasePage = 'home' | 'about' | 'scope' | 'team' | 'contact' | 'privacy';
export type PageKey = BasePage | LandingKey;
export const pageKeys: PageKey[] = ['home', ...landingKeys, 'about', 'scope', 'team', 'contact', 'privacy'];
export const isLanding = (p: PageKey | null): p is LandingKey => !!p && (landingKeys as string[]).includes(p);

// English lives at the root, every other language under its code: /it/chi-siamo/
export function href(lang: Lang, page: PageKey): string {
  const prefix = lang === defaultLang ? '' : `/${lang}`;
  if (page === 'home') return `${prefix}/`;
  const slug = isLanding(page) ? tl[lang].slugs[page] : t[lang].slugs[page];
  return `${prefix}/${slug}/`;
}

export function allRoutes() {
  return langs.flatMap((lang) => pageKeys.map((page) => ({ lang, page, path: href(lang, page) })));
}
