import puppeteer from 'puppeteer-core';
import { existsSync } from 'node:fs';
const rutas = [process.env.CHROME, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', 'C:/Program Files/Google/Chrome/Application/chrome.exe'];
export const abrirNavegador = () => puppeteer.launch({ executablePath: rutas.find((r) => r && existsSync(r)), headless: true, protocolTimeout: 30000 });
export const pantallas = { movil: { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }, tableta: { width: 820, height: 1180, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }, escritorio: { width: 1440, height: 900 } };
/** Recorre la página para que carguen las imágenes diferidas. */
export async function cargarTodo(p) {
  await p.evaluate(async () => { document.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; }); await document.fonts.ready; await Promise.all([...document.images].map((i) => i.complete || new Promise((ok) => { i.onload = i.onerror = ok; })).map((x, n) => Promise.race([Promise.resolve(x).then(() => document.images[n].decode()).catch(() => {}), new Promise((ok) => setTimeout(ok, 4000))]))); });
}
