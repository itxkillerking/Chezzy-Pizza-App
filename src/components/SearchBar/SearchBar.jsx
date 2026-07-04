import { FiSearch } from 'react-icons/fi';
import './SearchBar.css';

// Controlled search input — filters pizzas by name
function SearchBar({ searchQuery, onSearchChange }) {
  return (
    <div className="search-bar">
      <FiSearch className="search-icon" />
      <input
        type="text"
        placeholder="Search pizzas..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        className="search-input"
      />
    </div>
  );
}

export default SearchBar;
