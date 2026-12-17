import PropTypes from 'prop-types'

export interface StatBadgeProps {
  label: string
  value: string
  compact?: boolean
}

export default function StatBadge({ label, value, compact = false }: StatBadgeProps) {
  return (
    <div className={`stat-badge${compact ? ' stat-badge--compact' : ''}`}>
      <span className="stat-label">{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

StatBadge.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  compact: PropTypes.bool,
}
