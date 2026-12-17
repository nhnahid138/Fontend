import { useEffect, useMemo, useState } from 'react'
import DashboardHeader from './components/DashboardHeader'
import StudentCard from './components/StudentCard'
import StatBadge from './components/StatBadge'
import SearchBar from './components/SearchBar'
import SortControls, { type SortOrder } from './components/SortControls'
import './App.css'
import oliviaAvatar from './images/student-olivia.svg'
import phoenixAvatar from './images/student-phoenix.svg'
import lanaAvatar from './images/student-lana.svg'
import demiAvatar from './images/student-demi.svg'

const initialStudents = [
  { name: 'Mr. Maow', id: '2024001', avatar: oliviaAvatar, gpa: '3.92', major: 'Computer Science', credits: 108, courses: [{ courseName: 'Data Structures', color: 'violet' }, { courseName: 'UI Design', color: 'blue' }] },
  { name: 'Mr. Tom', id: '2024018', avatar: phoenixAvatar, gpa: '3.78', major: 'Product Design', credits: 76, courses: [{ courseName: 'Typography', color: 'pink' }, { courseName: 'UX Research', color: 'mint' }] },
  { name: 'Najmul Huda Nahid', id: '2024032', avatar: lanaAvatar, gpa: '3.86', major: 'Business Analytics', credits: 96, courses: [{ courseName: 'Data Analysis', color: 'blue' }, { courseName: 'Statistics', color: 'violet' }] },
  { name: 'Sanjida Tabassum', id: '2024056', avatar: demiAvatar, gpa: '3.67', major: 'Psychology', credits: 48, courses: [{ courseName: 'Cognitive Psychology', color: 'peach' }, { courseName: 'Research Methods', color: 'pink' }] },
]

function App() {
  const [students, setStudents] = useState<typeof initialStudents>([])
  const [isLoading, setIsLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [sortOrder, setSortOrder] = useState<SortOrder>('default')
  const [favoriteIds, setFavoriteIds] = useState<string[]>([])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setStudents(initialStudents)
      setIsLoading(false)
    }, 1500)

    return () => window.clearTimeout(timer)
  }, [])

  const visibleStudents = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    const filteredStudents = students.filter((student) =>
      student.name.toLowerCase().includes(normalizedQuery) ||
      student.major.toLowerCase().includes(normalizedQuery),
    )

    if (sortOrder === 'name') {
      return [...filteredStudents].sort((a, b) => a.name.localeCompare(b.name))
    }
    if (sortOrder === 'gpa') {
      return [...filteredStudents].sort((a, b) => Number(b.gpa) - Number(a.gpa))
    }
    return filteredStudents
  }, [students, query, sortOrder])

  useEffect(() => {
    document.title = `Dashboard — ${visibleStudents.length} ${visibleStudents.length === 1 ? 'Student' : 'Students'}`
  }, [visibleStudents.length])

  function handleFavoriteChange(id: string, isFavorite: boolean) {
    setFavoriteIds((currentIds) => isFavorite
      ? currentIds.includes(id) ? currentIds : [...currentIds, id]
      : currentIds.filter((favoriteId) => favoriteId !== id))
  }

  return (
    <main className="page" id="overview">
      <DashboardHeader title="Student Dashboard" tagline="Overview of student performance and courses" favoriteCount={favoriteIds.length} />

      <section className="dashboard-stats" aria-label="Dashboard statistics">
        <StatBadge label="Total Students" value="128" />
        <StatBadge label="Average GPA" value="3.74" />
        <StatBadge label="Active Courses" value="16" />
      </section>

      <section id="students">
        <div className="section-heading"><h2>Students</h2><p>Student information for the current semester.</p></div>
        <div className="student-controls">
          <SearchBar query={query} onQueryChange={setQuery} />
          <SortControls sortOrder={sortOrder} onSortChange={setSortOrder} />
        </div>
        {isLoading ? <div className="loading-state" role="status"><span className="loading-spinner" />Loading students...</div> : (
          visibleStudents.length > 0 ? <div className="student-grid">
            {visibleStudents.map((student) => <StudentCard key={student.id} {...student} onFavoriteChange={handleFavoriteChange} />)}
          </div> : <p className="empty-state">No students match “{query}”.</p>
        )}
      </section>
    </main>
  )
}

export default App
