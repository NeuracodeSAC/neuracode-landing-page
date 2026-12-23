# Curso, temas gratuitos y Libro de Reclamaciones

## Cambiar título, precio o fechas
Todo está en `src/course.ts`. `headline` elige el titular; el otro se abre con `?titular=sobrio` o `?titular=directo`.

El botón cambia solo: charla hasta el 26 de enero, inscripción después (si está abierta) y próximo grupo desde el cierre o con `soldOut: true`.

## Publicar un tema
1. Crear su página en `src/pages/` con `TopicLayout`, como `TemaEspera.tsx`.
2. Darle `path`, `summary`, `minutes` y `youtubeId` en `src/topics.ts`, y su ruta en `App.tsx` y `scripts/prerender.mjs`.

Un tema sin `path` aparece "En preparación" y sin enlace. Con `youtubeId` vacío se muestra el dibujo.

## Activar el Libro de Reclamaciones
1. Completar `razonSocial`, `ruc`, `domicilio` y `correoReclamos` en `src/legal.json`. El correo debe existir en el dominio.
2. Publicar y registrar una hoja de prueba: deben llegar las dos copias por correo. Requiere PHP en el hosting.
3. Las hojas se guardan fuera de `public_html`, en `libro-reclamaciones/registro.jsonl`. Hay que respaldarlas.
4. Tener un libro físico de respaldo.

## Abrir la inscripción
Poner `condicionesAprobadas: true` tras la revisión legal y `state: 'registration_open'` en `src/course.ts`. La verificación falla si falta un dato legal.

`VITE_SHOW_DRAFTS=1 npm run build` muestra los borradores. No publicar esa versión.

## Volver a la versión anterior
La versión previa al curso quedó en `respaldo/main-2026-12-23` (código) y `respaldo/hostinger-2026-12-23` (compilado). Para volver, revertir en `main` la fusión del curso con un commit nuevo; el despliegue automático publica de nuevo la versión anterior. No usar push forzado.
