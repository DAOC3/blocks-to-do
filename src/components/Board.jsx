import Column from './Column.jsx'

const columns = [
  {
    title: 'Pendiente',
    tasks: [
      { title: 'Preparar la presentación del lunes', category: 'Trabajo', priority: 'high' },
      { title: 'Comprar entradas para el cine', category: 'Personal', priority: 'low' },
      { title: 'Repasar apuntes de JavaScript', category: 'Estudio', priority: 'medium' },
    ],
  },
  {
    title: 'En progreso',
    tasks: [
      { title: 'Diseñar la portada del informe', category: 'Trabajo', priority: 'medium' },
      { title: 'Reservar el vuelo a Madrid', category: 'Personal', priority: 'high' },
    ],
  },
  {
    title: 'Hecho',
    tasks: [
      { title: 'Enviar factura a cliente', category: 'Trabajo', priority: 'low' },
      { title: 'Leer el capítulo 4 del libro', category: 'Estudio', priority: 'medium' },
      { title: 'Pagar la cuota del gimnasio', category: 'Personal', priority: 'high' },
    ],
  },
]

function Board() {
  return (
    <section className="mt-8 grid grid-cols-3 items-start gap-6">
      {columns.map((column) => (
        <Column key={column.title} title={column.title} tasks={column.tasks} />
      ))}
    </section>
  )
}

export default Board
