import { useEffect, useState } from 'react'
import Board from './components/Board.jsx'
import ConfirmDialog from './components/ConfirmDialog.jsx'
import Header from './components/Header.jsx'
import TaskForm from './components/TaskForm.jsx'
import { exampleBoard } from './data.js'

const STORAGE_KEY = 'blockstodo:v1'
const THEME_STORAGE_KEY = 'blockstodo:theme'

const columnDefinitions = [
  { status: 'todo', title: 'Pendiente' },
  { status: 'in_progress', title: 'En progreso' },
  { status: 'done', title: 'Hecho' },
]

function isValidBoard(board) {
  return Boolean(
    board &&
      Array.isArray(board.tasks) &&
      board.tasks.length > 0 &&
      Array.isArray(board.categories) &&
      board.categories.length > 0,
  )
}

function loadInitialBoard() {
  try {
    const storedBoard = localStorage.getItem(STORAGE_KEY)
    if (!storedBoard) {
      return exampleBoard
    }

    const parsedBoard = JSON.parse(storedBoard)
    if (!isValidBoard(parsedBoard)) {
      return exampleBoard
    }

    return {
      ...parsedBoard,
      tasks: parsedBoard.tasks.map((task) => ({ ...task, date: task.date ?? '' })),
    }
  } catch {
    return exampleBoard
  }
}

function App() {
  const [board, setBoard] = useState(loadInitialBoard)
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false)
  const [selectedTaskId, setSelectedTaskId] = useState(null)
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false)
  const [activeStatus, setActiveStatus] = useState('todo')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark'
    } catch {
      return false
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(board))
    } catch {
      // Storage can be unavailable (for example, private browsing); the board
      // still works in memory for the current session.
    }
  }, [board])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode)

    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDarkMode ? 'dark' : 'light')
    } catch {
      // Theme preference simply will not persist if storage is unavailable.
    }
  }, [isDarkMode])

  const selectedTask = board.tasks.find((task) => task.id === selectedTaskId) ?? null

  const normalizedSearch = searchQuery
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

  const filteredTasks = board.tasks.filter((task) => {
    const matchesSearch =
      !normalizedSearch ||
      task.title
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .includes(normalizedSearch)
    const matchesCategory = selectedCategory === 'all' || task.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (!a.date && !b.date) return 0
    if (!a.date) return 1
    if (!b.date) return -1
    return a.date.localeCompare(b.date)
  })

  const columns = columnDefinitions.map(({ status, title }) => ({
    status,
    title,
    tasks: sortedTasks.filter((task) => task.status === status),
  }))

  const handleCreateTask = (taskData) => {
    const now = new Date().toISOString()
    const newTask = {
      id: crypto.randomUUID(),
      title: taskData.title,
      description: taskData.description,
      status: 'todo',
      category: taskData.category,
      priority: taskData.priority,
      date: taskData.date,
      createdAt: now,
      updatedAt: now,
    }

    setBoard((currentBoard) => ({
      ...currentBoard,
      tasks: [...currentBoard.tasks, newTask],
    }))
    setIsTaskFormOpen(false)
  }

  const handleUpdateTask = (taskId, taskData) => {
    setBoard((currentBoard) => ({
      ...currentBoard,
      tasks: currentBoard.tasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              title: taskData.title,
              description: taskData.description,
              status: taskData.status,
              category: taskData.category,
              priority: taskData.priority,
              date: taskData.date,
              updatedAt: new Date().toISOString(),
            }
          : task,
      ),
    }))
    setSelectedTaskId(null)
  }

  const handleDeleteTask = (taskId) => {
    setBoard((currentBoard) => ({
      ...currentBoard,
      tasks: currentBoard.tasks.filter((task) => task.id !== taskId),
    }))
    setIsConfirmDialogOpen(false)
    setSelectedTaskId(null)
  }

  const handleMoveTask = (taskId, newStatus) => {
    setBoard((currentBoard) => ({
      ...currentBoard,
      tasks: currentBoard.tasks.map((task) =>
        task.id === taskId
          ? { ...task, status: newStatus, updatedAt: new Date().toISOString() }
          : task,
      ),
    }))
  }

  const handleOpenTaskForm = () => {
    setSelectedTaskId(null)
    setIsTaskFormOpen(true)
  }

  return (
    <main className="pixel-bg min-h-screen font-sans text-brand-ink">
      <div className="mx-auto w-full max-w-6xl px-4 pt-6 pb-24 sm:px-6 sm:py-8 lg:px-8">
        <Header
          categories={board.categories}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onCreateTask={handleOpenTaskForm}
          isDarkMode={isDarkMode}
          onToggleDarkMode={() => setIsDarkMode((current) => !current)}
        />
        <Board
          columns={columns}
          categories={board.categories}
          onSelectTask={setSelectedTaskId}
          onMoveTask={handleMoveTask}
          activeStatus={activeStatus}
          onSelectStatus={setActiveStatus}
        />
      </div>
      <button
        type="button"
        onClick={handleOpenTaskForm}
        aria-label="Nueva tarea"
        className="btn-primary-pixel clip-pixel fixed right-4 bottom-4 z-40 flex h-14 w-14 items-center justify-center text-3xl leading-none font-bold text-white shadow-lg focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:outline-none sm:hidden"
      >
        +
      </button>
      {isTaskFormOpen && (
        <TaskForm
          variant="modal"
          categories={board.categories}
          onClose={() => setIsTaskFormOpen(false)}
          onSaveTask={handleCreateTask}
        />
      )}
      {selectedTask && (
        <TaskForm
          key={selectedTask.id}
          variant="panel"
          task={selectedTask}
          categories={board.categories}
          onClose={() => setSelectedTaskId(null)}
          onSaveTask={(taskData) => handleUpdateTask(selectedTask.id, taskData)}
          onDeleteTask={() => setIsConfirmDialogOpen(true)}
        />
      )}
      {isConfirmDialogOpen && selectedTask && (
        <ConfirmDialog
          onCancel={() => setIsConfirmDialogOpen(false)}
          onConfirm={() => handleDeleteTask(selectedTask.id)}
        />
      )}
    </main>
  )
}

export default App
