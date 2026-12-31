import de from './de.ts';
import en from './en.ts';
import pl from './pl.ts';
import ru from './ru.ts';
import uz from './uz.ts';

export type Dict = typeof en;

export const langs = ['pl', 'ru', 'uz', 'de', 'en'] as const;
export type Lang = (typeof langs)[number];

export const dicts: Record<Lang, Dict> = { pl, ru, uz, de, en };

export const langNames: Record<Lang, string> = {
  pl: 'Polski',
  ru: 'Русский',
  uz: 'Oʻzbekcha',
  de: 'Deutsch',
  en: 'English',
};

/** Page addresses, translated so each language is findable in search. */
export const slugs = {
  employers: { pl: 'pracodawcy', ru: 'rabotodatelyam', uz: 'ish-beruvchilar', de: 'arbeitgeber', en: 'employers' },
  jobs: { pl: 'oferty-pracy', ru: 'vakansii', uz: 'vakansiyalar', de: 'stellen', en: 'jobs' },
  crew: { pl: 'ekipa', ru: 'brigada', uz: 'brigada', de: 'team', en: 'crew' },
  contact: { pl: 'kontakt', ru: 'kontakty', uz: 'aloqa', de: 'kontakt', en: 'contact' },
  privacy: { pl: 'prywatnosc', ru: 'konfidencialnost', uz: 'maxfiylik', de: 'datenschutz', en: 'privacy' },
  company: { pl: 'dane-firmy', ru: 'rekvizity', uz: 'rekvizitlar', de: 'impressum', en: 'company' },
  thanks: { pl: 'dziekujemy', ru: 'spasibo', uz: 'rahmat', de: 'danke', en: 'thank-you' },
} satisfies Record<string, Record<Lang, string>>;

export type Section = keyof typeof slugs;
export const sections = Object.keys(slugs) as Section[];

export function href(lang: Lang, section?: Section, job?: string): string {
  return ['', lang, section && slugs[section][lang], job, ''].filter((p) => p !== undefined).join('/');
}
