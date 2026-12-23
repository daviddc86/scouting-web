# ScoutFlow Web (Angular)

Cliente Angular para la API de [ScoutFlow](https://github.com/daviddc86/Scouting), una plataforma de scouting de jugadores de fútbol base y amateur.

**Estado: prototipo en desarrollo (v0.1).** Hoy muestra el listado de jugadores con búsqueda y filtro por estado. El resto está en el roadmap.

## Qué hay hoy

- Listado de jugadores consumido desde la API de ScoutFlow (`GET /api/v1/players`).
- Búsqueda por texto (alias, nombre, club, categoría y etiquetas) y filtro por estado del perfil, con contador por estado.
- Estado de la aplicación en **NgRx** (actions, reducer con `createFeature`, effects y selectores derivados).
- **Interceptor HTTP con RxJS:** reintenta las peticiones GET con backoff exponencial ante fallos de red o errores 5xx, y convierte los errores en mensajes legibles.
- Componente standalone con `OnPush`, signals (`store.selectSignal`) y control de flujo `@if` / `@for`.
- Carga diferida de la ruta de jugadores.
- 11 tests unitarios (reducer, selectores e interceptor).

## Stack

Angular 22 · NgRx 22 (store, effects, devtools) · RxJS 7 · TypeScript · Vitest (runner de `ng test`)

## Estructura

```
src/app/
├── core/
│   ├── api/        # token API_URL, tipo ApiResponse y PlayersApiService
│   ├── http/       # interceptor de errores con reintentos
│   └── models/     # modelo Player (subconjunto de PlayerProfile)
├── features/
│   └── players/    # PlayersListComponent
└── store/
    └── players/    # actions, feature (reducer + selectores) y effects
```

## Puesta en marcha

Requisitos: Node.js 20+ y la API de ScoutFlow en marcha (`npm run dev` en el repositorio de la API, puerto 3001).

```bash
npm install
npm start
```

La app corre en `http://localhost:4200`. El servidor de desarrollo redirige `/api` a `http://localhost:3001` mediante `proxy.conf.json`, de modo que no hace falta configurar CORS.

Otros comandos:

```bash
npm test          # tests unitarios
npm run build     # build de producción
```

## Decisiones de diseño

- **NgRx en una pantalla pequeña:** el objetivo del proyecto es practicar el patrón completo (acciones, effects, selectores memoizados) sobre un dominio real, no resolver un problema que no pueda resolver un servicio con signals.
- **Reintentos solo en GET:** reintentar un POST puede duplicar datos, así que el interceptor limita el backoff a peticiones de lectura.
- **Modelo parcial:** `Player` recoge solo los campos que usa esta interfaz, no todo `PlayerProfile` de la API.

## Roadmap

1. Ficha de jugador con observaciones y partidos
2. Alta y edición con formularios reactivos y validación
3. Autenticación (hoy la API usa un login de demostración)
4. Tests E2E con Cypress
5. Accesibilidad y revisión de rendimiento
6. Despliegue con demo pública

## Limitaciones conocidas

- Depende de la API de ScoutFlow, que por ahora usa datos en memoria.
- Solo lectura: no hay creación ni edición de jugadores.
- Sin autenticación ni tests E2E.
