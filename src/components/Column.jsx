import { useState } from 'react'
import TaskCard from './TaskCard.jsx'

const STATUS_ORDER = ['todo', 'in_progress', 'done']

const dragOverClassesByStatus = {
  todo: 'bg-brand-primary/10 ring-2 ring-brand-primary',
  in_progress: 'bg-priority-medium/10 ring-2 ring-priority-medium',
  done: 'bg-priority-low/10 ring-2 ring-priority-low',
}

function Column({ status, title, tasks, categories, onSelectTask, onMoveTask, isActive }) {
  const [isDragOver, setIsDragOver] = useState(false)

  const statusIndex = STATUS_ORDER.indexOf(status)
  const previousStatus = STATUS_ORDER[statusIndex - 1]
  const nextStatus = STATUS_ORDER[statusIndex + 1]

  const handleDragOver = (event) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
    setIsDragOver(true)
  }

  const handleDragLeave = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsDragOver(false)
    }
  }

  const handleDrop = (event) => {
    event.preventDefault()
    setIsDragOver(false)

    const taskId = event.dataTransfer.getData('text/plain')
    if (taskId) {
      onMoveTask(taskId, status)
    }
  }

  return (
    <section
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`${isActive ? 'block' : 'hidden'} rounded-2xl p-4 sm:block ${
        isDragOver
          ? dragOverClassesByStatus[status]
          : 'bg-brand-surface ring-1 ring-brand-ink/10'
      }`}
    >
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-display text-lg font-bold tracking-wide text-brand-ink uppercase">
          <span aria-hidden="true" className="inline-block h-3 w-3 rounded-full bg-brand-primary" />
          {title}
        </h2>
        <span className="rounded-full bg-brand-primary/10 px-2.5 py-1 text-xs font-bold text-brand-primary">
          {tasks.length}
        </span>
      </div>
      <div className="mt-4 flex flex-col gap-4">
        {tasks.length === 0 ? (
          <p className="rounded-xl border border-dashed border-brand-ink/20 px-4 py-6 text-center text-sm text-brand-muted">
            No hay tareas por aquí todavía.
          </p>
        ) : (
          tasks.map((task) => {
            const category = categories.find((item) => item.id === task.category)
            return (
              <TaskCard
                key={task.id}
                task={task}
                category={category}
                onSelectTask={onSelectTask}
                onMoveTask={onMoveTask}
                previousStatus={previousStatus}
                nextStatus={nextStatus}
              />
            )
          })
        )}
      </div>
    </section>
  )
}

export default Column
