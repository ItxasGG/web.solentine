/** Datos generales de la web. Cambia aquí el contacto, los destinos y el menú. */
export const contacto = {
  nombre: 'Solentine',
  calle: 'Carrer de Plató, 19',
  cp: '07198',
  localidad: 'Son Ferriol',
  region: 'Illes Balears',
  oficina: { texto: '971 760 563', tel: '+34971760563' },
  movil: { texto: '657 795 878', tel: '+34657795878' },
  correo: 'oficina@solentine.es',
  horario: ['De lunes a jueves, de 8:30 a 16:30', 'Viernes, de 8:30 a 14:30'],
  mapa: 'https://www.google.com/maps/dir/?api=1&destination=Carrer+de+Plat%C3%B3+19%2C+07198+Son+Ferriol',
  // Escribe el número (formato 34XXXXXXXXX) solo cuando esté comprobado. Vacío = no se muestra.
  whatsapp: '',
};

export const redes = [
  { nombre: 'Instagram', url: 'https://www.instagram.com/solentinecosmetica/' },
  { nombre: 'Facebook', url: 'https://www.facebook.com/SolentineCosmetica' },
  { nombre: 'LinkedIn', url: 'https://www.linkedin.com/company/solentine/' },
];

/** Correo al que se dirige cada tipo de consulta. «general» es el valor por defecto. */
export const destinos: Record<string, string> = {
  general: contacto.correo,
};

export const servicios = {
  consultas: (import.meta.env.PUBLIC_URL_CONSULTAS ?? '').replace(/\/$/, ''),
  newsletter: (import.meta.env.PUBLIC_URL_NEWSLETTER ?? '').replace(/\/$/, ''),
};
export const indexable = import.meta.env.PUBLIC_INDEXABLE === 'si';
export const pruebas = import.meta.env.PUBLIC_PRUEBAS === 'si';

export type Enlace = { texto: string; url: string };
export const menu: (Enlace | { texto: string; hijos: Enlace[] })[] = [
  { texto: 'Para tu negocio', hijos: [
    { texto: 'Peluquería', url: '/peluqueria' },
    { texto: 'Estética y clínicas', url: '/estetica-y-clinicas' },
    { texto: 'Hoteles y spas', url: '/hoteles-y-spas' },
    { texto: 'Asesoramiento empresarial', url: '/asesoramiento-empresarial' },
  ] },
  { texto: 'Marcas', url: '/marcas' },
  { texto: 'Aparatología', hijos: [
    { texto: 'Equipos', url: '/aparatologia' },
    { texto: 'Showroom', url: '/showroom' },
    { texto: 'Servicio técnico', url: '/servicio-tecnico' },
  ] },
  { texto: 'Academia', url: '/academia' },
  { texto: 'Solentine', hijos: [
    { texto: 'Nuestra historia', url: '/solentine' },
    { texto: 'Equipo', url: '/equipo' },
    { texto: 'Belleza con propósito', url: '/belleza-con-proposito' },
    { texto: 'Blog', url: '/blog' },
    { texto: 'Newsletter profesional', url: '/newsletter' },
  ] },
];

export const temasNewsletter = [
  { id: 'peluqueria', texto: 'Peluquería' },
  { id: 'estetica', texto: 'Estética y aparatología' },
  { id: 'spas', texto: 'Hoteles y spas' },
  { id: 'academia', texto: 'Academia' },
  { id: 'gestion', texto: 'Gestión del negocio' },
  { id: 'mediterraneo', texto: 'Mediterráneo y regeneración' },
];

export const temasBlog: Record<string, string> = {
  peluqueria: 'Peluquería',
  estetica: 'Estética',
  formacion: 'Formación',
  sostenibilidad: 'Sostenibilidad',
  equipos: 'Gestión de equipos',
  gestion: 'Gestión del negocio',
};

export const especialidades: Record<string, string> = {
  peluqueria: 'Peluquería',
  estetica: 'Estética',
  aparatologia: 'Aparatología',
  gestion: 'Gestión y equipos',
  spas: 'Formación para spas',
};
