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

function TaskCard({ task, category, onSelectTask }) {
  return (
    <article
      draggable
      onDragStart={(event) => {
        event.dataTransfer.setData('text/plain', task.id)
        event.dataTransfer.effectAllowed = 'move'
      }}
      onClick={() => onSelectTask(task.id)}
      className="cursor-grab rounded-xl bg-white p-4 shadow-sm ring-1 ring-brand-ink/10 hover:shadow-md active:cursor-grabbing"
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className="rounded-full px-2.5 py-1 text-xs font-semibold"
          style={{ color: category.color, backgroundColor: `${category.color}1A` }}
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
    </article>
  )
}

export default TaskCard
