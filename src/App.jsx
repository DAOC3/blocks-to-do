import Board from './components/Board.jsx'

function App() {
  return (
    <main className="min-h-screen bg-brand-background font-sans text-brand-ink">
      <div className="mx-auto w-full max-w-6xl px-6 py-8">
        <h1 className="font-display text-3xl font-bold text-brand-primary">Blocks To-Do</h1>
        <Board />
      </div>
    </main>
  )
}

export default App
