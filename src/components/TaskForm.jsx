import { useState } from 'react'

function TaskForm({
  categories,
  onClose,
  onSaveTask,
  task = null,
  variant = 'modal',
  onDeleteTask = null,
}) {
  const [title, setTitle] = useState(task?.title ?? '')
  const [description, setDescription] = useState(task?.description ?? '')
  const [category, setCategory] = useState(task?.category ?? categories[0].id)
  const [priority, setPriority] = useState(task?.priority ?? 'medium')
  const [status, setStatus] = useState(task?.status ?? 'todo')
  const [date, setDate] = useState(task?.date ?? '')
  const [titleError, setTitleError] = useState('')
  const [dateError, setDateError] = useState('')

  const isPanel = variant === 'panel'

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!title.trim()) {
      setTitleError('El título es obligatorio')
      return
    }

    if (!date) {
      setDateError('La fecha es obligatoria')
      return
    }

    onSaveTask({
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      date,
      status,
    })
  }

  const handleTitleChange = (event) => {
    setTitle(event.target.value)
    setTitleError('')
  }

  const handleDateChange = (event) => {
    setDate(event.target.value)
    setDateError('')
  }

  return (
    <div
      className={
        isPanel
          ? 'fixed inset-x-0 bottom-0 z-50 max-h-[92dvh] overflow-y-auto rounded-t-3xl bg-white shadow-2xl dark:bg-brand-surface lg:inset-y-0 lg:left-auto lg:right-0 lg:max-h-none lg:w-full lg:max-w-md lg:rounded-none'
          : 'fixed inset-0 z-50 flex items-end justify-center bg-brand-ink/50 sm:items-center sm:p-4'
      }
      role="dialog"
      aria-modal="true"
      aria-label={isPanel ? 'Detalle de la tarea' : 'Nueva tarea'}
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        className={
          isPanel
            ? 'p-6 max-lg:animate-slide-up'
            : 'max-h-[92dvh] w-full overflow-y-auto rounded-t-3xl bg-white p-6 shadow-xl dark:bg-brand-surface max-sm:animate-slide-up sm:max-h-[90dvh] sm:max-w-md sm:rounded-3xl'
        }
      >
        <h2 className="font-display text-xl font-bold text-brand-ink">
          {isPanel ? 'Detalle de la tarea' : 'Nueva tarea'}
        </h2>

        <div className="mt-5">
          <label htmlFor="task-title" className="block text-sm font-semibold text-brand-ink">
            Título
          </label>
          <input
            id="task-title"
            type="text"
            required
            value={title}
            onChange={handleTitleChange}
            placeholder="Escribir el informe"
            aria-invalid={Boolean(titleError)}
            aria-describedby={titleError ? 'task-title-error' : undefined}
            className="mt-1 min-h-11 w-full rounded-lg border border-brand-ink/20 bg-white px-3 py-2 text-base text-brand-ink focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 focus:outline-none dark:bg-brand-background"
          />
          {titleError && (
            <p id="task-title-error" role="alert" className="mt-1 text-sm text-priority-high">
              {titleError}
            </p>
          )}
        </div>

        <div className="mt-4">
          <label
            htmlFor="task-description"
            className="block text-sm font-semibold text-brand-ink"
          >
            Descripción
          </label>
          <textarea
            id="task-description"
            rows={3}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            className="mt-1 min-h-11 w-full rounded-lg border border-brand-ink/20 bg-white px-3 py-2 text-base text-brand-ink focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 focus:outline-none dark:bg-brand-background"
          />
        </div>

        <div className="mt-4">
          <label htmlFor="task-category" className="block text-sm font-semibold text-brand-ink">
            Categoría
          </label>
          <select
            id="task-category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="mt-1 min-h-11 w-full rounded-lg border border-brand-ink/20 bg-white px-3 py-2 text-base text-brand-ink focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 focus:outline-none dark:bg-brand-background"
          >
            {categories.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4">
          <label htmlFor="task-priority" className="block text-sm font-semibold text-brand-ink">
            Prioridad
          </label>
          <select
            id="task-priority"
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
            className="mt-1 min-h-11 w-full rounded-lg border border-brand-ink/20 bg-white px-3 py-2 text-base text-brand-ink focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 focus:outline-none dark:bg-brand-background"
          >
            <option value="low">Baja</option>
            <option value="medium">Media</option>
            <option value="high">Alta</option>
          </select>
        </div>

        <div className="mt-4">
          <label htmlFor="task-date" className="block text-sm font-semibold text-brand-ink">
            Fecha
          </label>
          <input
            id="task-date"
            type="date"
            required
            value={date}
            onChange={handleDateChange}
            aria-invalid={Boolean(dateError)}
            aria-describedby={dateError ? 'task-date-error' : undefined}
            className="mt-1 min-h-11 w-full rounded-lg border border-brand-ink/20 bg-white px-3 py-2 text-base text-brand-ink focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 focus:outline-none dark:bg-brand-background"
          />
          {dateError && (
            <p id="task-date-error" role="alert" className="mt-1 text-sm text-priority-high">
              {dateError}
            </p>
          )}
        </div>

        {task && (
          <div className="mt-4">
            <label htmlFor="task-status" className="block text-sm font-semibold text-brand-ink">
              Estado
            </label>
            <select
              id="task-status"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="mt-1 min-h-11 w-full rounded-lg border border-brand-ink/20 bg-white px-3 py-2 text-base text-brand-ink focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 focus:outline-none dark:bg-brand-background"
            >
              <option value="todo">Pendiente</option>
              <option value="in_progress">En progreso</option>
              <option value="done">Hecho</option>
            </select>
          </div>
        )}

        <div
          className={`mt-6 flex items-center gap-3 ${onDeleteTask ? 'justify-between' : 'justify-end'}`}
        >
          {onDeleteTask && (
            <button
              type="button"
              onClick={onDeleteTask}
              className="clip-pixel-sm min-h-11 px-4 py-2 font-semibold text-priority-high hover:bg-priority-high/10 focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              Eliminar
            </button>
          )}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="clip-pixel-sm min-h-11 px-4 py-2 font-semibold text-brand-muted hover:text-brand-ink focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn-primary-pixel clip-pixel-sm min-h-11 px-5 py-2 font-display text-lg font-medium text-white shadow-sm focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              Guardar tarea{' '}
              <span aria-hidden="true" className="ml-1">
                ↗
              </span>
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default TaskForm
