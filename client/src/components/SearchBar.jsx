import React, { useState, useEffect } from 'react';
import useDebounce from '../hooks/useDebounce';

const SearchBar = ({ 
  onSearch, 
  placeholder = 'Search...', 
  initialValue = '', 
  loading = false, 
  className = '' 
}) => {
  const [query, setQuery] = useState(initialValue);
  const debouncedQuery = useDebounce(query, 400);

  // Sync internal state with prop changes
  useEffect(() => {
    setQuery(initialValue);
  }, [initialValue]);

  // Propagate search value back to parent only when debounced value changes
  useEffect(() => {
    if (onSearch) {
      onSearch(debouncedQuery);
    }
  }, [debouncedQuery, onSearch]);

  const handleClear = () => {
    setQuery('');
  };

  // Show loading spinner if parent is loading or search input change is pending debounce
  const isSearching = loading || query !== debouncedQuery;

  return (
    <div className="relative w-full flex items-center h-full">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className={className || "w-full text-textPrimary placeholder-textMuted px-4 py-2 pr-10 text-body focus:outline-none rounded"}
      />
      
      {/* Search Bar Action State Container */}
      <div className="absolute right-3.5 flex items-center gap-2.5 z-10 pointer-events-auto">
        {/* Loading Spinner */}
        {isSearching && (
          <svg className="animate-spin h-5 w-5 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        )}
        
        {/* Clear Button */}
        {query && (
          <button
            type="button"
            onClick={handleClear}
            className="text-textSecondary hover:text-textPrimary transition-colors text-[16px] focus:outline-none p-0.5 leading-none select-none font-bold"
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
