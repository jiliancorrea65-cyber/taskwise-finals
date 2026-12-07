
import type { Task, TaskStatus } from '../types'

interface TaskListProps {
  tasks: Task[]
  onDeleteTask: (id: string) => void
  onUpdateStatus: (id: string, status: TaskStatus) => void
  onEditTask: (task: Task) => void
}

function TaskList({
  tasks,
  onDeleteTask,
  onUpdateStatus,
  onEditTask
}: TaskListProps) {
  return (
    <section className="task-list">
      <h3>My Tasks</h3>
      <p>Manage your academic tasks and deadlines.</p>

      {tasks.length === 0 ? (
        <div className="empty-state">
          <h4>No tasks yet</h4>
          <p>Add a new task to get started.</p>
        </div>
      ) : (
        <div className="task-items">
          {tasks.map((task) => (
            <article className="task-card" key={task.id}>
              <div className="task-card-header">
                <div>
                  <h3>{task.title}</h3>
                  <p>{task.subject}</p>
                </div>

                <span
                  className={`priority-badge ${task.priority.toLowerCase()}`}
                >
                  {task.priority}
                </span>
              </div>

              <p>{task.description}</p>

              <p className="task-date">
                Due Date: {task.dueDate}
              </p>

              <div className="task-actions">
                <select
                  aria-label={`Status of ${task.title}`}
                  value={task.status}
                  onChange={(e) =>
                    onUpdateStatus(
                      task.id,
                      e.target.value as TaskStatus
                    )
                  }
                >
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>

                <button
                  className="edit-btn"
                  onClick={() => onEditTask(task)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => {
                    if (window.confirm('Delete this task?')) {
                      onDeleteTask(task.id)
                    }
                  }}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default TaskList
