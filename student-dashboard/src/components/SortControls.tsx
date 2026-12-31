import { useStudents } from '../contexts/StudentContext'

export type SortOrder = 'default' | 'name' | 'gpa'

export default function SortControls() {
  const { sortOrder, setSortOrder: onSortChange } = useStudents()
  return (
    <div className="sort-controls" aria-label="Sort students">
      <span>Sort:</span>
      <button className={sortOrder === 'default' ? 'selected' : ''} onClick={() => onSortChange('default')}>Default</button>
      <button className={sortOrder === 'name' ? 'selected' : ''} onClick={() => onSortChange('name')}>Name (A–Z)</button>
      <button className={sortOrder === 'gpa' ? 'selected' : ''} onClick={() => onSortChange('gpa')}>GPA (High–Low)</button>
    </div>
  )
}
