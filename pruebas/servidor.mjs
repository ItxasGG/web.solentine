/**
 * Servidor LOCAL de pruebas: sirve dist-pruebas y simula los servicios de consultas y newsletter.
 * No envía nada a internet. Los correos se guardan como archivos en pruebas/salida/correos.
 * Sirve también como referencia del contrato que debe cumplir el servicio real.
 */
import http from 'node:http';
import { createHash, randomBytes } from 'node:crypto';
import { mkdirSync, rmSync, statSync, createReadStream, writeFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = fileURLToPath(new URL('.', import.meta.url));
const salida = join(aqui, 'salida');
const CADUCA = 48 * 3600 * 1000;
const tipos = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' };
const huella = (t) => createHash('sha256').update(t).digest('hex');

export function crearServidor({ raiz = join(aqui, '..', 'dist-pruebas') } = {}) {
  rmSync(salida, { recursive: true, force: true }); mkdirSync(join(salida, 'correos'), { recursive: true });
  const estado = { consultas: [], suscripciones: new Map(), correos: [], fallar: false };
  const tokens = new Map(); // huella -> { correo, uso, caduca }
  const token = (correo, uso, vida = Infinity) => { const t = randomBytes(24).toString('base64url'); tokens.set(huella(t), { correo, uso, caduca: Date.now() + vida }); return t; };
  const leer = (t, usos) => { const d = t && tokens.get(huella(t)); return d && d.caduca > Date.now() && usos.includes(d.uso) ? d : null; };
  const enviar = (para, asunto, texto) => { estado.correos.push({ para, asunto, texto }); writeFileSync(join(salida, 'correos', `${String(estado.correos.length).padStart(3, '0')}.txt`), `Para: ${para}\nAsunto: ${asunto}\n\n${texto}\n`); };
  const ocultar = (c) => c.replace(/^(.).*(@.*)$/, '$1…$2');

  const api = {
    'POST consultas': (b) => { if (b.trampa) return { ok: true }; if (!b.motivo || !b.campos) return null; estado.consultas.push(b); return { ok: true }; },
    'POST altas': (b, base) => {
      const correo = String(b.correo ?? '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo) || b.consentimiento !== true) return null;
      const ya = estado.suscripciones.get(correo);
      // La respuesta es siempre la misma para no revelar quién está en la lista.
      if (ya?.estado === 'confirmada') enviar(correo, 'Ya estás en la newsletter de Solentine', `Puedes cambiar tus temas aquí:\n${base}/newsletter/preferencias?token=${token(correo, 'gestion')}`);
      else {
        estado.suscripciones.set(correo, { estado: 'pendiente', temas: b.temas ?? [], solicitud: new Date().toISOString(), textoConsentimiento: b.textoConsentimiento, origen: b.origen });
        enviar(correo, 'Confirma tu alta en la newsletter de Solentine', `Pulsa este enlace para terminar el alta. Caduca en 48 horas:\n${base}/newsletter/confirmar?token=${token(correo, 'confirmar', CADUCA)}`);
      }
      return { ok: true, estado: 'pendiente' };
    },
    'GET preferencias': (q) => { const d = leer(q.token, ['confirmar', 'gestion']); const s = d && estado.suscripciones.get(d.correo); return s ? { ok: true, correo: ocultar(d.correo), temas: s.temas, estado: s.estado } : null; },
    'POST confirmar': (b, base) => {
      const d = leer(b.token, ['confirmar']); const s = d && estado.suscripciones.get(d.correo); if (!s || s.estado === 'baja') return null;
      if (s.estado !== 'confirmada') { s.estado = 'confirmada'; s.confirmacion = new Date().toISOString(); enviar(d.correo, 'Alta confirmada', `Cambiar temas: ${base}/newsletter/preferencias?token=${token(d.correo, 'gestion')}\nBaja: ${base}/newsletter/baja?token=${token(d.correo, 'gestion')}`); }
      return { ok: true, estado: 'confirmada', token: token(d.correo, 'gestion') };
    },
    'POST preferencias': (b) => { const d = leer(b.token, ['gestion']); const s = d && estado.suscripciones.get(d.correo); if (!s || s.estado !== 'confirmada' || !Array.isArray(b.temas)) return null; s.temas = b.temas; return { ok: true }; },
    'POST baja': (b) => { const d = leer(b.token, ['gestion']); const s = d && estado.suscripciones.get(d.correo); if (!s) return null; s.estado = 'baja'; s.baja = new Date().toISOString(); return { ok: true }; },
  };

  const servidor = http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const json = (c, d) => { res.writeHead(c, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(d)); };
    if (url.pathname.startsWith('/api/')) {
      if (estado.fallar) return json(500, { ok: false, error: 'fallo simulado' });
      let cuerpo = ''; for await (const t of req) { cuerpo += t; if (cuerpo.length > 1e5) return json(413, { ok: false }); }
      let datos; try { datos = req.method === 'GET' ? Object.fromEntries(url.searchParams) : JSON.parse(cuerpo); } catch { return json(400, { ok: false }); }
      const r = api[`${req.method} ${url.pathname.slice(5)}`]?.(datos, url.origin);
      return r ? json(200, r) : json(400, { ok: false, error: 'solicitud no válida' });
    }
    const limpia = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, '');
    for (const f of [join(raiz, limpia), join(raiz, limpia, 'index.html')]) {
      try { if (statSync(f).isFile()) { res.writeHead(200, { 'Content-Type': tipos[extname(f)] ?? 'application/octet-stream' }); return createReadStream(f).pipe(res); } } catch { /* siguiente */ }
    }
    res.writeHead(404, { 'Content-Type': tipos['.html'] }); createReadStream(join(raiz, '404.html')).pipe(res);
  });
  return { servidor, estado };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const puerto = Number(process.env.PUERTO ?? 4330);
  crearServidor().servidor.listen(puerto, '127.0.0.1', () => console.log(`Web con servicios simulados: http://localhost:${puerto}\nVista previa de la newsletter: http://localhost:${puerto}/interno/newsletter/01.html\nCorreos simulados: pruebas/salida/correos`));
}
