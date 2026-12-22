# Conectar formularios y newsletter

La web no necesita claves. Copia `.env.example` como `.env` y escribe las direcciones de los servicios. Las claves del proveedor van siempre en el servicio, nunca en la web. `pruebas/servidor.mjs` es un ejemplo completo que funciona en local.

## Consultas: `PUBLIC_URL_CONSULTAS`

La web envía `POST {url}/consultas` en JSON:

```json
{ "motivo": "demostracion", "asunto": "Solicitud de demostración: Mesolux", "destino": "oficina@solentine.es",
  "campos": { "equipo": "mesolux", "nombre": "…", "contacto": "…" }, "resumen": ["Nombre: …"], "pagina": "/showroom", "trampa": "" }
```

Solo muestra la confirmación si recibe `{"ok": true}`. El servicio debe:

- elegir el destinatario en su propia configuración, sin fiarse de `destino`;
- descartar los envíos con `trampa` rellena, limitar la frecuencia y validar los campos;
- guardar el interés de `aviso` ligado a su `convocatoria`;
- no dar de alta a nadie en la newsletter.

## Newsletter: `PUBLIC_URL_NEWSLETTER`

| Ruta | Recibe | Hace |
|---|---|---|
| `POST /altas` | `correo`, `temas`, `consentimiento`, `textoConsentimiento`, `origen` | Guarda la solicitud como pendiente y envía el correo de confirmación. Si ya estaba confirmada, envía el enlace de preferencias |
| `POST /confirmar` | `token` | Confirma el alta y devuelve un `token` de gestión |
| `GET /preferencias?token=` | | Devuelve `correo` oculto en parte, `temas` y `estado` |
| `POST /preferencias` | `token`, `temas` | Cambia los temas |
| `POST /baja` | `token` | Da de baja |

Todas responden con `"ok": true` si han funcionado. `/altas` contesta siempre lo mismo para no revelar quién está en la lista. Los enlaces del correo llevan a `/newsletter/confirmar`, `/newsletter/preferencias` y `/newsletter/baja` con `?token=`. Hay que pulsar un botón: abrir el enlace no confirma ni da de baja.

Proveedores como Brevo o Mailchimp pueden hacerse cargo de la lista y los envíos. Hace falta una función intermedia que traduzca estas rutas y guarde su clave.

## Enviar un número

La plantilla está en `src/lib/correo.ts`. Para un envío real hay que indicar `base: 'https://www.solentine.com'`, usar direcciones completas en las imágenes y sustituir `{{url_preferencias}}` y `{{url_baja}}` por los enlaces de cada persona.
