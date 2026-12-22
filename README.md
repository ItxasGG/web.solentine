# Web de Solentine

Web de contenidos hecha con Astro y TypeScript. Funciona en local y no está publicada.

## Ponerla en marcha

Hace falta Node 22.12 o posterior. Abre una terminal en esta carpeta:

| Quiero | Escribo | Se abre en |
|---|---|---|
| Instalar (solo la primera vez) | `npm install` | |
| Editar y ver los cambios al momento | `npm run dev` | http://localhost:4321 |
| Probar formularios y newsletter sin enviar nada | `npm run demo` | http://localhost:4330 |
| Preparar la web final en `dist/` | `npm run build` | |
| Comprobar la web mientras se hacen cambios | `npm test` | |
| Comprobar todo, también formularios y newsletter (antes de publicar) | `npm run test:completo` | |
| Repetir las capturas de `entrega/` | `npm run capturas` (después de `npm test`) | |

`npm run demo` añade un curso ficticio marcado como [PRUEBA] y guarda los correos simulados en `pruebas/salida/correos`. Nada de eso llega a la web final.

Si la carpeta está en un disco externo exFAT y `npm install` falla, crea un archivo `.npmrc` con la línea `bin-links=false`. No lo subas a GitHub: impide publicar en Cloudflare.

## Publicar en Cloudflare

`wrangler.jsonc` ya indica cómo generar la web y qué carpeta publicar. En Cloudflare se deja el comando de publicación `npx wrangler deploy`. Cada subida a `main` publica una versión nueva. Los buscadores no la indexan mientras no exista la variable de compilación `PUBLIC_INDEXABLE=si`.

## Documentos

- [Cómo editar los contenidos](docs/EDITAR.md)
- [Cómo conectar formularios y newsletter](docs/INTEGRACIONES.md)
