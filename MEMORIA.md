# Memoria del proyecto

## Que es

LaBS es una aplicacion React + Vite para explorar ejercicios de wger y guardar una rutina personal.

## Flujo y datos

- `src/router.jsx` define inicio, catalogo, rutina y detalle.
- `src/services/apiService.js` consulta `https://wger.de/api/v2/exerciseinfo/`.
- wger entrega nombre y descripcion dentro de `translations`; el servicio prioriza castellano y usa ingles si no hay traduccion española.
- Las fotos y los videos vienen en `images` y `videos`: se muestra la foto principal en el catalogo y los videos en el detalle.
- La rutina se guarda en `localStorage` con la clave `api-fitness-routine`.

## Archivos clave

- `src/pages/Explorar.jsx`: catalogo y busqueda.
- `src/pages/RutinaDetailPage.jsx`: carga del detalle por ID.
- `src/pages/Rutinas.jsx`: lista de ejercicios guardados.
- `src/components/`: componentes visuales.

## Comandos

- `npm run dev`: desarrollo local.
- `npm run lint`: lint.
- `npm run build`: compilacion de produccion.
