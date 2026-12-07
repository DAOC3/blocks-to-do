import Column from './Column.jsx'

function Board({ columns, categories, onSelectTask }) {
  return (
    <section className="mt-8 grid grid-cols-3 items-start gap-6">
      {columns.map((column) => (
        <Column
          key={column.status}
          title={column.title}
          tasks={column.tasks}
          categories={categories}
          onSelectTask={onSelectTask}
        />
      ))}
    </section>
  )
}

export default Board
