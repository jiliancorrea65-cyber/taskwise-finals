
import { useState } from 'react'
import type { Task } from '../types'
import './Deadlines.css'
import './Calendar.css'

interface CalendarProps {
  tasks: Task[]
}

function Calendar({ tasks }: CalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState('')

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const firstDay = new Date(year, month, 1).getDay()
  const totalDays = new Date(year, month + 1, 0).getDate()

  const monthName = currentDate.toLocaleString('en-US', {
    month: 'long',
    year: 'numeric'
  })

  const weekdays = [
    'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'
  ]

  function changeMonth(direction: number) {
    setCurrentDate(new Date(year, month + direction, 1))
    setSelectedDate('')
  }

  function getDateString(day: number) {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  }

  const selectedTasks = tasks.filter(
    (task) => task.dueDate === selectedDate
  )

  return (
    <section className="calendar-container">
      <div className="calendar-header">
        <button onClick={() => changeMonth(-1)}>
          Previous
        </button>

        <h3>{monthName}</h3>

        <button onClick={() => changeMonth(1)}>
          Next
        </button>
      </div>

      <div className="calendar-grid">
        {weekdays.map((day) => (
          <div className="calendar-weekday" key={day}>
            {day}
          </div>
        ))}

        {Array.from({ length: firstDay }, (_, index) => (
          <div
            className="calendar-empty"
            key={`empty-${index}`}
          />
        ))}

        {Array.from({ length: totalDays }, (_, index) => {
          const day = index + 1
          const dateString = getDateString(day)

          const dayTasks = tasks.filter(
            (task) => task.dueDate === dateString
          )

          return (
            <button
              key={day}
              className={`calendar-day ${
                selectedDate === dateString ? 'selected' : ''
              }`}
              onClick={() => setSelectedDate(dateString)}
            >
              <span>{day}</span>

              {dayTasks.map((task) => (
                <span
                  key={task.id}
                  className={`calendar-task ${task.priority.toLowerCase()}`}
                >
                  {task.title}
                </span>
              ))}
            </button>
          )
        })}
      </div>

      {selectedDate && (
        <div className="calendar-details">
          <h3>Tasks for {selectedDate}</h3>

          {selectedTasks.length === 0 ? (
            <p>No tasks scheduled for this date.</p>
          ) : (
            selectedTasks.map((task) => (
              <div className="calendar-detail-card" key={task.id}>
                <h4>{task.title}</h4>
                <p>Subject: {task.subject}</p>
                <p>Priority: {task.priority}</p>
                <p>Status: {task.status}</p>
              </div>
            ))
          )}
        </div>
      )}
    </section>
  )
}

export default Calendar
