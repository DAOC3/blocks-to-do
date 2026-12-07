import { useState } from 'react'

function TaskForm({ categories, onClose, onCreateTask }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState(categories[0].id)
  const [priority, setPriority] = useState('medium')
  const [titleError, setTitleError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!title.trim()) {
      setTitleError('El título es obligatorio')
      return
    }

    onCreateTask({
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
    })
  }

  const handleTitleChange = (event) => {
    setTitle(event.target.value)
    setTitleError('')
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-brand-ink/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Nueva tarea"
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
      >
        <h2 className="font-display text-xl font-bold text-brand-ink">Nueva tarea</h2>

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
            className="mt-1 w-full rounded-lg border border-brand-ink/20 bg-white px-3 py-2 text-base text-brand-ink focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 focus:outline-none"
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
            className="mt-1 w-full rounded-lg border border-brand-ink/20 bg-white px-3 py-2 text-base text-brand-ink focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 focus:outline-none"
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
            className="mt-1 w-full rounded-lg border border-brand-ink/20 bg-white px-3 py-2 text-base text-brand-ink focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 focus:outline-none"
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
            className="mt-1 w-full rounded-lg border border-brand-ink/20 bg-white px-3 py-2 text-base text-brand-ink focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 focus:outline-none"
          >
            <option value="low">Baja</option>
            <option value="medium">Media</option>
            <option value="high">Alta</option>
          </select>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 font-semibold text-brand-muted hover:text-brand-ink"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="rounded-lg bg-brand-primary px-4 py-2 font-semibold text-white shadow-sm hover:bg-brand-primary-dark"
          >
            Guardar tarea
          </button>
        </div>
      </form>
    </div>
  )
}

export default TaskForm
