
import type { Task } from '../types'

interface DeadlinesProps {
  tasks: Task[]
}

function Deadlines({ tasks }: DeadlinesProps) {
  const now = new Date()

  const today = `${now.getFullYear()}-${String(
    now.getMonth() + 1
  ).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`

  const activeTasks = tasks.filter(
    (task) => task.status !== 'Completed'
  )

  const overdue = activeTasks.filter(
    (task) => task.dueDate < today
  )

  const dueToday = activeTasks.filter(
    (task) => task.dueDate === today
  )

  const upcoming = activeTasks.filter(
    (task) => task.dueDate > today
  )

  function getDaysRemaining(dueDate: string) {
    const difference =
      Date.parse(dueDate) - Date.parse(today)

    return Math.round(
      difference / (1000 * 60 * 60 * 24)
    )
  }

  function renderTasks(
    title: string,
    taskItems: Task[]
  ) {
    return (
      <section className="deadline-section">
        <h3>{title}</h3>

        {taskItems.length === 0 ? (
          <p className="deadline-empty">
            No tasks in this category.
          </p>
        ) : (
          [...taskItems]
            .sort((a, b) =>
              a.dueDate.localeCompare(b.dueDate)
            )
            .map((task) => {
              const days = getDaysRemaining(task.dueDate)

              return (
                <div className="deadline-card" key={task.id}>
                  <div className="deadline-card-header">
                    <h4>{task.title}</h4>

                    <span
                      className={`deadline-priority ${task.priority.toLowerCase()}`}
                    >
                      {task.priority}
                    </span>
                  </div>

                  <p>{task.subject}</p>
                  <p>{task.description}</p>

                  <p className="deadline-date">
                    Due Date: {task.dueDate}
                  </p>

                  <p
                    className={`deadline-remaining ${
                      days < 0 ? 'overdue' : ''
                    }`}
                  >
                    {days < 0
                      ? `${Math.abs(days)} day(s) overdue`
                      : days === 0
                      ? 'Due today'
                      : `${days} day(s) remaining`}
                  </p>

                  <p>Status: {task.status}</p>
                </div>
              )
            })
        )}
      </section>
    )
  }

  return (
    <div className="deadlines-container">
      <div className="deadline-stats">
        <div className="deadline-stat">
          <p>Overdue</p>
          <h2 className="overdue-count">
            {overdue.length}
          </h2>
        </div>

        <div className="deadline-stat">
          <p>Due Today</p>
          <h2 className="today-count">
            {dueToday.length}
          </h2>
        </div>

        <div className="deadline-stat">
          <p>Upcoming</p>
          <h2 className="upcoming-count">
            {upcoming.length}
          </h2>
        </div>
      </div>

      {renderTasks('Overdue Tasks', overdue)}
      {renderTasks('Due Today', dueToday)}
      {renderTasks('Upcoming Deadlines', upcoming)}
    </div>
  )
}

export default Deadlines
