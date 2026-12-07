function ConfirmDialog({ onCancel, onConfirm }) {
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-brand-ink/50 p-4"
      role="alertdialog"
      aria-modal="true"
      aria-label="Confirmar eliminación"
    >
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl dark:bg-brand-surface">
        <p className="text-base text-brand-ink">
          ¿Eliminar esta tarea? Esta acción no se puede deshacer.
        </p>
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="clip-pixel-sm min-h-11 px-4 py-2 font-semibold text-brand-muted hover:text-brand-ink focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="btn-primary-pixel clip-pixel-sm min-h-11 px-5 py-2 font-display text-lg font-medium text-white shadow-sm focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmDialog
