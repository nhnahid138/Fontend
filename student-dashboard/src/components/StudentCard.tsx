import PropTypes from 'prop-types'
import { useStudents } from '../contexts/StudentContext'
import CourseTag from './CourseTag'
import StatBadge from './StatBadge'

export interface StudentCardProps {
  name: string
  id: string
  avatar: string
  gpa: string
  major: string
  credits: number
  courses: { courseName: string; color: string }[]
  isFavorite: boolean
}

export default function StudentCard({ name, id, avatar, gpa, major, credits, courses, isFavorite }: StudentCardProps) {
  const { toggleFavorite: updateFavorite, removeStudent } = useStudents()

  function toggleFavorite() { updateFavorite(id) }

  return (
    <article className="student-card">
      <button className={`favorite-button${isFavorite ? ' favorite-button--active' : ''}`} type="button" onClick={toggleFavorite} aria-pressed={isFavorite}>
        {isFavorite ? '★ Favorited' : '☆ Add favorite'}
      </button>
      <button type="button" className="remove-button" onClick={() => removeStudent(id)} aria-label={`Remove ${name}`}>Remove Student</button>
      <div className="student-card__top">
        <img className="student-avatar" src={avatar} alt={`${name} avatar`} />
        <div><h3>{name}</h3><p className="student-id">ID {id}</p></div>
      </div>
      <p className="student-major">{major}</p>
      <div className="student-stats">
        <StatBadge label="GPA" value={gpa} compact />
        <StatBadge label="Credits" value={String(credits)} compact />
      </div>
      <div className="course-list">{courses.map((course) => <CourseTag key={course.courseName} {...course} />)}</div>
    </article>
  )
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.string.isRequired,
  major: PropTypes.string.isRequired,
  credits: PropTypes.number.isRequired,
  courses: PropTypes.arrayOf(PropTypes.shape({
    courseName: PropTypes.string.isRequired,
    color: PropTypes.string.isRequired,
  }).isRequired).isRequired,
  isFavorite: PropTypes.bool.isRequired,
}
