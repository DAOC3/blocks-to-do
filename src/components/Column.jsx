import { useState } from 'react'
import TaskCard from './TaskCard.jsx'

function Column({ status, title, tasks, categories, onSelectTask, onMoveTask }) {
  const [isDragOver, setIsDragOver] = useState(false)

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
      className={`rounded-2xl p-4 transition ${
        isDragOver
          ? 'bg-brand-primary/10 ring-2 ring-brand-primary'
          : 'bg-brand-surface ring-1 ring-brand-ink/10'
      }`}
    >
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
