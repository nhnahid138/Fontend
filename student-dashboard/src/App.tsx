import { useEffect, useMemo, useState } from 'react'
import DashboardHeader from './components/DashboardHeader'
import StudentCard from './components/StudentCard'
import StatBadge from './components/StatBadge'
import SearchBar from './components/SearchBar'
import SortControls from './components/SortControls'
import AddStudentForm from './components/AddStudentForm'
import { useStudents } from './contexts/StudentContext'
import './App.css'

function App() {
  const { students, query, sortOrder, favoriteIds } = useStudents()
  const [isLoading, setIsLoading] = useState(true)
  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1500)
    return () => window.clearTimeout(timer)
  }, [])
  const visibleStudents = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    const filtered = students.filter((student) => student.name.toLowerCase().includes(normalizedQuery) || student.major.toLowerCase().includes(normalizedQuery))
    if (sortOrder === 'name') return [...filtered].sort((a, b) => a.name.localeCompare(b.name))
    if (sortOrder === 'gpa') return [...filtered].sort((a, b) => Number(b.gpa) - Number(a.gpa))
    return filtered
  }, [students, query, sortOrder])
  useEffect(() => { document.title = `Dashboard — ${visibleStudents.length} ${visibleStudents.length === 1 ? 'Student' : 'Students'}` }, [visibleStudents.length])
  return <main className="page" id="overview">
    <DashboardHeader title="Student Dashboard" tagline="Overview of student performance and courses" />
    <section className="dashboard-stats" aria-label="Dashboard statistics">
      <StatBadge label="Total Students" value={String(students.length)} />
      <StatBadge label="Average GPA" value={(students.reduce((sum, student) => sum + Number(student.gpa), 0) / (students.length || 1)).toFixed(2)} />
      <StatBadge label="Active Courses" value={String(students.reduce((sum, student) => sum + student.courses.length, 0))} />
    </section>
    <AddStudentForm />
    <section id="students">
      <div className="section-heading"><h2>Students</h2><p>Student information for the current semester.</p></div>
      <div className="student-controls"><SearchBar /><SortControls /></div>
      {isLoading ? <div className="loading-state" role="status"><span className="loading-spinner" />Loading students...</div> : visibleStudents.length > 0 ? <div className="student-grid">{visibleStudents.map((student) => <StudentCard key={student.id} {...student} isFavorite={favoriteIds.includes(student.id)} />)}</div> : <p className="empty-state">No students match “{query}”.</p>}
    </section>
  </main>
}
export default App
