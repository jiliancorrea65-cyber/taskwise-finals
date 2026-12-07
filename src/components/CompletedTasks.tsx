
import type { Task } from '../types'
import './CompletedTasks.css'

interface CompletedTasksProps {
  tasks: Task[]
}

function CompletedTasks({ tasks }: CompletedTasksProps) {
  const completedTasks = tasks.filter(
    (task) => task.status === 'Completed'
  )

  return (
    <section className="completed-container">
      <header className="completed-header">
        <span className="completed-eyebrow">
          ACADEMIC ACHIEVEMENTS
        </span>

        <h1>Completed Tasks</h1>
        <p>Review your finished academic tasks.</p>
      </header>

      <div className="completed-summary">
        <div className="completed-icon">✓</div>

        <div>
          <p>Total Completed Tasks</p>
          <h2>{completedTasks.length}</h2>
          <span>Keep up the good work!</span>
        </div>
      </div>

      <div className="completed-list">
        <h3>Finished Tasks</h3>
        <p>Celebrate your academic progress.</p>

        {completedTasks.length === 0 ? (
          <div className="completed-empty">
            <h4>No completed tasks yet</h4>
            <p>
              Your finished tasks will appear here.
            </p>
          </div>
        ) : (
          completedTasks.map((task) => (
            <div
              className="completed-card"
              key={task.id}
            >
              <div className="completed-card-header">
                <h4>{task.title}</h4>

                <span className="completed-badge">
                  ✓ Completed
                </span>
              </div>

              <p>{task.subject}</p>
              <p>{task.description}</p>

              <p className="completed-date">
                Due Date: {task.dueDate}
              </p>

              <p>Priority: {task.priority}</p>
            </div>
          ))
        )}
      </div>
    </section>
  )
}

export default CompletedTasks
