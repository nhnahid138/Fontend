import PropTypes from 'prop-types'

export type SortOrder = 'default' | 'name' | 'gpa'

export interface SortControlsProps {
  sortOrder: SortOrder
  onSortChange: (sortOrder: SortOrder) => void
}

export default function SortControls({ sortOrder, onSortChange }: SortControlsProps) {
  return (
    <div className="sort-controls" aria-label="Sort students">
      <span>Sort:</span>
      <button className={sortOrder === 'default' ? 'selected' : ''} onClick={() => onSortChange('default')}>Default</button>
      <button className={sortOrder === 'name' ? 'selected' : ''} onClick={() => onSortChange('name')}>Name (A–Z)</button>
      <button className={sortOrder === 'gpa' ? 'selected' : ''} onClick={() => onSortChange('gpa')}>GPA (High–Low)</button>
    </div>
  )
}

SortControls.propTypes = {
  sortOrder: PropTypes.oneOf(['default', 'name', 'gpa']).isRequired,
  onSortChange: PropTypes.func.isRequired,
}
