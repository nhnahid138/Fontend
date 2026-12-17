import PropTypes from 'prop-types'

export interface DashboardHeaderProps {
  title: string
  tagline: string
  favoriteCount: number
}

export default function DashboardHeader({ title, tagline, favoriteCount }: DashboardHeaderProps) {
  return (
    <header className="dashboard-header">
      <div><h1>{title}</h1><p>{tagline}</p></div>
      <nav aria-label="Main navigation">
        <a href="#overview">Overview</a>
        <a href="#students">Students</a>
        <a href="#courses">Courses</a>
      </nav>
      <p className="favorite-count">Favorites: <strong>{favoriteCount}</strong></p>
    </header>
  )
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  favoriteCount: PropTypes.number.isRequired,
}
