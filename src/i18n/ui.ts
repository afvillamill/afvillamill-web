export const languages = {
  es: 'Español',
  en: 'English',
} as const;

export type Locale = keyof typeof languages;

export const defaultLocale: Locale = 'es';

export const ui = {
  es: {
    nav: {
      home: 'Sobre mí',
      research: 'Investigación',
      publications: 'Publicaciones',
      talks: 'Ponencias',
      teaching: 'Docencia',
      activities: 'Comunidad',
      outreach: 'Divulgación',
      blog: 'Blog',
      cv: 'CV',
      contact: 'Contacto',
    },
    siteDescription: 'Andrés F. Villamil-Lozano — Doctor en Filosofía de la Ciencia (UNAM)',
    footer: 'Todos los derechos reservados.',
    languageLabel: 'Idioma',
    pronoun: 'él',
    profession: 'Filósofo',
    menuLabel: 'Menú',
    themeToDark: 'Cambiar a versión nocturna',
    themeToLight: 'Cambiar a versión diurna',
    alphabetical: 'en orden alfabético',
    photoPlaceholder: 'Espacio para imagen',
    imageViewer: 'Imagen ampliada',
    close: 'Cerrar',
  },
  en: {
    nav: {
      home: 'About me',
      research: 'Research',
      publications: 'Publications',
      talks: 'Talks',
      teaching: 'Teaching',
      activities: 'Community',
      outreach: 'Outreach',
      blog: 'Blog',
      cv: 'CV',
      contact: 'Contact',
    },
    siteDescription: 'Andrés F. Villamil-Lozano — PhD in Philosophy of Science (UNAM)',
    footer: 'All rights reserved.',
    languageLabel: 'Language',
    pronoun: 'he/him',
    profession: 'Philosopher',
    menuLabel: 'Menu',
    themeToDark: 'Switch to dark mode',
    themeToLight: 'Switch to light mode',
    alphabetical: 'in alphabetical order',
    photoPlaceholder: 'Image placeholder',
    imageViewer: 'Enlarged image',
    close: 'Close',
  },
} as const;

export function getLocaleFromPath(path: string): Locale {
  return path.startsWith('/en/') || path === '/en' ? 'en' : 'es';
}

export function useTranslations(locale: Locale) {
  return ui[locale];
}
