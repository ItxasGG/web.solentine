/** node pruebas/capturas.mjs [carpeta] [ruta=nombre ...] */
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { abrirNavegador, cargarTodo, pantallas } from './navegador.mjs';
import { crearServidor } from './servidor.mjs';
const [carpeta = 'entrega/capturas', ...extra] = process.argv.slice(2);
const paginas = extra.length ? extra.map((e) => e.split('=')) : [['/', 'portada'], ['/academia', 'academia'], ['/showroom', 'showroom'], ['/asesoramiento-empresarial', 'asesoramiento'], ['/belleza-con-proposito', 'belleza-con-proposito'], ['/newsletter', 'newsletter'], ['/interno/newsletter/01.html', 'correo-newsletter-01']];
mkdirSync(carpeta, { recursive: true });
// La web sale de dist; la vista previa del correo, de dist-pruebas.
const abrir = async (d) => { const { servidor } = crearServidor({ raiz: fileURLToPath(new URL(`../${d}`, import.meta.url)) }); await new Promise((r) => servidor.listen(0, '127.0.0.1', r)); return { servidor, base: `http://localhost:${servidor.address().port}` }; };
const web = await abrir('dist'); const demo = await abrir('dist-pruebas');
await Promise.all(['movil', 'escritorio'].map(async (t) => { const n = await abrirNavegador(); const p = await n.newPage(); await p.setViewport({ ...pantallas[t], deviceScaleFactor: 1 });
  for (const [ruta, nombre] of paginas) { await p.goto((ruta.startsWith('/interno') ? demo : web).base + ruta, { waitUntil: 'load' }); await cargarTodo(p); await p.screenshot({ path: `${carpeta}/${nombre}-${t}.jpg`, type: 'jpeg', quality: 78, fullPage: true }); } await n.close(); }));
 // Copia del correo en un solo archivo, con las imágenes incluidas.
let html = await (await fetch(`${demo.base}/interno/newsletter/01.html`)).text();
for (const [, src] of html.matchAll(/<img src="(\/[^"]+)"/g)) html = html.replace(src, `data:image/png;base64,${Buffer.from(await (await fetch(demo.base + src)).arrayBuffer()).toString('base64')}`);
if (!extra.length) writeFileSync('entrega/newsletter-01-vista-previa.html', html);
web.servidor.close(); demo.servidor.close();
