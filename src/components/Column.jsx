import TaskCard from './TaskCard.jsx'

function Column({ title, tasks }) {
  return (
    <section className="rounded-2xl bg-brand-surface p-4 ring-1 ring-brand-ink/10">
      <h2 className="font-display text-lg font-bold text-brand-ink">{title}</h2>
      <div className="mt-4 flex flex-col gap-4">
        {tasks.map((task) => (
          <TaskCard key={task.title} task={task} />
        ))}
      </div>
    </section>
  )
}

export default Column
