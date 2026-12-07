# Blocks To-Do — Reglas del proyecto

- Stack cerrado: HTML, CSS, JavaScript y React, con Tailwind CSS como framework de estilos. Nada más.
- Prohibido instalar cualquier otra librería (ni de componentes, ni de drag & drop, ni de estado). Todo se construye a mano.
- Los estilos se escriben con clases de utilidad de Tailwind en el JSX; CSS propio solo para lo que Tailwind no cubra bien (animaciones concretas, algún selector global). Los colores y fuentes de la marca se definen como tokens en la configuración del tema de Tailwind, no hardcodeados en cada clase.
- Los datos se guardan en localStorage bajo la clave versionada `"blockstodo:v1"`.
- Un solo estado global en `App`; los componentes hijos reciben datos y callbacks por props.
- Trabajamos por fases: hacer SOLO lo que pida la fase actual, nada más. No adelantarse.
- Al terminar cada fase: explicar brevemente qué se ha hecho y qué archivos se han tocado, y esperar la verificación del usuario antes de continuar.
- Código con nombres claros en inglés y comentarios solo donde aporten.

## Estado actual

- **Blocks To-Do está completo (fases 0 a 8)**: tablero kanban con crear, editar, eliminar, persistencia, drag & drop, responsive, búsqueda y filtros.
- Rama `main`. La última funcionalidad es la fase 8 (commit `b413e18`). **No hay remoto configurado** en Git.
- Servidor de desarrollo previsto en `http://localhost:5173/`. Solo funciona mientras el proceso de Vite siga en marcha en esta misma máquina; si el enlace no responde, hay que volver a ejecutar `npm run dev`.

## Cómo ejecutarlo

```powershell
npm install
npm run dev      # desarrollo: http://localhost:5173/
npm run build    # build de producción en dist/
npm run preview  # previsualizar el build
```

Notas importantes del entorno Windows de este proyecto:

- En la sesión donde se creó, `node`, `npm` y `git` **no estaban en el PATH**. Se usaron copias portables en `C:\Users\ospin\AppData\Local\Temp\opencode\tools\` (Node en `node-extract\node-v26.14.0-win-x64`, Git en `mingit\cmd`). Si un terminal no encuentra `node`/`npm`/`git`, hay que instalar Node LTS y Git o añadir esas rutas al `PATH` de la sesión.
- En PowerShell, usar `npm.cmd` (la política de ejecución bloquea `npm.ps1`).
- La carpeta está en `G:\Mi unidad\proyecto yt` (disco sincronizado tipo Google Drive). Un `npm install` directo ahí falló escribiendo en `node_modules` (errores `EBADF`/`EPERM`); se instaló en un staging local en `C:` y se copió `node_modules` + lockfile. Si una futura instalación falla en `G:`, repetir ese método. El `node_modules` actual ya está copiado y `npm run build` funciona en la carpeta.

## Dependencias (sin cambios sin pedir permiso)

- Runtime: `react`, `react-dom`, `tailwindcss`, `@tailwindcss/vite`.
- Desarrollo: `vite`, `@vitejs/plugin-react`.
- Sin TypeScript: se retiraron `@types/*` y `oxlint` que trae la plantilla nueva de Vite. No hay script de tests.

## Arquitectura y archivos

- `index.html` — título «Blocks To-Do», `lang="es"`.
- `src/main.jsx` — entrada React; importa `index.css` y `App`.
- `src/App.jsx` — único dueño del estado global `board` y del estado de UI (formulario abierto, tarea seleccionada, confirmación de borrado, pestaña móvil activa, búsqueda y categoría). Carga inicial y persistencia, handlers de crear/editar/eliminar/mover, y filtrado antes de repartir por columnas.
- `src/data.js` — `exampleBoard`, el tablero de ejemplo inicial.
- `src/index.css` — Tailwind v4 (`@import "tailwindcss"`) y tema con `@theme`: tokens de marca, prioridades, fuentes y animación `slide-up`. No hay `tailwind.config.js` (en v4 el tema vive en CSS).
- `src/components/Header.jsx` — título, botón «Nueva tarea» (≥640px), búsqueda en vivo y chips de categoría.
- `src/components/Board.jsx` — pestañas móviles con contadores y la rejilla de columnas.
- `src/components/Column.jsx` — cabecera con contador, estado vacío, destino de drag & drop con resaltado.
- `src/components/TaskCard.jsx` — tarjeta arrastrable (desktop), clic para abrir detalle, flechas de movimiento en móvil.
- `src/components/TaskForm.jsx` — formulario único reutilizado: modal/bottom sheet para crear y panel lateral/bottom sheet para editar.
- `src/components/ConfirmDialog.jsx` — confirmación de eliminación.

Jerarquía: `App` → `Header`/`Board` → `Column` → `TaskCard`; `TaskForm` y `ConfirmDialog` son overlays. Las tareas se localizan **siempre por `id`**, nunca por índice.

## Modelo de datos (`src/data.js`)

```js
{
  version: 1,
  tasks: [
    {
      id: 'generado con crypto.randomUUID()',
      title: '...',
      description: '...',
      status: 'todo' | 'in_progress' | 'done',
      category: 'id de categoría',
      priority: 'low' | 'medium' | 'high',
      createdAt: 'ISO 8601',
      updatedAt: 'ISO 8601'
    }
  ],
  categories: [
    { id: 'trabajo', name: 'Trabajo', color: '#6366f1' },
    { id: 'personal', name: 'Personal', color: '#10b981' },
    { id: 'estudio', name: 'Estudio', color: '#f59e0b' }
  ]
}
```

- El tablero de ejemplo tiene 8 tareas (3 pendientes, 2 en progreso, 3 hechas). Sus `id` se generan con `crypto.randomUUID()` al importar el módulo y sus fechas son fijas de ejemplo.
- `description` se guarda y se edita en el formulario, pero **no se muestra en la tarjeta**.

## Persistencia: comportamientos que hay que saber

- Clave de localStorage: **`blockstodo:v1`**. Un `useEffect` guarda `JSON.stringify(board)` en cada cambio (también al arrancar).
- Al arrancar, `loadInitialBoard()` intenta leer y parsear la clave. Si falta, está corrupta (try/catch) o no es un tablero válido, se carga `exampleBoard`. Es válido solo si tiene `tasks` y `categories` como arrays **no vacíos** (`isValidBoard()`).
- **Consecuencia deliberada (corrección posterior a la fase 6):** si borras todas las tareas, el tablero vacío se guarda, pero **al recargar vuelven las tareas de ejemplo** y se re-guardan. Es el comportamiento pedido por el usuario, no un bug.
- Solo se persiste el `board`. **No se persisten** los filtros, la búsqueda, la pestaña móvil activa ni qué tarea está abierta: al recargar se restablecen.

## Funcionalidad por fases

- **Fase 0 (`c573bd8`):** Vite + React JS (sin TS) + Tailwind v4 como plugin de Vite; boilerplate limpio; título «Blocks To-Do»; git y `.gitignore`.
- **Fase 1 (`146734f`):** tablero estático `Board → Column → TaskCard` (ya sustituido por datos reales en la fase 2).
- **Fase 2 (`85dd7d3`):** modelo en `data.js`, `useState` en `App`, columnas filtrando por `status`, `key={task.id}`, contadores por columna.
- **Fase 3 (`317111f`):** botón «Nueva tarea» y `TaskForm` en modal controlado con `useState`; título obligatorio con error junto al campo; la tarea nueva se crea con `crypto.randomUUID()`, `status: 'todo'` y fechas actuales, y aparece en «Pendiente».
- **Fase 4 (`341ccdf`):** persistencia en localStorage descrita arriba.
- **Fase 5 (`a0cd5f7`):** clic en tarjeta abre panel de detalle reutilizando `TaskForm` (incluye campo Estado solo al editar); al guardar se actualiza `updatedAt` y se conservan `id`/`createdAt`. Eliminar pasa por `ConfirmDialog`: «¿Eliminar esta tarea? Esta acción no se puede deshacer.»
- **Fase 6 (`4d14bc5`):** drag & drop nativo HTML5: `draggable` + `onDragStart` guarda el id en `dataTransfer` (`text/plain`); `Column` usa `onDragOver`/`onDrop` para cambiar el `status` (actualizando `updatedAt`) y resalta la columna destino mientras se arrastra encima.
- **Corrección (`879666a`):** sin tareas guardadas, al recargar se restauran las de ejemplo.
- **Fase 7 (`6afe85c`):** responsive (ver abajo).
- **Fase 8 (`b413e18`):** `Header` con búsqueda y filtro por categoría, estado vacío por columna y pulido visual/foco.

## Responsive e interacción

Breakpoints de Tailwind: `sm:` = 640px, `lg:` = 1024px.

- **Móvil (<640px):** una sola columna visible y **pestañas arriba** con contador por estado. El cambio de estado **no** usa drag & drop: cada tarjeta tiene botones **← →** de 44×44px (desactivados en los extremos) y `draggable` queda desactivado vía `matchMedia('(max-width: 639px)')`. Botón flotante **«+»** abajo a la derecha; el botón «Nueva tarea» de cabecera se oculta. Formularios como **bottom sheet** desde abajo (`animate-slide-up`).
- **Tablet (≥640px):** se ven las tres columnas; sin pestañas, sin flechas y sin FAB.
- **Escritorio (≥1024px):** tres columnas con más separación; editar abre panel lateral derecho y crear abre modal centrado; drag & drop activo. En tablet, editar también es bottom sheet.
- **Objetivos táctiles:** mínimo 44×44px en botones, pestañas, chips y controles. **Inputs a 16px** (`text-base`) para evitar el zoom forzado en iOS.
- **Filtros (fase 8):** la búsqueda es solo por **título**, en vivo y sin botón; es insensible a mayúsculas y acentos (`normalize('NFD')` sin marcas diacríticas). El filtro de categoría es por chips («Todas» o un `id` de categoría). Ambos se combinan con AND y afectan a todas las columnas y a todos los contadores (columnas y pestañas móviles). Si una tarea nueva no cumple el filtro activo, no se verá hasta limpiar los filtros.
- **Foco visible:** anillo `focus-visible` de marca en todos los controles; los inputs/select/textarea usan anillo en `:focus`.

## Marca provisional (tokens en `src/index.css`)

El `CLAUDE.md` citado en la fase 0 nunca existió en la carpeta (solo hay este `opencode.md`, sin valores de marca). A petición del usuario, la paleta se eligió «al azar» básica y quedó como provisional:

- `--color-brand-primary: #dc2626`, `--color-brand-primary-dark: #991b1b`, `--color-brand-accent: #2563eb`
- `--color-brand-background: #ffffff`, `--color-brand-surface: #f9fafb`, `--color-brand-ink: #111827`, `--color-brand-muted: #6b7280`
- Prioridades: `--color-priority-low: #16a34a`, `--color-priority-medium: #d97706`, `--color-priority-high: #dc2626`
- Fuentes: `--font-sans` y `--font-display` apuntan a `Inter` con fallback de sistema. Ojo: Inter **no se carga** como webfont; si no está instalada, se usa la fuente del sistema. Si aparece un `CLAUDE.md` con la marca real, basta cambiar estos tokens en `@theme`.
- Excepción consciente a la regla de tokens: el color de cada **categoría** viene de los datos (`data.js`) y se aplica en línea en `TaskCard`/chips; es el único estilo fuera de clases utilitarias junto a la animación `slide-up`.

## Git

- Rama `main`, sin remoto. Commits: `c573bd8` fase 0 · `146734f` fase 1 · `85dd7d3` fase 2 · `317111f` fase 3 · `341ccdf` fase 4 · `a0cd5f7` fase 5 · `4d14bc5` fase 6 · `879666a` fix tablero vacío · `6afe85c` fase 7 · `b413e18` fase 8.
- Identidad local del repo (no hay global): `ospin <ospin@localhost>`, provisional. Para firmar con la identidad real: `git config user.name "…"` y `git config user.email "…"` en esta carpeta.
- `.gitignore` cubre `node_modules`, `dist`, logs, `.env*` y editores. `package-lock.json` sí va versionado; `node_modules` no.

## Verificación hecha (sin suite de tests en el repo)

- Cada fase se verificó con `npm run build` y con el servidor de desarrollo (`http://127.0.0.1:5173/` devolvía 200).
- Además: validación del modelo de datos por script (fase 2), render y drag en navegador headless (fases 5–6), recarga con storage vacío (corrección), viewports 375/768/1280 con pestañas, flechas, bottom sheet y tamaños táctiles (fase 7), y búsqueda/filtros/contadores/estado vacío en dos viewports (fase 8).
- No hay tests automatizados ni script `test` en `package.json`; cualquier regresión futura debe comprobarse con build + navegador.
