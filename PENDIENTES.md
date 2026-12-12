# Pendientes antes de publicar

Lo que tiene que entregar la clínica o decidir quien publique la web.

1. **Política de tratamiento de datos** (Ley 1581 de 2012). Reemplazar el párrafo marcado `PENDIENTE` en `politica-de-datos.html` por el texto de la clínica.
2. **Fotos propias.** Las dos fotos de `index.html` cargan desde Google Maps. Guardarlas en la carpeta del sitio (WebP, 1200 px y 600 px), cambiar los `src`, describirlas en `alt` y quitar `https://lh3.googleusercontent.com` de `img-src` en `_headers`.
3. **Dominio.** Con el dominio definido:
   - activar el bloque comentado `PENDIENTE` del `<head>` de `index.html` (canonical, og:url, og:image);
   - crear `sitemap.xml` con la URL de la página;
   - agregar la línea `Sitemap:` en `robots.txt`.
4. **Imagen para compartir** en WhatsApp y redes: `og.jpg` de 1200x630 px.
5. **Servicios.** Confirmar la lista de servicios de `index.html` con la clínica.
6. **Guía "¿Es una urgencia?".** Que los veterinarios revisen y ajusten la lista de señales en `index.html` (sección `#urgencia`).
7. **Opiniones.** Pedir permiso a las clientas cuyas opiniones se resumen, o reemplazarlas por citas autorizadas.
8. **Medición.** Elegir una analítica que respete la privacidad y contar los clics en Llamar, WhatsApp y Cómo llegar. Al agregarla, sumar su dominio a `script-src` y `connect-src` en `_headers`.
9. **Monitor de disponibilidad.** Un servicio gratuito que revise cada pocos minutos que la página responde.

## Pruebas

```bash
node tests/smoke.cjs
```

Revisa los enlaces de llamada, los errores del formulario y el mensaje de WhatsApp en escritorio y celular.
