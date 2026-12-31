import { defineNuxtConfig } from 'nuxt/config';
import tsconfigPaths from 'vite-tsconfig-paths'
import { getGoodFridays } from './composables/useBankHolidays'

const goodFridays = await getGoodFridays();
import christmasServices from './data/ChristmasServices';
import { getEasterServices } from './data/EasterServices';

// A seasonal page only goes in the sitemap while it still has an upcoming service.
// Same rule as the pages themselves: a service counts until 2 hours before it starts.
// The site rebuilds every other day, so this updates itself.
const hasUpcoming = (list: { date: string; time: string }[]) => {
  const cutoff = new Date();
  cutoff.setHours(cutoff.getHours() + 2);
  return list.some(({ date, time }) => {
    const [y, m, d] = date.split('-');
    const [hh, mm] = time.split(':');
    return new Date(Number(y), Number(m) - 1, Number(d), Number(hh), Number(mm)) > cutoff;
  });
};
const easterServices = await getEasterServices(new Date().getFullYear(), goodFridays);
const hiddenSeasonalPages = [
  ...(hasUpcoming(christmasServices) ? [] : ['/seasonal/christmas-services', '/seasonal/christmas-services/']),
  ...(hasUpcoming(easterServices) ? [] : ['/seasonal/easter', '/seasonal/easter/']),
];

export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  ssr: true,
  devtools: { enabled: false },
  modules: ['@nuxtjs/sitemap', 'nuxt-seo-utils'],
  // Used for the sitemap, canonical links and social share tags
  site: {
    url: 'https://enonbaptistchatham.org.uk',
    name: 'Enon Baptist Church',
    defaultLocale: 'en'
  },
  sitemap: {
    // The calendar feeds are files, not pages
    exclude: ['/calendar/**', ...hiddenSeasonalPages]
  },
  css: ['~/public/css/site.css'], 
  nitro: {
    prerender: {
      routes: [
        '/calendar/all.ics',
        '/calendar/first-steps.ics',
        '/calendar/discoverers.ics',
        '/calendar/coffee-morning.ics',
      ],
    },
  },
  alias: {
    '@': './',
  },
  app: {
    head: {
      title: 'Enon Baptist Church',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        // Default share card (WhatsApp, Facebook, X). Pages still set their own title and description.
        { property: 'og:site_name', content: 'Enon Baptist Church' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'en_GB' },
        { property: 'og:image', content: 'https://enonbaptistchatham.org.uk/images/share-1200x630.jpg' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'Enon Baptist Church, Skinner Street, Chatham' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: 'https://enonbaptistchatham.org.uk/images/share-1200x630.jpg' },
      ],
      link: [
        { rel: 'icon',type: 'image/x-icon', href: '/images/new-logo.ico' },  
      ],
      htmlAttrs: {
        lang: 'en'
      }
    },
    pageTransition: { name: 'page', mode: 'out-in' }
  },
  typescript: {
    shim: false,
    tsConfig: {
      compilerOptions: {
        lib: ['esnext', 'dom'],  // Adding 'dom' here enables DOM-related types like window, document, etc.
      }
    }
  },
  vue: {
      compilerOptions: {
        isCustomElement: (tag: string) => tag.startsWith('swiper-')
      }
    } as any,
  vite: {
    build: {
      minify: 'esbuild',  // Minify JavaScript using esbuild
      terserOptions: {
        compress: {
          drop_console: true,  // Remove console.log and other debug output
        },
        mangle: {
          toplevel: true,  // Enable mangling of top-level variable names
        },
        
      },
      
    },
    
    optimizeDeps: {
        include: [
          '@vueuse/core',
        ]
      },
      resolve: {
      tsconfigPaths: true,
    },
    server: {
      allowedHosts: ['enonbaptistchatham.org.uk', 'localhost']
    },
    plugins: [tsconfigPaths()]
  },
  runtimeConfig: {
    public: {
      goodFridays,
    },
  },
})
