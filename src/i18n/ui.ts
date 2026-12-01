export const languages = {
  es: 'Español',
  en: 'English',
} as const;

export type Locale = keyof typeof languages;

export const defaultLocale: Locale = 'es';

export const ui = {
  es: {
    nav: {
      home: 'Presentación',
      research: 'Investigación',
      publications: 'Publicaciones',
      teaching: 'Docencia',
      activities: 'Actividades',
      outreach: 'Divulgación',
      cv: 'CV',
      contact: 'Contacto',
    },
    siteDescription: 'Andrés F. Villamil-Lozano — Doctor en Filosofía de la Ciencia (UNAM)',
    footer: 'Todos los derechos reservados.',
    languageLabel: 'Idioma',
  },
  en: {
    nav: {
      home: 'Home',
      research: 'Research',
      publications: 'Publications',
      teaching: 'Teaching',
      activities: 'Activities',
      outreach: 'Outreach',
      cv: 'CV',
      contact: 'Contact',
    },
    siteDescription: 'Andrés F. Villamil-Lozano — PhD in Philosophy of Science (UNAM)',
    footer: 'All rights reserved.',
    languageLabel: 'Language',
  },
} as const;

export function getLocaleFromPath(path: string): Locale {
  return path.startsWith('/en/') || path === '/en' ? 'en' : 'es';
}

export function useTranslations(locale: Locale) {
  return ui[locale];
}
