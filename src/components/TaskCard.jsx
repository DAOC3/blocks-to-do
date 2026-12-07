import { useEffect, useState } from 'react'

const priorityDotClasses = {
  low: 'bg-priority-low',
  medium: 'bg-priority-medium',
  high: 'bg-priority-high',
}

const priorityTextClasses = {
  low: 'text-priority-low',
  medium: 'text-priority-medium',
  high: 'text-priority-high',
}

function TaskCard({ task, category, onSelectTask, onMoveTask, previousStatus, nextStatus }) {
  const [isMobile, setIsMobile] = useState(
    () =>
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(max-width: 639px)').matches,
  )

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') {
      return
    }

    const mediaQuery = window.matchMedia('(max-width: 639px)')
    const handleChange = (event) => setIsMobile(event.matches)

    setIsMobile(mediaQuery.matches)
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  const handleMove = (event, targetStatus) => {
    event.stopPropagation()
    if (targetStatus) {
      onMoveTask(task.id, targetStatus)
    }
  }

  return (
    <article
      draggable={!isMobile}
      onDragStart={(event) => {
        event.dataTransfer.setData('text/plain', task.id)
        event.dataTransfer.effectAllowed = 'move'
      }}
      onClick={() => onSelectTask(task.id)}
      className={`rounded-xl bg-white p-4 shadow-sm ring-1 ring-brand-ink/10 hover:shadow-md dark:bg-brand-surface ${
        isMobile ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span
          className="rounded-full px-2.5 py-1 text-xs font-semibold"
          style={{ color: category.color, backgroundColor: `${category.color}26` }}
        >
          {category.name}
        </span>
        <span
          className={`flex items-center gap-1.5 text-xs font-semibold uppercase ${priorityTextClasses[task.priority]}`}
        >
          <span className={`h-2 w-2 rounded-full ${priorityDotClasses[task.priority]}`} />
          {task.priority}
        </span>
      </div>
      <h3 className="mt-3 font-display text-base leading-snug font-semibold">{task.title}</h3>
      {task.date && (
        <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-brand-muted">
          <span aria-hidden="true">📅</span>
          {task.date}
        </p>
      )}
      <div className="mt-3 flex items-center justify-between sm:hidden">
        <button
          type="button"
          disabled={!previousStatus}
          onClick={(event) => handleMove(event, previousStatus)}
          aria-label="Mover a la izquierda"
          className="clip-pixel-sm flex min-h-11 min-w-11 items-center justify-center bg-brand-surface text-xl font-bold text-brand-primary ring-1 ring-brand-ink/10 focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:outline-none disabled:opacity-40"
        >
          ←
        </button>
        <button
          type="button"
          disabled={!nextStatus}
          onClick={(event) => handleMove(event, nextStatus)}
          aria-label="Mover a la derecha"
          className="clip-pixel-sm flex min-h-11 min-w-11 items-center justify-center bg-brand-surface text-xl font-bold text-brand-primary ring-1 ring-brand-ink/10 focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:outline-none disabled:opacity-40"
        >
          →
        </button>
      </div>
    </article>
  )
}

export default TaskCard
