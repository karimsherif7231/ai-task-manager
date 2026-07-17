function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) {
    return <p className="empty">No tasks to show.</p>
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li
          key={task.id}
          className={`task-item ${task.completed ? 'completed' : ''}`}
        >
          <label>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggle(task.id)}
            />
            <span className={`text ${task.completed ? 'done' : ''}`}>
              {task.text}
            </span>
          </label>
          <span
            className={`status-badge ${
              task.completed ? 'completed' : 'active'
            }`}
          >
            {task.completed ? 'Completed' : 'Active'}
          </span>
          <button className="delete" onClick={() => onDelete(task.id)}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  )
}

export default TaskList
