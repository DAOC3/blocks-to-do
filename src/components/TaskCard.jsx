const categoryClasses = {
  Trabajo: 'bg-category-work/10 text-category-work',
  Personal: 'bg-category-personal/10 text-category-personal',
  Estudio: 'bg-category-study/10 text-category-study',
}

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

function TaskCard({ task }) {
  return (
    <article className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-brand-ink/10">
      <div className="flex items-center justify-between gap-3">
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${categoryClasses[task.category]}`}
        >
          {task.category}
        </span>
        <span
          className={`flex items-center gap-1.5 text-xs font-semibold uppercase ${priorityTextClasses[task.priority]}`}
        >
          <span className={`h-2 w-2 rounded-full ${priorityDotClasses[task.priority]}`} />
          {task.priority}
        </span>
      </div>
      <h3 className="mt-3 font-display text-base leading-snug font-semibold">{task.title}</h3>
    </article>
  )
}

export default TaskCard
