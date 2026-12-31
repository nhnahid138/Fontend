import { useStudents } from '../contexts/StudentContext'

export default function SearchBar() {
  const { query, setQuery } = useStudents()
  return (
    <label className="search-bar">
      <span>Search students</span>
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search by name or major"
      />
    </label>
  )
}
