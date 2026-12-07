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
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false)
  const [dateDay, setDateDay] = useState('')
  const [dateMonth, setDateMonth] = useState('')
  const [dateYear, setDateYear] = useState('')
  const [datePickerError, setDatePickerError] = useState('')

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

  const openDatePicker = () => {
    const today = new Date()

    if (date) {
      const [year, month, day] = date.split('-')
      setDateDay(day)
      setDateMonth(month)
      setDateYear(year)
    } else {
      setDateDay(String(today.getDate()).padStart(2, '0'))
      setDateMonth(String(today.getMonth() + 1).padStart(2, '0'))
      setDateYear(String(today.getFullYear()))
    }

    setDatePickerError('')
    setIsDatePickerOpen(true)
  }

  const acceptDatePicker = () => {
    const day = Number(dateDay)
    const month = Number(dateMonth)
    const year = Number(dateYear)
    const today = new Date()
    const currentYear = today.getFullYear()

    if (!dateDay || !dateMonth || !dateYear) {
      setDatePickerError('Completa día, mes y año')
      return
    }

    if (year < currentYear) {
      setDatePickerError(`El año no puede ser anterior a ${currentYear}`)
      return
    }

    if (month < 1 || month > 12 || day < 1 || day > new Date(year, month, 0).getDate()) {
      setDatePickerError('Fecha no válida para ese mes')
      return
    }

    const formattedDate = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    const todayFormatted = `${currentYear}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(
      today.getDate(),
    ).padStart(2, '0')}`

    if (formattedDate < todayFormatted) {
      setDatePickerError('La fecha no puede ser del pasado')
      return
    }

    setDate(formattedDate)
    setDateError('')
    setIsDatePickerOpen(false)
  }

  const onlyDigits = (setter, maxLength) => (event) => {
    setter(event.target.value.replace(/\D/g, '').slice(0, maxLength))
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
          <span id="task-date-label" className="block text-sm font-semibold text-brand-ink">
            Fecha
          </span>
          <button
            id="task-date"
            type="button"
            onClick={openDatePicker}
            aria-labelledby="task-date-label"
            aria-haspopup="dialog"
            aria-expanded={isDatePickerOpen}
            aria-invalid={Boolean(dateError)}
            aria-describedby={dateError ? 'task-date-error' : undefined}
            className="mt-1 min-h-11 w-full rounded-lg border border-brand-ink/20 bg-white px-3 py-2 text-left text-base text-brand-ink focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 focus:outline-none dark:bg-brand-background"
          >
            {date ? (
              `${date.slice(8, 10)}/${date.slice(5, 7)}/${date.slice(0, 4)}`
            ) : (
              <span className="text-brand-muted">dd/mm/aaaa</span>
            )}
          </button>
          {dateError && (
            <p id="task-date-error" role="alert" className="mt-1 text-sm text-priority-high">
              {dateError}
            </p>
          )}

          {isDatePickerOpen && (
            <div
              role="dialog"
              aria-label="Seleccionar fecha"
              className="mt-2 rounded-xl border border-brand-ink/20 bg-brand-surface p-3 shadow-lg dark:bg-brand-background"
            >
              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <label
                    htmlFor="task-date-day"
                    className="block text-center text-xs font-semibold text-brand-muted"
                  >
                    Día
                  </label>
                  <input
                    id="task-date-day"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    placeholder="DD"
                    value={dateDay}
                    onChange={onlyDigits(setDateDay, 2)}
                    className="mt-1 min-h-11 w-full rounded-lg border border-brand-ink/20 bg-white px-2 py-2 text-center text-base text-brand-ink focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 focus:outline-none dark:bg-brand-background"
                  />
                </div>
                <span aria-hidden="true" className="pb-3 font-bold text-brand-muted">
                  /
                </span>
                <div className="flex-1">
                  <label
                    htmlFor="task-date-month"
                    className="block text-center text-xs font-semibold text-brand-muted"
                  >
                    Mes
                  </label>
                  <input
                    id="task-date-month"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    placeholder="MM"
                    value={dateMonth}
                    onChange={onlyDigits(setDateMonth, 2)}
                    className="mt-1 min-h-11 w-full rounded-lg border border-brand-ink/20 bg-white px-2 py-2 text-center text-base text-brand-ink focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 focus:outline-none dark:bg-brand-background"
                  />
                </div>
                <span aria-hidden="true" className="pb-3 font-bold text-brand-muted">
                  /
                </span>
                <div className="flex-1">
                  <label
                    htmlFor="task-date-year"
                    className="block text-center text-xs font-semibold text-brand-muted"
                  >
                    Año
                  </label>
                  <input
                    id="task-date-year"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    placeholder="AAAA"
                    value={dateYear}
                    onChange={onlyDigits(setDateYear, 4)}
                    className="mt-1 min-h-11 w-full rounded-lg border border-brand-ink/20 bg-white px-2 py-2 text-center text-base text-brand-ink focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 focus:outline-none dark:bg-brand-background"
                  />
                </div>
              </div>

              {datePickerError && (
                <p
                  id="task-date-picker-error"
                  role="alert"
                  className="mt-2 text-sm text-priority-high"
                >
                  {datePickerError}
                </p>
              )}

              <div className="mt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsDatePickerOpen(false)}
                  className="min-h-11 rounded-lg px-4 py-2 font-semibold text-brand-muted hover:text-brand-ink focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={acceptDatePicker}
                  className="btn-primary-pixel clip-pixel-sm min-h-11 px-5 py-2 font-display font-medium text-white shadow-sm focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  Aceptar
                </button>
              </div>
            </div>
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
