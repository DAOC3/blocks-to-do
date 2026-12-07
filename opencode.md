# Blocks To-Do — Reglas del proyecto

- Stack cerrado: HTML, CSS, JavaScript y React con Tailwind CSS. Nada más; prohibido instalar otra librería (componentes, drag & drop, estado…): todo a mano.
- Estilos con utilidades Tailwind en el JSX; CSS propio solo para lo que Tailwind no cubre (animaciones, selects globales). Marca (colores/fuentes) como tokens del tema, no hardcodeada.
- Datos en localStorage: clave `blockstodo:v1`. Un solo estado global en `App`; hijos por props. Tareas siempre localizadas por `id`, nunca por índice.
- Trabajo por fases: SOLO lo que pida la fase actual. Al terminar: explicar brevemente qué se hizo y archivos tocados, y esperar verificación.
- Nombres de código en inglés; comentarios solo donde aporten.
- **Tras cada cambio, actualizar este archivo con lo esencial y el detalle en `opencode_IA.md`** (memoria del asistente: decisiones visuales/de interacción, avisos e información del usuario).

## Estado

- Completo, fases 0–8. Rama `main`; GitHub: https://github.com/DAOC3/blocks-to-do (subido hasta fase 8/docs). Dev en `http://localhost:5173/` (si no responde: `npm run dev`).
- Ejecutar: `npm install` · `npm run dev` · `npm run build`. Dependencias: react, react-dom, tailwindcss, @tailwindcss/vite (+ vite y plugin-react). Sin TypeScript.
- Avisos de entorno: en este PC `node`/`npm`/`git` no estaban en PATH (usé portables en `Temp\opencode\tools`); en PowerShell usar `npm.cmd`. `npm install` en `G:` (disco sincronizado) puede fallar: instalar en staging en `C:` y copiar `node_modules`.

## Estructura

- `src/App.jsx` — estado global `board` + UI (formularios, selección, pestaña móvil, búsqueda/filtro), carga/persistencia y handlers.
- `src/data.js` — `exampleBoard` de ejemplo.
- `src/index.css` — Tailwind v4: `@import "tailwindcss"` + `@theme` (tokens de marca/prioridad/fuentes y animación `slide-up`). Sin `tailwind.config.js`.
- `src/components/` — `Header` (título, “Nueva tarea”, buscador, chips), `Board` (pestañas móvil + columnas), `Column` (contador, drop, estado vacío), `TaskCard` (click detalle, drag desktop, flechas móvil), `TaskForm` (crear/editar reutilizado), `ConfirmDialog` (borrar).

## Datos y persistencia

- Modelo: `{version:1, tasks:[{id, title, description, status, category, priority, date, createdAt, updatedAt}], categories:[...]}`; `status: todo|in_progress|done`, `priority: low|medium|high`, `date` solo año-mes-día (`aaaa-mm-dd`), fechas ISO 8601, ids con `crypto.randomUUID()`.
- Fecha **obligatoria** al crear/editar mediante popup propio día/mes/año (sin fechas pasadas); cada columna se ordena por fecha ascendente (la más cercana primero) y la tarjeta muestra la fecha sin emoji. Tareas antiguas sin fecha van al final.
- Categorías: `trabajo #6366f1`, `personal #10b981`, `estudio #f59e0b` (su color se aplica desde los datos en tarjetas/chips).
- Al arrancar: si la clave falta, está corrupta (try/catch) o está vacía/sin tareas o categorías → tablero de ejemplo. Un `useEffect` guarda el board en cada cambio. **Si borras todas las tareas, al recargar vuelven las de ejemplo.** Solo se persiste el board; filtros y UI no.

## Interacción y visual (decisiones clave)

- Breakpoints: móvil <640 (`sm:`), tablet 640–1024, escritorio ≥1024 (`lg:`).
- Móvil: una columna visible + pestañas con contador; sin drag (flechas ←/→ de 44px en cada tarjeta); botón flotante «+»; formularios como bottom sheet deslizante. Tablet: 3 columnas. Desktop: modal centrado al crear, panel derecho al editar, drag & drop nativo activo.
- Táctil: objetivos ≥44×44px; inputs a 16px (`text-base` + `min-h-11`) contra el zoom de iOS.
- Filtros: búsqueda en vivo solo por título (insensible a acentos/mayúsculas) + chips de categoría («Todas»); se combinan y mandan en contadores de columnas y pestañas. Columna vacía: «No hay tareas por aquí todavía.».
- Foco visible (`focus-visible`) en todos los controles. Crear/editar valida título no vacío (error bajo el campo); editar actualiza `updatedAt`; la descripción se guarda/edita pero no se pinta en la tarjeta.
- Modo oscuro: botón 💡 junto a «Nueva tarea» (claro = lámpara encendida; oscuro = apagada en gris). Clase `dark` en `<html>`: los tokens de marca se invierten (fondo negro mate `#000000`, superficie `#171717`, tinta `#fafafa`), sin textura en ningún modo y los fondos blancos usan `dark:`. El tema se guarda en `blockstodo:theme` y persiste al recargar.
- Animaciones casi instantáneas: sin `transition` en las columnas (tema y resaltado de drag cambian al momento) y bottom sheet con `slide-up` de 80ms.
- Estilo visual tipo **Conquer Blocks** (conquerblocks.com): fondo crema liso (sin textura de papel), tinta negra, titulares Funnel Display y texto Ubuntu (Google Fonts); botones con degradado `#ffbf00→#ff4000`, esquinas de píxel y flecha ↗. Tokens en `index.css`: primary `#ff7700`, accent `#ffbf00`, gradient-end `#ff4000`, fondo `#f4f0e6`, superficie `#fffdf8`, tinta `#0a0a0a`, muted `#525252`; prioridades low `#16a34a`, medium `#d97706`, high `#dc2626`.

## Git y verificación

- **GitHub solo se actualiza cuando el usuario diga que está listo para enviar**: solo versiones funcionales/completas verificadas. Commits locales por fase sí; push, solo tras su aviso explícito.
- Identidad local provisional `ospin <ospin@localhost>` (no hay global): cambiarla por la real en este repo si se quiere firmar bien.
- Sin suite de tests ni script `test`: verificar con `npm run build` + navegador en cada cambio.
