# Lecturas para Todos — Evaluación Final Transversal (Semana 9)

Aplicación React de **solo lectura** para la gestión y visualización del catálogo
y los préstamos de la biblioteca **"Lecturas para Todos"** (asignatura Desarrollo
Frontend II — PFY2202). Integra **React Router 7**, **Redux Toolkit**, **Tailwind CSS v4**,
mocks de backend con **MSW** (REST y GraphQL) y una suite completa de pruebas
unitarias (**Jest + React Testing Library**) y end-to-end (**Cypress**).

**Demo en vivo:** https://pipolio1.github.io/EFT_S9_Felipe_Gennari_LecturasParaTodos/

## Características

- **Catálogo de libros por género (`/`)**:
  - Filtro por género literario con conteo de títulos por género.
  - Visualización de un **máximo de 10 libros por género**, indicando cuántos
    títulos se muestran respecto al total (p. ej. "Mostrando 10 de 14 libros").
  - Por cada libro: título, autor, ISBN, año de publicación, número de copias
    **prestadas** y **disponibles** (con aviso de "Sin copias disponibles" cuando
    se agotan), e información de los **usuarios que tienen copias en préstamo**
    actualmente y desde qué fecha.
  - Estado vacío para géneros sin títulos registrados (Poesía).
- **Usuarios y préstamos (`/usuarios`)**:
  - Listado de usuarios con el detalle de los libros que han solicitado en
    préstamo (título, autor, ISBN), **fecha de préstamo** y **fecha de
    devolución** (o insignia "En préstamo" si el préstamo sigue vigente).
- **Navegación y estado**:
  - React Router con rutas `/`, `/usuarios` y página `404` para rutas desconocidas.
  - Estado global gestionado con **Redux Toolkit** (`createSlice`,
    `createAsyncThunk` y `createSelector`), con cancelación de peticiones en vuelo
    (`AbortController`) y guardas `condition` para evitar consultas redundantes.
- **Backend 100% mock (MSW)**:
  - **REST**: `GET /api/libros` (catálogo con copias calculadas) y
    `GET /api/usuarios` (usuarios con sus préstamos vigentes y devueltos).
  - **GraphQL**: `POST /graphql` (`GetLibrosPorGenero`), que resuelve en una sola
    consulta los libros de un género (limitados a 10) junto con los usuarios que
    mantienen préstamos activos de cada título, evitando el problema N+1.
  - Manejo de errores HTTP y GraphQL (`extensions.code: NOT_FOUND` → 404 sin
    reintento; errores 500/red con botón de reintento).
- **Diseño responsivo con Tailwind CSS v4**: interfaz adaptable a pantallas
  móviles y de escritorio, compatible con modo oscuro/claro según la paleta de la
  biblioteca (verde bosque, ámbar y fondo papel).

## Requisitos

- Node.js 18+

## Ejecutar en desarrollo

```bash
npm install
npm run dev
```

Abrir http://localhost:5173/EFT_S9_Felipe_Gennari_LecturasParaTodos/

## Build de producción

```bash
npm run build
```

Genera `dist/` y copia `index.html` a `404.html` para soportar rutas profundas
en GitHub Pages. Los mocks de MSW también funcionan en producción.

## Desplegar en GitHub Pages

```bash
npm run deploy
```

## Linting

```bash
npm run lint
```

Usa **oxlint** con reglas de React (`react/rules-of-hooks`,
`react/only-export-components`).

## Pruebas unitarias con Jest + React Testing Library

```bash
npm test
npm run test:coverage
```

- **14 suites y 64 pruebas** cubriendo servicios REST/GraphQL, handlers de MSW,
  slices y thunks de Redux, componentes, páginas, rutas y arranque.
- Cobertura actual: **100% de sentencias, funciones y líneas** (96% de ramas).
- Umbral mínimo configurado en `jest.config.cjs`: **90%** global (supera el 70%
  exigido por la evaluación).

## Pruebas E2E con Cypress

```bash
npm run test:e2e      # levanta el dev server en modo e2e y corre Cypress headless
npm run test:e2e:open # abre la interfaz interactiva de Cypress
```

El script `scripts/cypress-e2e.mjs` levanta Vite (`vite --mode e2e`) y ejecuta
Cypress automáticamente. En modo `e2e` se desactiva el fallo 500 aleatorio del
mock de GraphQL para garantizar determinismo.

- `cypress/e2e/catalogo.cy.js`: catálogo por defecto, límite de 10 libros,
  copias prestadas/disponibles, usuarios con préstamos activos y estado vacío.
- `cypress/e2e/usuarios.cy.js`: navegación a usuarios y verificación de préstamos
  vigentes, ISBN y fechas de préstamo/devolución.
- `cypress/e2e/errores.cy.js`: página 404 para rutas desconocidas, entrada
  directa por URL a `/usuarios` y navegación de regreso al catálogo.

Para correr Cypress contra otra URL (por ejemplo, el sitio publicado en GitHub Pages):

```bash
CYPRESS_BASE_URL=https://<usuario>.github.io/EFT_S9_Felipe_Gennari_LecturasParaTodos/ npm run test:e2e
```

## Estructura

```
src/
├── app/          # store.js y hooks tipados de Redux
├── components/   # Navbar, GenreFilter, BookCard, CopyBadge, BorrowersList,
│                 # UserLoanCard, LoadingSpinner, ErrorMessage, StartupError,
│                 # AppErrorBoundary
├── constants/    # generos.js (géneros y límite de 10 por género)
├── features/     # slices y thunks de Redux: catalogo, genero, usuarios
├── mocks/        # MSW: data.js, handlers.js (REST + GraphQL), browser.js
├── pages/        # CatalogoPage, UsuariosPage, NotFoundPage
└── services/     # httpClient.js, api.js (REST), graphql.js, navigation.js

cypress/
└── e2e/          # Pruebas E2E: catalogo.cy.js, usuarios.cy.js, errores.cy.js
```
