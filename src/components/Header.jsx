function Header({
  categories,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  onCreateTask,
  isDarkMode,
  onToggleDarkMode,
}) {
  return (
    <header>
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-display text-2xl text-brand-ink sm:text-3xl">
          <span className="font-extrabold tracking-tight uppercase">Blocks</span>{' '}
          <span className="font-medium">To-Do</span>
        </h1>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={isDarkMode ? 'Activar modo claro' : 'Activar modo oscuro'}
            aria-pressed={isDarkMode}
            title={isDarkMode ? 'Activar modo claro' : 'Activar modo oscuro'}
            className="clip-pixel-sm flex min-h-11 min-w-11 items-center justify-center bg-brand-surface text-2xl leading-none ring-1 ring-brand-ink/10 focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <span aria-hidden="true" className={isDarkMode ? 'opacity-60 grayscale' : ''}>
              💡
            </span>
          </button>
          <button
            type="button"
            onClick={onCreateTask}
            className="btn-primary-pixel clip-pixel hidden min-h-11 items-center px-5 py-2 font-display text-lg font-medium text-white shadow-sm focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:outline-none sm:inline-flex"
          >
            Nueva tarea{' '}
            <span aria-hidden="true" className="ml-1">
              ↗
            </span>
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <div className="w-full sm:w-auto sm:min-w-56 sm:flex-1">
          <label htmlFor="task-search" className="sr-only">
            Buscar por título
          </label>
          <input
            id="task-search"
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Buscar por título…"
            className="clip-pixel-sm min-h-11 w-full border border-brand-ink/20 bg-white px-4 py-2 text-base text-brand-ink placeholder:text-brand-muted focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 focus:outline-none dark:bg-brand-surface"
          />
        </div>

        <div role="group" aria-label="Filtrar por categoría" className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={selectedCategory === 'all'}
            onClick={() => onSelectCategory('all')}
            className={`clip-pixel-sm min-h-11 px-4 py-2 font-display text-sm font-semibold focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:outline-none ${
              selectedCategory === 'all'
                ? 'btn-primary-pixel text-white shadow-sm'
                : 'bg-brand-surface text-brand-ink ring-1 ring-brand-ink/10 hover:ring-brand-primary/40'
            }`}
          >
            Todas
          </button>
          {categories.map((category) => {
            const isSelected = selectedCategory === category.id
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectCategory(category.id)}
                style={{
                  backgroundColor: `${category.color}${isSelected ? '26' : '1A'}`,
                  color: category.color,
                }}
                className={`clip-pixel-sm flex min-h-11 items-center gap-2 px-4 py-2 font-display text-sm font-semibold focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:outline-none ${
                  isSelected ? 'ring-2 ring-brand-ink/25' : 'ring-1 ring-brand-ink/10'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                {category.name}
              </button>
            )
          })}
        </div>
      </div>
    </header>
  )
}

export default Header
