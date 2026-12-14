# LaBS

Aplicacion React para explorar ejercicios y guardar una rutina personal.

## Funcionalidades

- Explora y busca ejercicios por nombre, categoria o descripcion.
- Consulta el detalle de cada ejercicio en la API de [wger](https://wger.de/api/v2/exerciseinfo/).
- Muestra la foto principal en las tarjetas y los vídeos disponibles en el detalle.
- Guarda y quita ejercicios de la rutina, persistida en el navegador.

La API devuelve el contenido traducido dentro de `translations`; se prioriza el castellano y se usa el ingles como alternativa cuando wger no tiene traduccion española.

## Desarrollo

```bash
npm install
npm run dev
```

Comprobaciones disponibles:

```bash
npm run lint
npm run build
```

## Rutas

- `/`: inicio
- `/explorar`: catalogo de ejercicios
- `/rutinas`: ejercicios guardados
- `/rutinas/:id`: detalle del ejercicio

## Estructura principal

- `src/services/apiService.js`: comunicacion con wger y normalizacion de ejercicios.
- `src/hooks/useExplorar.js`: carga y busqueda del catalogo.
- `src/pages/`: vistas de la aplicacion.
- `src/components/`: componentes reutilizables.

Para mas contexto del proyecto, consulta [MEMORIA.md](./MEMORIA.md).
