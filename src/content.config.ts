import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const datos = (carpeta: string, ext = 'yaml') => glob({ pattern: `[!._]*.${ext}`, base: `./src/content/${carpeta}` });

const marcas = defineCollection({
  loader: datos('marcas'),
  schema: ({ image }) => z.object({
    publicado: z.boolean(),
    orden: z.number(),
    nombre: z.string(),
    grupo: z.enum(['capilar', 'estetica', 'tecnologia']),
    relacion: z.string(),
    especialidad: z.string(),
    resumen: z.string(),
    negocios: z.array(z.string()),
    incorporar: z.array(z.string()),
    formacion: z.string(),
    // Sin foto, la web muestra los nombres de las líneas
    lineas: z.array(z.string()).default([]),
    foto: image().optional(),
    fotoAlt: z.string().default(''),
    encuadre: z.string().default('50% 50%'),
    // Opcional: proporción de la foto grande de la ficha, si la panorámica corta el producto
    proporcion: z.string().optional(),
    web: z.url().optional(),
  }),
});

const equipos = defineCollection({
  loader: datos('equipos'),
  schema: ({ image }) => z.object({
    publicado: z.boolean(),
    orden: z.number(),
    nombre: z.string(),
    marca: reference('marcas').optional(),
    tecnologia: z.string(),
    uso: z.string(),
    dirigido: z.string(),
    detalles: z.array(z.string()).default([]),
    foto: image(),
    fotoAlt: z.string(),
    // true solo cuando se haya comprobado que el equipo está en el showroom
    enShowroom: z.boolean().default(false),
  }),
});

const esquemaFormacion = z.object({
  publicado: z.boolean().default(true),
  // Quién organiza la formación: la Academia Solentine o Davines Education
  organiza: z.enum(['solentine', 'davines']).default('solentine'),
  nombre: z.string(),
  especialidad: z.enum(['peluqueria', 'estetica', 'aparatologia', 'gestion', 'spas']),
  resumen: z.string(),
  dirigida: z.string().optional(),
  practica: z.string().optional(),
  programa: z.array(z.string()).default([]),
  docente: reference('equipo').optional(),
  modalidad: z.enum(['presencial', 'online', 'hibrida']),
  lugar: z.string().optional(),
  isla: z.enum(['Mallorca', 'Menorca', 'Ibiza', 'Formentera']).optional(),
  duracion: z.string().optional(),
  precio: z.string().optional(),
  marcas: z.array(reference('marcas')).default([]),
  equipos: z.array(reference('equipos')).default([]),
  convocatorias: z.array(z.object({
    id: z.string(),
    fecha: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    horario: z.string().optional(),
    plazas: z.number().optional(),
    estado: z.enum(['abierta', 'completa']).default('abierta'),
    // Solo fuera de Baleares: la ciudad donde se hace (Barcelona, Madrid...)
    ciudad: z.string().optional(),
    // Opcional: nombre de esta fecha si no es el del curso (por ejemplo, «Business 1-1»)
    nombre: z.string().optional(),
  })).default([]),
});
const formaciones = defineCollection({ loader: datos('formaciones'), schema: esquemaFormacion });
// Cursos ficticios para pruebas. Solo se leen si PUBLIC_PRUEBAS=si.
const formacionesPrueba = defineCollection({ loader: glob({ pattern: '[!._]*.yaml', base: './pruebas/datos' }), schema: esquemaFormacion });

const equipo = defineCollection({
  loader: datos('equipo'),
  schema: ({ image }) => z.object({ orden: z.number(), nombre: z.string(), cargo: z.string(), paraQue: z.string(), correo: z.email(), foto: image(), encuadre: z.string().default('50% 20%') }),
});

const articulos = defineCollection({
  loader: datos('articulos', 'md'),
  schema: ({ image }) => z.object({
    titulo: z.string(), descripcion: z.string(), fecha: z.coerce.date(), autor: z.string(),
    tema: z.enum(['peluqueria', 'estetica', 'formacion', 'sostenibilidad', 'equipos', 'gestion']),
    imagen: image(), imagenAlt: z.string(),
    relacionado: z.object({ texto: z.string(), enlace: z.string(), url: z.string() }).optional(),
  }),
});

const faq = defineCollection({
  loader: datos('faq'),
  schema: z.object({ orden: z.number(), tema: z.string(), preguntas: z.array(z.object({ p: z.string(), r: z.string(), enlace: z.object({ texto: z.string(), url: z.string() }).optional() })) }),
});

const posi = defineCollection({ loader: datos('posi', 'md'), schema: z.object({ orden: z.number(), titulo: z.string() }) });

const iniciativas = defineCollection({
  loader: datos('iniciativas'),
  schema: ({ image }) => z.object({
    publicado: z.boolean(), titulo: z.string(), estado: z.enum(['objetivo', 'en-marcha', 'terminada']), descripcion: z.string(),
    ubicacion: z.string().optional(), fecha: z.string().optional(), entidades: z.array(z.string()).default([]),
    resultados: z.array(z.object({ texto: z.string(), fuente: z.string() })).default([]), foto: image().optional(), fotoAlt: z.string().optional(),
  }),
});

const sectores = defineCollection({
  loader: datos('sectores'),
  schema: ({ image }) => z.object({
    orden: z.number(), nombre: z.string(), resumen: z.string(), titular: z.string(), entrada: z.string(), descripcion: z.string(),
    foto: image(), fotoAlt: z.string(), encuadre: z.string().default('50% 50%'),
    preguntaTitulo: z.string(), pregunta: z.array(z.string()),
    ayudas: z.array(z.object({ titulo: z.string(), texto: z.string(), enlace: z.object({ texto: z.string(), url: z.string() }) })),
    marcas: z.array(reference('marcas')), especialidades: z.array(z.string()),
    experiencia: z.object({ titulo: z.string(), texto: z.string(), foto: image(), fotoAlt: z.string() }).optional(),
    boton: z.object({ texto: z.string(), url: z.string() }),
  }),
});

const asesoramiento = defineCollection({
  loader: datos('asesoramiento'),
  schema: z.object({
    ejemplos: z.array(z.object({ negocio: z.string(), consulta: z.string() })),
    revisiones: z.array(z.object({ titulo: z.string(), texto: z.string() })),
    caso: z.object({ titulo: z.string(), entrada: z.string(), pasos: z.array(z.object({ titulo: z.string(), texto: z.string() })), cierre: z.string() }),
    decisiones: z.array(z.string()),
  }),
});

const ediciones = defineCollection({
  loader: datos('ediciones'),
  schema: z.object({
    numero: z.number(), asunto: z.string(), preencabezado: z.string(),
    estado: z.enum(['borrador', 'enviada']), autorizadaParaWeb: z.boolean(), fechaEnvio: z.string().optional(),
    saludo: z.string().optional(),
    idea: z.object({ titulo: z.string(), parrafos: z.array(z.string()), enlace: z.string(), url: z.string() }).optional(),
    academia: z.object({ titulo: z.string(), maximo: z.number(), sinFechas: z.string() }).optional(),
    showroom: z.object({ titulo: z.string(), texto: z.string(), enlace: z.string() }).optional(),
    posi: z.object({ titulo: z.string(), texto: z.string(), enlace: z.string() }).optional(),
  }),
});

export const collections = { marcas, equipos, formaciones, formacionesPrueba, equipo, articulos, faq, posi, iniciativas, sectores, asesoramiento, ediciones };
