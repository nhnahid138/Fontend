import DashboardHeader from './components/DashboardHeader'
import StudentCard from './components/StudentCard'
import StatBadge from './components/StatBadge'
import './App.css'
import oliviaAvatar from './images/student-olivia.svg'
import phoenixAvatar from './images/student-phoenix.svg'
import lanaAvatar from './images/student-lana.svg'
import demiAvatar from './images/student-demi.svg'

const students = [
  { name: 'Mr. Maow', id: '2024001', avatar: oliviaAvatar, gpa: '3.92', major: 'Computer Science', credits: 108, courses: [{ courseName: 'Data Structures', color: 'violet' }, { courseName: 'UI Design', color: 'blue' }] },
  { name: 'Mr. Tom', id: '2024018', avatar: phoenixAvatar, gpa: '3.78', major: 'Product Design', credits: 76, courses: [{ courseName: 'Typography', color: 'pink' }, { courseName: 'UX Research', color: 'mint' }] },
  { name: 'Najmul Huda Nahid', id: '2024032', avatar: lanaAvatar, gpa: '3.86', major: 'Business Analytics', credits: 96, courses: [{ courseName: 'Data Analysis', color: 'blue' }, { courseName: 'Statistics', color: 'violet' }] },
  { name: 'Sanjida Tabassum', id: '2024056', avatar: demiAvatar, gpa: '3.67', major: 'Psychology', credits: 48, courses: [{ courseName: 'Cognitive Psychology', color: 'peach' }, { courseName: 'Research Methods', color: 'pink' }] },
]

function App() {
  return (
    <main className="page" id="overview">
      <DashboardHeader title="Student Dashboard" tagline="Overview of student performance and courses" />

      <section className="dashboard-stats" aria-label="Dashboard statistics">
        <StatBadge label="Total Students" value="128" />
        <StatBadge label="Average GPA" value="3.74" />
        <StatBadge label="Active Courses" value="16" />
      </section>

      <section id="students">
        <div className="section-heading"><h2>Students</h2><p>Student information for the current semester.</p></div>
        <div className="student-grid">
          {students.map((student) => <StudentCard key={student.id} {...student} />)}
        </div>
      </section>
    </main>
  )
}

export default App
