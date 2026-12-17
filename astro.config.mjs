import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdir, rm, writeFile } from 'node:fs/promises';
import redirecciones from './src/config/redirecciones.json' with { type: 'json' };

// Escribe dist/_redirects (formato Netlify y Cloudflare Pages) con los 301.
const mapaRedirecciones = {
  name: 'mapa-redirecciones',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const lineas = redirecciones.map(({ de, a }) => `${encodeURI(de)} ${encodeURI(a)} 301`);
      await writeFile(new URL('_redirects', dir), lineas.join('\n') + '\n');
      // macOS crea archivos «._» en discos externos: no deben publicarse.
      for (const f of await readdir(dir, { recursive: true })) if (f.split('/').pop().startsWith('._')) await rm(new URL(f.split('/').map(encodeURIComponent).join('/'), dir), { force: true });
    },
  },
};

export default defineConfig({
  site: 'https://www.solentine.com',
  trailingSlash: 'ignore',
  redirects: Object.fromEntries(redirecciones.map(({ de, a }) => [de, { status: 301, destination: a }])),
  integrations: [
    sitemap({ filter: (url) => !/\/(interno|aviso-legal|politica-de|newsletter\/(confirmar|preferencias|baja))/.test(url) }),
    mapaRedirecciones,
  ],
});
