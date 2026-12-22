/** Vista previa interna. Solo se genera con PUBLIC_PRUEBAS=si o en desarrollo, nunca en la web publicada. */
import type { APIRoute } from 'astro';
import { getCollection, getEntry } from 'astro:content';
import { getImage } from 'astro:assets';
import logo from '../../../assets/marca/logotipo-horizontal.png';
import posi from '../../../assets/marca/posi.png';
import { pruebas } from '../../../config/sitio';
import { correoNewsletter } from '../../../lib/correo';
import { sesiones } from '../../../lib/datos';
export async function getStaticPaths() {
  if (!pruebas && !import.meta.env.DEV) return [];
  return (await getCollection('ediciones')).map((e) => ({ params: { id: e.id } }));
}
export const GET: APIRoute = async ({ params }) => {
  const ed = (await getEntry('ediciones', params.id!))!.data;
  const reales = (await sesiones()).proximas.filter((s) => s.curso.collection === 'formaciones' && s.enBaleares);
  const html = correoNewsletter(ed, { base: '', sesiones: reales, logo: (await getImage({ src: logo, width: 400, format: 'png' })).src, posi: (await getImage({ src: posi, width: 260, format: 'png' })).src, urlPreferencias: '{{url_preferencias}}', urlBaja: '{{url_baja}}' });
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
};
