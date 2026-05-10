// @ts-check
import { defineConfig } from 'astro/config';
import { createI18n } from '@otrodigital/astro-i18n-next';
import en from './src/i18n/en.json' with { type: 'json' };
import es from './src/i18n/es.json' with { type: 'json' };

// https://astro.build/config
export default defineConfig({
  integrations: [
    createI18n({
      defaultLocale: 'en',
      locales: ['en', 'es'],
      localeLabels: { en: 'English', es: 'Español' },
      localeHtmlLang: { en: 'en', es: 'es' },
      translations: { en, es },
      pagesDir: 'src/pages',
      contentRoutes: {
        references: {
            template: 'src/pages/references/_[...slug].astro',
            contentDir: 'src/content/references',
            prefixes: { en: 'references', es: 'referencias' },
        },
        // cards: {
        //     template: 'src/pages/cards/_[...slug].astro',
        //     contentDir: 'src/content/cards',
        //     prefixes: { en: 'cards', es: 'cartas' },
        // }
    },
    })
  ]
});
