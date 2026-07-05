import { FaMagnifyingGlass } from 'react-icons/fa6'

function SearchBar({ value, onChange }) {
  return (
    <label className="search-bar">
      <FaMagnifyingGlass className="search-icon" />
      <input
        type="text"
        placeholder="Search by title..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search expenses by title"
      />
    </label>
  )
}

export default SearchBar
