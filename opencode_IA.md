# opencode_IA.md — Memoria detallada para el asistente

Este archivo es la memoria de trabajo del asistente sobre el proyecto **Blocks To-Do**: aquí va TODO lo importante que el usuario ha dicho o decidido, el estilo visual implementado (y el que dé en el futuro), el porqué de las decisiones y los avisos prácticos del entorno.

- `opencode.md` = resumen corto para el usuario; `opencode_IA.md` = detalle para el asistente.
- **Tras cada cambio**: actualizar ambos — lo esencial en `opencode.md`, el detalle (decisiones visuales, interacciones, trampas) aquí.
- Si el usuario entrega información nueva (marca, colores, fuentes, preferencias…), anotarla aquí con sus valores exactos antes/junto con implementarla.

## Cómo comunicarse con este usuario

- Habla español, a veces con faltas y abreviaturas. Responder en español claro y sencillo; no corregir su ortografía.
- Quiere respuestas **resumidas, no largas** (lo pidió expresamente). En fases: qué se hizo + archivos tocados + verificación + commit, breve, y esperar su verificación antes de seguir.
- Trabaja **por fases numeradas** con commit al terminar cada una (mensaje exacto el que él dicta). No adelantarse a fases futuras: hacer solo lo pedido.
- **GitHub bajo demanda (regla explícita del usuario)**: los commits locales se hacen por fase, pero **el push a GitHub solo se hace cuando él diga que ya está para enviar al repositorio**. En GitHub van únicamente versiones funcionales/completas verificadas, nunca trabajo a medias ni automático tras cada cambio.

## El proyecto en una vista

- Kanban personal en `G:\Mi unidad\proyecto yt`: tres columnas **Pendiente / En progreso / Hecho**, tareas con título, descripción, categoría, prioridad y fechas.
- Rama `main`; remoto `origin` = `https://github.com/DAOC3/blocks-to-do.git` (repo público `DAOC3/blocks-to-do`, creado con `gh` tras la autorización OAuth del usuario; primer push con todo el historial hasta `41d546d`). Identidad git local provisional: `ospin <ospin@localhost>` (no hay global; cambiar si el usuario quiere firmar con la suya).
- Dev server: `http://localhost:5173/` mientras Vite siga en marcha (`npm run dev` con `npm.cmd` en PowerShell y PATH ajustado, ver Entorno).

## Historia por fases (para no repetir ni contradecir decisiones)

- **0 `c573bd8`** — Vite + React JS sin TS (`@types/*` y `oxlint` de la plantilla retirados a propósito) + Tailwind v4 como plugin. Limpieza de boilerplate (logos, `App.css`, assets). Commit inicial enmendado una vez para fijar la paleta provisional (hash viejo `0f4dc56` → `c573bd8`).
- **1 `146734f`** — tablero estático `Board → Column → TaskCard` con tarjetas hardcodeadas (luego sustituidas).
- **2 `85dd7d3`** — modelo en `src/data.js` (ver abajo), `useState(exampleBoard)` en `App`, columnas filtrando por `status`, `key={task.id}`, contadores por columna. Las tarjetas hardcodeadas desaparecieron.
- **3 `317111f`** — «Nueva tarea» + `TaskForm` en modal, controlado con `useState`, título obligatorio con error junto al campo. La nueva tarea nace con `crypto.randomUUID()`, `status:'todo'` y fechas actuales.
- **4 `341ccdf`** — persistencia en localStorage (abajo).
- **5 `a0cd5f7`** — clic en tarjeta abre panel de detalle reutilizando `TaskForm` (con campo Estado solo al editar); guardar actualiza `updatedAt` conservando `id`/`createdAt`; eliminar protegido por `ConfirmDialog`. Todo por `id`, nunca por índice.
- **6 `4d14bc5`** — drag & drop nativo HTML5, sin librerías.
- **fix `879666a`** — sin tareas guardadas, al recargar vuelven las de ejemplo (ver Persistencia).
- **7 `6afe85c`** — responsive táctil (ver Visual/interacción).
- **8 `b413e18`** — `Header` con búsqueda + filtro de categoría, estado vacío y pulido de foco.
- **GitHub (tras la fase 8)** — repo `DAOC3/blocks-to-do` creado y `main` pusheado a petición expresa del usuario; desde ahí rige la regla de push solo bajo su aviso explícito.
- **Modo oscuro (sin número de fase, commit solo local sin pushear)** — toggle de lámpara en `Header` junto a «Nueva tarea»; clase `dark` en `<html>` con inversión de tokens de marca (ver sección propia abajo).
- **Estilo Conquer Blocks (sin número de fase, commit solo local sin pushear)** — réplica del sistema visual de conquerblocks.com: crema/tinta negra, Funnel Display + Ubuntu, degradado `#ffbf00→#ff4000` y botones con clip-path de píxel (ver Estilo visual).
- **Fecha en tareas (sin número de fase, commit solo local sin pushear)** — campo `date` obligatorio en crear/editar y ordenación ascendente por fecha en todas las columnas (ver Modelo de datos).
- **Correcciones fecha/tema/columnas (sin número de fase, commit solo local sin pushear)** — fuera el emoji 📅 de la tarjeta; popup de fecha Día/Mes/Año sin pasados; tema persistente `blockstodo:theme`; círculo en títulos de columna; color de destino de drag distinto por estado.

## Arquitectura

- `src/App.jsx` — único estado global `board` + UI (form abierto, `selectedTaskId`, confirmación, `activeStatus` móvil, `searchQuery`, `selectedCategory`). Handlers: crear/editar/eliminar/mover y filtrado. Ojo: **solo se persiste `board`**; filtros, pestaña y selección se reinician al recargar.
- `src/data.js` — `exampleBoard` (8 tareas: 3/2/3; ids `crypto.randomUUID()` al importar; fechas fijas de ejemplo).
- `src/components/Header.jsx` — título, «Nueva tarea» (≥640px), buscador y chips.
- `src/components/Board.jsx` — pestañas móviles con contador + rejilla de columnas.
- `src/components/Column.jsx` — contador, `onDragOver/onDragLeave/onDrop`, estado vacío, estados anterior/siguiente para las flechas.
- `src/components/TaskCard.jsx` — click → detalle; drag solo desktop; flechas móvil; `matchMedia('(max-width: 639px)')` con guarda para entornos sin `matchMedia` (jsdom).
- `src/components/TaskForm.jsx` — un solo formulario para crear y editar (`variant="modal"|"panel"`, prop `task` precarga valores, `key={task.id}` al montar para cambiar de tarea).
- `src/components/ConfirmDialog.jsx` — texto exacto: «¿Eliminar esta tarea? Esta acción no se puede deshacer.»
- `src/index.css` — Tailwind v4, tema en `@theme`, keyframes `slide-up`.

## Modelo de datos exacto

```js
{ version: 1,
  tasks: [{ id, title, description, status: 'todo'|'in_progress'|'done',
            category: id, priority: 'low'|'medium'|'high', date: 'aaaa-mm-dd', createdAt, updatedAt }], // ISO 8601
  categories: [ {id:'trabajo', name:'Trabajo', color:'#6366f1'},
                {id:'personal', name:'Personal', color:'#10b981'},
                {id:'estudio', name:'Estudio', color:'#f59e0b'} ] }
```

- `description` se guarda y se edita en el formulario, pero **no se pinta en la tarjeta**.
- `date` (solo año-mes-día) es **obligatoria** al crear/editar. Sin input nativo: botón que abre un **popup propio** en `TaskForm` con tres casillas **Día / Mes / Año** (solo dígitos, 2/2/4) y Aceptar/Cancelar; precarga la fecha actual o la de la tarea. Validación al aceptar: año no anterior al actual, día válido para el mes y fecha completa no pasada («La fecha no puede ser del pasado»). El botón muestra `DD/MM/AAAA` y al guardar se almacena ISO `aaaa-mm-dd` (error «La fecha es obligatoria» bajo el botón si no se aceptó ninguna). En `App`, las columnas se derivan de `sortedTasks`: orden ascendente por `date` (lexicográfico ISO = cronológico), y las tareas sin fecha (antiguas normalizadas a `''` al cargar) van al final. La tarjeta muestra la fecha ISO en crudo, **sin emoji** (el 📅 se quitó a petición del usuario). Las tareas de `data.js` llevan fechas desordenadas a propósito para que la ordenación se vea.
- Al crear, `App` impone `status:'todo'` aunque el formulario lleve estado; al editar, el Estado es editable y mueve la tarjeta de columna.

## Persistencia (comportamiento decidido con el usuario)

- Clave `blockstodo:v1`; `useEffect` guarda `JSON.stringify(board)` en cada cambio, incluido el montaje.
- `loadInitialBoard()`: try/catch sobre `getItem`+`JSON.parse`. Válido solo con `tasks` y `categories` arrays **no vacíos** (`isValidBoard()`). Si falta, corrupto o vacío → `exampleBoard`.
- **Si el usuario borra todas las tareas, en esa sesión el tablero queda vacío, pero al recargar vuelven las de ejemplo** (corrección pedida por él: «debería de haber unos de ejemplo»). No tratarlo como bug.

## Estilo visual implementado (referencia para futuros cambios visuales)

Origen: el usuario pidió replicar el estilo de **conquerblocks.com** (antes escribió `concerblicks.com`, dominio inexistente sin DNS; lo corrigió a `conquerblocks.com`). Sistema observado en la web: fondo crema papel, tinta negra, titulares fuertes (su CSS usa Funnel Display; carga Oswald+Ubuntu), botones con degradado amarillo→naranja-rojo, esquinas/ bordes “de píxel” con clip-path y flecha ↗, y motivos de píxeles. Se adapta ese sistema visual sin copiar contenidos ni assets. Antes de esto hubo una paleta provisional rojo/azul elegida al azar a petición del usuario (el `CLAUDE.md` citado en la fase 0 nunca existió). Si entrega otra marca, registrar aquí valores exactos y cambiar tokens `@theme` de `src/index.css`.

- Marca: primary `#ff7700`, primary-dark `#d96500`, accent `#ffbf00`, gradient-end `#ff4000`, background `#f4f0e6`, surface `#fffdf8`, ink `#0a0a0a`, muted `#525252`. Degradado principal: `linear-gradient(135deg, accent, gradient-end)` en `.btn-primary-pixel`.
- Prioridades: low `#16a34a`, medium `#d97706`, high `#dc2626` (punto + texto en mayúsculas en la tarjeta).
- Categorías (desde datos, excepción al token: estilo en línea): Trabajo `#6366f1`, Personal `#10b981`, Estudio `#f59e0b`. En tarjeta: texto de ese color sobre fondo mismo color al 15% (`26`); en chips: punto de color y, si está activo, fondo al 15% + `ring-2`.
- Tipografía: Google Fonts cargadas en `index.html` — `Funnel Display` (500–800) en `--font-display` para titulares/botones/logotipo, y `Ubuntu` (400/500/700) en `--font-sans` para el resto. Logo de cabecera estilo Conquer: «BLOCKS» extrabold en mayúsculas + «To-Do» regular.
- Forma/espaciado: contenedor `max-w-6xl` centrado, `px-4 sm:px-6 lg:px-8`, `pb-24` en móvil para que el FAB no tape la última tarjeta; columnas `rounded-2xl` con `p-4` y `ring-1`; tarjetas `rounded-xl bg-white p-4 shadow-sm hover:shadow-md`; huecos `gap-4 sm:gap-5 lg:gap-6` en tablero y `gap-4` entre tarjetas.
- Píxel (firma Conquer): utilidades CSS en `index.css` — `.btn-primary-pixel` (degradado amarillo→naranja-rojo), `.clip-pixel`/`.clip-pixel-sm` (clip-path de esquinas escalonadas, sin `rounded-*` en botones), `.pixel-bg` en el `<main>` (**fondo liso sin damero ni textura papel** — corrección del usuario; en oscuro, negro mate `#000000` plano con superficies `#171717`). Botones principales con flecha ↗ (`aria-hidden`). El marcador junto al título de columna es un **círculo naranja** (`rounded-full`, 12px); el cuadrado anterior no gustaba al usuario y el clip se deformaba a ese tamaño.
- Controles: patrón de foco visible en TODO botón/interactivo: `focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:outline-none`. Inputs/selects/textarea: `min-h-11 text-base` con anillo en `:focus`.
- Vacío por columna: párrafo con borde discontinuo `border-dashed border-brand-ink/20`, texto muted centrado «No hay tareas por aquí todavía.»
- Drag destacado **por columna destino** (`dragOverClassesByStatus` en `Column`): Pendiente `bg-brand-primary/10 ring-brand-primary` (naranja), En progreso `bg-priority-medium/10 ring-priority-medium` (ámbar), Hecho `bg-priority-low/10 ring-priority-low` (verde), siempre con `ring-2`. Sin `transition` en la columna (cambio instantáneo, corrección anterior).
- Animación: token `--animate-slide-up` + `@keyframes slide-up` en `index.css`; se usa solo bajo los breakpoints de hoja inferior (`max-sm:` al crear, `max-lg:` al editar).

## Interacción por breakpoint (no romper al tocar esto)

- `<640px` móvil: 1 columna visible según pestaña (tabs con contador, `role="tablist"`), tarjetas **no arrastrables**, flechas ←/→ de 44px para mover de estado (con `stopPropagation` para no abrir el detalle; extremos desactivados), FAB «+» `sm:hidden`, cabecera sin botón «Nueva tarea», formularios bottom sheet (ancho completo, pegados abajo, máx. `92dvh` con scroll).
- `640–1024px` tablet: 3 columnas visibles siempre; sin tabs/flechas/FAB; crear = modal centrado; editar = bottom sheet.
- `≥1024px` escritorio: 3 columnas con `lg:gap-6`; editar = panel derecho fijo `max-w-md`; crear = modal; drag & drop nativo activo (`draggable`, `dataTransfer` con `text/plain` = id, `effectAllowed/dropEffect='move'`).

## Modo oscuro

- Botón en `Header`, **a la izquierda de «Nueva tarea»** y siempre visible (también en móvil, donde «Nueva tarea» se oculta): emoji 💡 con `aria-pressed` y etiqueta «Activar modo oscuro/claro». En claro la lámpara va encendida (sin filtro, opacidad 1); en oscuro va **apagada (escala de grises + opacidad 0.6)**.
- Implementación Tailwind v4: `@custom-variant dark (&:where(.dark, .dark *))` en `index.css` y clase `dark` en `document.documentElement` desde un `useEffect` en `App` ligado a `isDarkMode`.
- Truco principal: en `.dark` se redefinen los tokens `--color-brand-background/surface/ink/muted` a `#000000/#171717/#fafafa/#a3a3a3` (+ `color-scheme: dark`), así todas las utilidades de marca se invierten sin tocar cada componente. Solo los fondos `bg-white` fijos llevan `dark:` explícito: `dark:bg-brand-surface` en buscador, tarjetas, formulario (modal y panel) y diálogo; `dark:bg-brand-background` en inputs/selects/textarea del formulario.
- El tema **sí se persiste** (corrección del usuario): clave separada `blockstodo:theme` con valores `dark`/`light`; estado inicial perezoso leyendo esa clave (try/catch → claro) y el `useEffect` del tema la guarda en cada cambio. Nunca mezclar con `blockstodo:v1` del board.
- **Fondo (corrección del usuario)**: sin textura/damero tipo papel en ningún modo; fondo oscuro = **negro mate `#000000` plano** (verificado: `background-image: none`, columnas `#171717`).
- **Animación (corrección del usuario)**: el cambio de tema debe verse todo de golpe. La columna llevaba `transition` (150ms) y se quedaba desfasada respecto al resto al alternar claro/oscuro, lo que se veía raro; se eliminó la clase. De paso, el `slide-up` de las hojas inferiores pasó de 0.3s a **80ms** (casi instantáneo). No reintroducir transiciones lentas en tema/columnas.

## Filtros y búsqueda (fase 8)

- Búsqueda: solo por **título**, en vivo al teclear (sin botón), insensible a acentos/mayúsculas (normaliza NFD y quita diacríticos en `App`). Escribir `presentacion` encuentra `presentación`.
- Categoría: chips «Todas» + una por categoría (valor `'all'` o el `id`); color desde los datos.
- Se combinan con AND; contadores de columna **y** de pestañas móviles muestran lo filtrado. Los handlers (crear/editar/mover/borrar) operan sobre el board completo, no sobre lo filtrado.

## Entorno y trampas conocidas (ahorra re-diagnosticar)

- `node`/`npm`/`git` no estaban en PATH en esta sesión. Portables usados: Node 26 en `C:\Users\ospin\AppData\Local\Temp\opencode\tools\node-extract\node-v26.14.0-win-x64` y Git (MinGit) en `...\tools\mingit\cmd`. Anteponerlos a `$env:PATH` por comando; en PowerShell usar `npm.cmd` (la política bloquea `npm.ps1`).
- La carpeta vive en `G:` (disco sincronizado): `npm install` directo falló con `EBADF/EPERM` al escribir `node_modules`. Método bueno: instalar en staging en `C:\Users\ospin\AppData\Local\Temp\opencode\build-blockstodo`, copiar `package.json`/`package-lock.json` y `node_modules` con robocopy. El build en `G:` sí funciona.
- Vite dev quedó sirviendo en `127.0.0.1:5173` (background). Ojo: el scaffold inicial por una ruta con espacios creó temporalmente una subcarpeta de nombre corrupto que se movió a la raíz; no repetir argumentos de ruta absoluta con espacios a `npm create` a través de cmd.
- Verificaciones fiables sin instalar nada: `npm run build` + Edge headless (`--dump-dom`/`--screenshot` y CDP por puerto 9223 con scripts temporales `verify-*.mjs` en `Temp\opencode`; en esas pruebas, sembrar/recargar localStorage y imitar viewports 375/768/1280). Cerrar los Edge de prueba al acabar.

## Pendiente / a futuro

- **Regla GitHub permanente:** no pushear al terminar cambios/fases automáticamente; esperar el aviso explícito del usuario («ya está para enviar») y comprobar antes que la versión es funcional/completa. Al pushear, se suben todos los commits locales acumulados y verificados.
- Nada de funcionalidad pendiente: fases 0–8 hechas y verificadas por el usuario según sus mensajes.
- Si el usuario pasa su `CLAUDE.md`, otra paleta o fuentes: anotar aquí los valores exactos y la fecha, cambiar tokens en `index.css`, mantener el resumen en `opencode.md`.
- Si pide más cambios visuales: seguir este estilo (tokens, radios, foco, 44px/16px) salvo que diga lo contrario, y registrar la decisión aquí.
