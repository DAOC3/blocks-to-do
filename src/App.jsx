import { useState } from 'react'
import Board from './components/Board.jsx'
import { exampleBoard } from './data.js'

const columnDefinitions = [
  { status: 'todo', title: 'Pendiente' },
  { status: 'in_progress', title: 'En progreso' },
  { status: 'done', title: 'Hecho' },
]

function App() {
  const [board] = useState(exampleBoard)

  const columns = columnDefinitions.map(({ status, title }) => ({
    status,
    title,
    tasks: board.tasks.filter((task) => task.status === status),
  }))

  return (
    <main className="min-h-screen bg-brand-background font-sans text-brand-ink">
      <div className="mx-auto w-full max-w-6xl px-6 py-8">
        <h1 className="font-display text-3xl font-bold text-brand-primary">Blocks To-Do</h1>
        <Board columns={columns} categories={board.categories} />
      </div>
    </main>
  )
}

export default App
