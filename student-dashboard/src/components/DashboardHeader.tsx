import { useTheme } from '../contexts/ThemeContext'
import { useStudents } from '../contexts/StudentContext'

export interface DashboardHeaderProps {
  title: string
  tagline: string
}

export default function DashboardHeader({ title, tagline }: DashboardHeaderProps) {
  const { theme, toggleTheme } = useTheme()
  const { favoriteIds } = useStudents()
  return (
    <header className="dashboard-header">
      <div><h1>{title}</h1><p>{tagline}</p></div>
      <nav aria-label="Main navigation">
        <a href="#overview">Overview</a>
        <a href="#students">Students</a>
        <a href="#courses">Courses</a>
      </nav>
      <p className="favorite-count">Favorites: <strong>{favoriteIds.length}</strong></p>
      <button type="button" className="theme-toggle" onClick={toggleTheme}>{theme === 'light' ? '🌙 Dark' : '☀️ Light'}</button>
    </header>
  )
}
