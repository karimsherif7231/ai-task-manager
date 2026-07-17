import { useState } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import FilterBar from './components/FilterBar'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')

  function addTask(text) {
    const newTask = {
      id: Date.now(),
      text: text,
      completed: false,
    }
    setTasks([...tasks, newTask])
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const visibleTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  const activeCount = tasks.filter((task) => !task.completed).length
  const completedCount = tasks.length - activeCount

  return (
    <div className="app">
      <header className="app-header">
        <div className="title-block">
          <h1>Task Manager</h1>
          <p>Stay organized and get things done.</p>
        </div>
        <div className="stats">
          <div className="stat-card">
            <span className="num">{tasks.length}</span>
            <span className="label">Total</span>
          </div>
          <div className="stat-card">
            <span className="num">{activeCount}</span>
            <span className="label">Active</span>
          </div>
          <div className="stat-card">
            <span className="num">{completedCount}</span>
            <span className="label">Done</span>
          </div>
        </div>
      </header>

      <section className="panel">
        <TaskForm onAdd={addTask} />
        <FilterBar filter={filter} onChange={setFilter} />
      </section>

      <TaskList
        tasks={visibleTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />
    </div>
  )
}

export default App
