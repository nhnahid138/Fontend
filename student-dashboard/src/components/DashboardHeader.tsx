import PropTypes from 'prop-types'

export interface DashboardHeaderProps {
  title: string
  tagline: string
}

export default function DashboardHeader({ title, tagline }: DashboardHeaderProps) {
  return (
    <header className="dashboard-header">
      <div><h1>{title}</h1><p>{tagline}</p></div>
      <nav aria-label="Main navigation">
        <a href="#overview">Overview</a>
        <a href="#students">Students</a>
        <a href="#courses">Courses</a>
      </nav>
    </header>
  )
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
}
