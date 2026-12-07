import Column from './Column.jsx'

function Board({ columns, categories, onSelectTask, onMoveTask, activeStatus, onSelectStatus }) {
  return (
    <section className="mt-4 sm:mt-6">
      <nav aria-label="Cambiar de estado" role="tablist" className="mb-4 grid grid-cols-3 gap-2 sm:hidden">
        {columns.map((column) => {
          const isActive = column.status === activeStatus
          return (
            <button
              key={column.status}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectStatus(column.status)}
              className={`clip-pixel-sm flex min-h-11 items-center justify-center gap-1.5 px-2 py-2 font-display text-sm leading-tight font-semibold focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:outline-none ${
                isActive
                  ? 'btn-primary-pixel text-white shadow-sm'
                  : 'bg-brand-surface text-brand-ink ring-1 ring-brand-ink/10'
              }`}
            >
              {column.title}
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                  isActive ? 'bg-white/20 text-white' : 'bg-brand-primary/10 text-brand-primary'
                }`}
              >
                {column.tasks.length}
              </span>
            </button>
          )
        })}
      </nav>

      <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-3 sm:gap-5 lg:gap-6">
        {columns.map((column) => (
          <Column
            key={column.status}
            status={column.status}
            title={column.title}
            tasks={column.tasks}
            categories={categories}
            onSelectTask={onSelectTask}
            onMoveTask={onMoveTask}
            isActive={column.status === activeStatus}
          />
        ))}
      </div>
    </section>
  )
}

export default Board
