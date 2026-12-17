import { getCollection, getEntries, type CollectionEntry } from 'astro:content';
import { pruebas } from '../config/sitio';

export type Formacion = CollectionEntry<'formaciones'>;
export type Sesion = { id: string; fecha: string; horario?: string; plazas?: number; estado: 'abierta' | 'completa'; curso: Formacion; url: string };

/** Fecha de hoy en Baleares, en formato AAAA-MM-DD. */
export const hoy = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(new Date());

const aFecha = (f: string) => new Date(`${f}T12:00:00Z`);
export const fechaLarga = (f: string) => new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(aFecha(f));
export const mesLargo = (f: string) => { const t = new Intl.DateTimeFormat('es-ES', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(aFecha(f)); return t[0].toUpperCase() + t.slice(1); };
export const dia = (f: string) => String(Number(f.slice(8)));
export const diaSemana = (f: string) => new Intl.DateTimeFormat('es-ES', { weekday: 'long', timeZone: 'UTC' }).format(aFecha(f));
export const mesCorto = (f: string) => new Intl.DateTimeFormat('es-ES', { month: 'long', timeZone: 'UTC' }).format(aFecha(f));
export const fechaArticulo = (d: Date) => new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);

export const modalidades = { presencial: 'Presencial', online: 'En línea', hibrida: 'Presencial o en línea' } as const;

export async function formaciones(): Promise<Formacion[]> {
  const reales = await getCollection('formaciones', (f) => f.data.publicado);
  const ficticias = pruebas ? ((await getCollection('formacionesPrueba')) as unknown as Formacion[]) : [];
  return [...reales, ...ficticias];
}
export async function sesiones() {
  const todas: Sesion[] = (await formaciones())
    .flatMap((curso) => curso.data.convocatorias.map((c) => ({ ...c, curso, url: `/academia/${curso.id}` })))
    .sort((a, b) => a.fecha.localeCompare(b.fecha));
  const limite = hoy();
  return { proximas: todas.filter((s) => s.fecha >= limite), pasadas: todas.filter((s) => s.fecha < limite).reverse() };
}
const porOrden = <T extends { data: { orden: number } }>(l: T[]) => l.sort((a, b) => a.data.orden - b.data.orden);
export const marcas = async () => porOrden(await getCollection('marcas', (m) => m.data.publicado));
export const equipos = async () => porOrden(await getCollection('equipos', (e) => e.data.publicado));
export const equipo = async () => porOrden(await getCollection('equipo'));
export const sectores = async () => porOrden(await getCollection('sectores'));
export const articulos = async () => (await getCollection('articulos')).sort((a, b) => +b.data.fecha - +a.data.fecha);
export const capitulosPosi = async () => porOrden(await getCollection('posi'));
export const edicionesPublicas = async () => (await getCollection('ediciones', (e) => e.data.estado === 'enviada' && e.data.autorizadaParaWeb)).sort((a, b) => b.data.numero - a.data.numero);
export { getEntries };
