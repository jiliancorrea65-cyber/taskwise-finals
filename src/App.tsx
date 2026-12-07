
import { useState, useEffect } from 'react'
import type { Task, TaskStatus } from './types'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import Calendar from './components/Calendar'
import Deadlines from './components/Deadlines'
import CompletedTasks from './components/CompletedTasks'
import Auth from './components/Auth'
import { auth, db } from './firebase'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import type { User } from 'firebase/auth'
import {
  collection,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot
} from 'firebase/firestore'
import './App.css'

const pages = [
  'Dashboard',
  'My Tasks',
  'Calendar',
  'Deadlines',
  'Completed Tasks'
]

function App() {
  const [user, setUser] = useState<User | null>(null)
const [authLoading, setAuthLoading] = useState(true)

useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
    setUser(currentUser)
    setAuthLoading(false)
  })


  return unsubscribe
}, [])

  const [activePage, setActivePage] = useState('Dashboard')

  const [tasks, setTasks] = useState<Task[]>([])

useEffect(() => {
  setTasks([])

  if (!user) return

  const tasksRef = collection(db, 'users', user.uid, 'tasks')

  const unsubscribe = onSnapshot(
    tasksRef,
    (snapshot) => {
      const taskData = snapshot.docs.map((document) => ({
        ...document.data(),
        id: document.id
      })) as Task[]

      setTasks(taskData)
    },
    (error) => {
      console.error('Error loading tasks:', error)
    }
  )

  return unsubscribe
}, [user])

async function addTask(task: Task) {
  if (!user) return

  try {
    await setDoc(
      doc(db, 'users', user.uid, 'tasks', task.id),
      task
    )
  } catch (error) {
    console.error('Error adding task:', error)
    alert('Failed to save task. Please try again.')
  }
}
  async function deleteTask(id: string) {
  if (!user) return

  try {
    await deleteDoc(
      doc(db, 'users', user.uid, 'tasks', id)
    )
  } catch (error) {
    console.error('Error deleting task:', error)
    alert('Failed to delete task. Please try again.')
  }
}

  async function updateStatus(id: string, status: TaskStatus) {
  if (!user) return

  try {
    await updateDoc(
      doc(db, 'users', user.uid, 'tasks', id),
      { status }
    )
  } catch (error) {
    console.error('Error updating status:', error)
    alert('Failed to update status. Please try again.')
  }
}

  async function editTask(task: Task) {
  if (!user) return

  const title = window.prompt('Edit task title:', task.title)

  if (title === null || !title.trim()) return

  try {
    await updateDoc(
      doc(db, 'users', user.uid, 'tasks', task.id),
      { title: title.trim() }
    )
  } catch (error) {
    console.error('Error editing task:', error)
    alert('Failed to edit task. Please try again.')
  }
}

  const total = tasks.length

  const pending = tasks.filter(
    (task) => task.status === 'Pending'
  ).length

  const inProgress = tasks.filter(
    (task) => task.status === 'In Progress'
  ).length

  const completed = tasks.filter(
    (task) => task.status === 'Completed'
  ).length

  const progress =
    total === 0 ? 0 : Math.round((completed / total) * 100)

  const now = new Date()
  const today = `${now.getFullYear()}-${String(
    now.getMonth() + 1
  ).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`

  const overdue = tasks.filter(
    (task) =>
      task.dueDate < today &&
      task.status !== 'Completed'
  )

if (authLoading) {
  return <div>Loading TaskWise...</div>
}

if (!user) {
  return <Auth />
}

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <h1>TaskWise<span>.</span></h1>
          <p>Student Workspace</p>
        </div>

        <nav className="navigation">
          {pages.map((page) => (
            <button
              key={page}
              className={`nav-link ${
                activePage === page ? 'active' : ''
              }`}
              onClick={() => setActivePage(page)}
            >
              {page}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button
  className="logout-btn"
  onClick={() => signOut(auth).catch(() => alert('Logout failed. Try again.'))}
>
  Logout
</button>
          Stay organized. Stay productive.
        </div>
      </aside>

      <main className="main-content">

        {activePage === 'Dashboard' && (
          <>
            <header className="dashboard-header">
              <div>
                <p className="eyebrow">
                  STUDENT PRODUCTIVITY DASHBOARD
                </p>
                <h2>Welcome to TaskWise!</h2>
                <p>Organize your tasks and stay on track.</p>
              </div>

              <div className="avatar">ST</div>
            </header>

            <div className="stats-grid">
              <StatCard
                title="Total Tasks"
                value={total}
                color="#202338"
              />

              <StatCard
                title="Pending Tasks"
                value={pending}
                color="#e9a044"
              />

              <StatCard
                title="In Progress"
                value={inProgress}
                color="#7955df"
              />

              <StatCard
                title="Completed Tasks"
                value={completed}
                color="#27a580"
              />
            </div>

            {overdue.length > 0 && (
              <div className="overdue-alert">
                <div>
                  <h3>⚠ Overdue Tasks</h3>
                  <p>
                    You have {overdue.length} overdue task(s).
                    Please review your deadlines.
                  </p>
                </div>

                <button
                  onClick={() => setActivePage('Deadlines')}
                >
                  View Tasks
                </button>
              </div>
            )}

            <section className="progress-card">
              <h3>Task Progress</h3>
              <p>Keep track of your productivity.</p>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <strong>{progress}% Completed</strong>
            </section>
          </>
        )}

        {activePage === 'My Tasks' && (
          <>
            <header className="dashboard-header">
              <div>
                <p className="eyebrow">TASK MANAGEMENT</p>
                <h2>My Tasks</h2>
                <p>Manage your academic responsibilities.</p>
              </div>
            </header>

            <div className="tasks-layout">
              <TaskForm onAddTask={addTask} />

              <TaskList
                tasks={tasks}
                onDeleteTask={deleteTask}
                onUpdateStatus={updateStatus}
                onEditTask={editTask}
              />
            </div>
          </>
        )}

       {activePage === 'Completed Tasks' && (
  <CompletedTasks tasks={tasks} />
)}

        {activePage === 'Deadlines' && (
  <>
    <header className="dashboard-header">
      <div>
        <p className="eyebrow">DEADLINE MONITORING</p>
        <h2>Deadlines</h2>
        <p>Monitor upcoming and overdue tasks.</p>
      </div>
    </header>

    <Deadlines tasks={tasks} />
  </>
)}
        {activePage === 'Calendar' && (
  <>
    <header className="dashboard-header">
      <div>
        <p className="eyebrow">ACADEMIC SCHEDULE</p>
        <h2>Calendar</h2>
        <p>Track your academic tasks and deadlines.</p>
      </div>
    </header>

    <Calendar tasks={tasks} />
  </>
)}

      </main>
    </div>
  )
}

function StatCard({
  title,
  value,
  color
}: {
  title: string
  value: number
  color: string
}) {
  return (
    <div className="stat-card">
      <p>{title}</p>
      <h2 style={{ color }}>{value}</h2>
    </div>
  )
}

export default App
