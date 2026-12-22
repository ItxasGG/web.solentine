# Cómo editar los contenidos

Los contenidos están en `src/content`. Son archivos de texto: se cambia lo que va entre comillas y se guarda. La portada, los menús de los formularios y la newsletter leen los mismos archivos, así que cada dato se escribe una sola vez.

| Contenido | Carpeta |
|---|---|
| Cursos y fechas | `formaciones` |
| Artículos | `articulos` |
| Marcas | `marcas` |
| Equipos de aparatología | `equipos` |
| Páginas de peluquería, estética y hoteles | `sectores` |
| Asesoramiento empresarial | `asesoramiento` |
| Historia de Posi | `posi` |
| Iniciativas ambientales | `iniciativas` |
| Números de la newsletter | `ediciones` |
| Personas del equipo | `equipo` |
| Preguntas frecuentes | `faq` |

Los textos de portada, showroom, historia y páginas legales están en `src/pages`. Teléfonos, correos, redes, menú y destino de las consultas, en `src/config/sitio.ts`. Colores y tipografías, al principio de `src/styles/global.css`. Ahí está también `--foto-ambiente`, que pone en blanco y negro las fotos de ambiente: con `none` vuelven a verse en color. Los titulares se escriben con normalidad; la web los muestra en mayúsculas.

## Añadir un curso o una fecha

Copia un archivo de `formaciones`, cambia el nombre (sin espacios ni acentos) y edítalo. Para añadir una fecha a un curso que ya existe, suma una línea a `convocatorias`:

```yaml
precio: "120 € + IVA"          # opcional
duracion: "3 horas"            # opcional
programa:                      # opcional
  - "Diagnóstico"
  - "Práctica en modelo"
convocatorias:
  - id: "metodo-mossura-2027-03-08"   # único; no lo cambies después
    fecha: "2027-03-08"               # año-mes-día
    horario: "10:00 a 13:00"          # opcional, hora de Baleares
    plazas: 8                         # opcional
    estado: "completa"                # abierta o completa
```

Lo que no se escribe no aparece.

### Formaciones de Davines Education

Llevan `organiza: "davines"`. Las fechas de Mallorca se escriben como las demás y se hacen en la Academia Solentine. Las de otras ciudades llevan además `ciudad`:

```yaml
  - id: "rubios-madrid-2027-06-28"
    fecha: "2027-06-28"
    ciudad: "Madrid"
    nombre: "Rubios"        # opcional, solo si esta fecha tiene otro nombre
```

La agenda empieza mostrando Baleares. Las demás ciudades aparecen al elegirlas en «Dónde». Fuera de la agenda (portada, sectores, newsletter) solo salen las fechas de Baleares. Con `completa`, el botón pasa a «Avisadme si queda una plaza». Las fechas pasadas dejan de admitir solicitudes solas y quedan en el histórico cuando se vuelve a generar la web. Conviene generarla al menos una vez por semana.

## Publicar u ocultar una marca, un equipo o una iniciativa

Cambia `publicado` a `true` o `false`. Con `false`, la ficha se conserva, pero no aparece en la web. Si una marca no tiene `foto`, la web muestra los nombres de `lineas`. Un equipo aparece como disponible en el showroom solo con `enShowroom: true`.

Para una iniciativa ambiental, copia `iniciativas/ejemplo.yaml`. El `estado` puede ser `objetivo`, `en-marcha` o `terminada`. Cada resultado necesita su fuente.

## Escribir un artículo

Copia un archivo de `articulos`. `slug` es el final de la dirección: en los artículos publicados no se cambia. El `tema` puede ser `peluqueria`, `estetica`, `formacion`, `sostenibilidad`, `equipos` o `gestion`.

## Cambiar una foto

Guarda la foto en `src/assets/fotos` (o `equipo`, `equipos`, `blog`), escribe su nombre en el archivo del contenido y describe la imagen en `fotoAlt`. La web crea sola los tamaños y formatos. Basta con 2.000 píxeles de ancho.

## Preparar un número de la newsletter

Copia `ediciones/01.yaml`. Para ocultar un módulo, borra su bloque (`showroom`, `posi`, etc.). Las fechas de la Academia se rellenan solas. La vista previa está en `npm run dev`, dirección `/interno/newsletter/01.html`.

Un número aparece en la web solo con `estado: "enviada"` y `autorizadaParaWeb: true`.

## Editar desde un panel

Esta versión no incluye panel. Para tener uno se puede añadir Keystatic o Decap CMS, que trabajan sobre estos mismos archivos. Hace falta una cuenta de GitHub para cada persona que edite, elegir el alojamiento y configurar el acceso. El diseño no cambia.
