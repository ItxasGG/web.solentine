/** Plantilla de la newsletter. Los módulos sin contenido no se muestran. */
import type { CollectionEntry } from 'astro:content';
import { contacto, especialidades } from '../config/sitio';
import { dia, mesCorto, type Sesion } from './datos';
const e = (t: string) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const S = "font-family:Roboto,Helvetica,Arial,sans-serif;font-size:17px;line-height:27px;color:#142E3B;margin:0 0 16px";
const T = "font-family:'Noto Serif Display',Didot,Georgia,serif;font-weight:normal;font-size:28px;line-height:34px;color:#142E3B;margin:0 0 14px";
/** base vacía = rutas relativas para la vista previa. En un envío real, usa https://www.solentine.com */
type Opciones = { base: string; logo: string; posi: string; sesiones: Sesion[]; urlPreferencias: string; urlBaja: string };
export function correoNewsletter(ed: CollectionEntry<'ediciones'>['data'], o: Opciones) {
  const url = (r: string) => e(o.base ? new URL(r, o.base).href : r);
  const p = (t: string) => `<p style="${S}">${e(t)}</p>`;
  const enlace = (t: string, r: string) => `<p style="${S};margin:0"><a href="${url(r)}" style="color:#142E3B;font-weight:bold;text-decoration:underline">${e(t)}</a></p>`;
  const boton = (t: string, r: string) => `<table role="presentation" cellpadding="0" cellspacing="0"><tr><td bgcolor="#142E3B"><a href="${url(r)}" style="display:inline-block;padding:14px 24px;font-family:Helvetica,Arial,sans-serif;font-size:16px;font-weight:bold;color:#ffffff;text-decoration:none">${e(t)}</a></td></tr></table>`;
  const bloque = (c: string, fondo = '#FAF9F5') => `<tr><td class="m" bgcolor="${fondo}" style="padding:36px 44px">${c}</td></tr>`;
  const partes: string[] = [];
  if (ed.saludo) partes.push(bloque(p(ed.saludo)));
  if (ed.idea) partes.push(bloque(`<h2 style="${T}">${e(ed.idea.titulo)}</h2>${ed.idea.parrafos.map(p).join('')}${boton(ed.idea.enlace, ed.idea.url)}`, '#FFFFFF'));
  if (ed.academia) {
    const l = o.sesiones.slice(0, ed.academia.maximo);
    partes.push(bloque(`<h2 style="${T}">${e(ed.academia.titulo)}</h2>` + (l.length
      ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${l.map((s) => `<tr><td width="96" valign="top" style="border-top:1px solid #9FB0B8;padding:14px 0;font-family:Georgia,serif;font-size:18px;line-height:24px;color:#142E3B">${dia(s.fecha)} de<br>${mesCorto(s.fecha)}</td><td valign="top" style="border-top:1px solid #9FB0B8;padding:14px 0"><a href="${url(s.url)}" style="font-family:Helvetica,Arial,sans-serif;font-size:17px;line-height:24px;font-weight:bold;color:#142E3B">${e(s.curso.data.nombre)}</a><br><span style="font-family:Helvetica,Arial,sans-serif;font-size:15px;line-height:22px;color:#47606C">${especialidades[s.curso.data.especialidad]}</span></td></tr>`).join('')}</table>${enlace('Ver la agenda completa', '/academia#agenda')}`
      : p(ed.academia.sinFechas) + enlace('Consultar próximas fechas', '/academia#a-medida')), '#E4EFFD'));
  }
  if (ed.showroom) partes.push(bloque(`<h2 style="${T}">${e(ed.showroom.titulo)}</h2>${p(ed.showroom.texto)}${enlace(ed.showroom.enlace, '/showroom#solicitar')}`));
  if (ed.posi) partes.push(bloque(`<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td class="c" width="130" valign="top"><img src="${e(o.posi)}" width="110" alt="Posi, el caballito de mar de Solentine" style="display:block;width:110px;height:auto;border:0;margin-bottom:16px"></td><td class="c" valign="top"><h2 style="${T}">${e(ed.posi.titulo)}</h2>${p(ed.posi.texto)}${enlace(ed.posi.enlace, '/belleza-con-proposito')}</td></tr></table>`, '#CEE0FD'));
  const pie = `font-family:Helvetica,Arial,sans-serif;font-size:14px;line-height:22px;color:#47606C;margin:0 0 10px`;
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${e(ed.asunto)}</title><style>@media(max-width:600px){.m{padding:28px 22px!important}.c{display:block!important;width:100%!important}h1{font-size:30px!important;line-height:36px!important}}</style></head><body style="margin:0;padding:0;background:#E9EEF0"><div style="display:none;max-height:0;overflow:hidden">${e(ed.preencabezado)}</div><table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#E9EEF0"><tr><td align="center"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;background:#FAF9F5"><tr><td class="m" bgcolor="#C3DCFC" style="padding:28px 44px 36px"><a href="${url('/')}"><img src="${e(o.logo)}" width="170" alt="Solentine" style="display:block;width:170px;height:auto;border:0"></a><p style="${S};margin:28px 0 8px">Solentine al día</p><h1 style="font-family:'Noto Serif Display',Didot,Georgia,serif;font-weight:normal;font-size:38px;line-height:44px;color:#142E3B;margin:0">${e(ed.asunto)}</h1></td></tr>${partes.join('')}<tr><td class="m" bgcolor="#FFFFFF" style="padding:30px 44px"><p style="${pie}">Solentine. ${contacto.calle}, ${contacto.cp} ${contacto.localidad}, ${contacto.region}<br><a href="mailto:${contacto.correo}" style="color:#142E3B">${contacto.correo}</a></p><p style="${pie}">Recibes este correo porque confirmaste tu suscripción. <a href="${e(o.urlPreferencias)}" style="color:#142E3B">Cambiar mis temas</a> o <a href="${e(o.urlBaja)}" style="color:#142E3B">darme de baja</a>.</p></td></tr></table></td></tr></table></body></html>`;
}
