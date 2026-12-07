import TaskCard from './TaskCard.jsx'

function Column({ title, tasks, categories, onSelectTask }) {
  return (
    <section className="rounded-2xl bg-brand-surface p-4 ring-1 ring-brand-ink/10">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-bold text-brand-ink">{title}</h2>
        <span className="rounded-full bg-brand-primary/10 px-2.5 py-1 text-xs font-bold text-brand-primary">
          {tasks.length}
        </span>
      </div>
      <div className="mt-4 flex flex-col gap-4">
        {tasks.map((task) => {
          const category = categories.find((item) => item.id === task.category)
          return (
            <TaskCard
              key={task.id}
              task={task}
              category={category}
              onSelectTask={onSelectTask}
            />
          )
        })}
      </div>
    </section>
  )
}

export default Column
