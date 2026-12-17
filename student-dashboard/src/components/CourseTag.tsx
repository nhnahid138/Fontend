import PropTypes from 'prop-types'

export interface CourseTagProps {
  courseName: string
  color: string
}

export default function CourseTag({ courseName, color }: CourseTagProps) {
  return <span className={`course-tag course-tag--${color}`}>{courseName}</span>
}

CourseTag.propTypes = {
  courseName: PropTypes.string.isRequired,
  color: PropTypes.oneOf(['violet', 'blue', 'mint', 'peach', 'pink']).isRequired,
}
