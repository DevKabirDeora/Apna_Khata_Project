import './CustomerSearch.css';

/**
 * CustomerSearch Component (Aditya's Component)
 * Provides real-time search input by name/phone and quick filter pills (All, You Will Get, You Will Give).
 */
function CustomerSearch({ searchTerm, onSearchChange, activeFilter, onFilterChange, totalCount }) {
  return (
    <div className="customer-search-bar-wrap">
      <input
        type="text"
        className="search-input-field"
        placeholder="🔍 Search customer by name or phone..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <div className="search-filter-pills">
        <button
          type="button"
          className={`pill-btn ${activeFilter === 'all' ? 'active' : ''}`}
          onClick={() => onFilterChange('all')}
        >
          All ({totalCount})
        </button>
        <button
          type="button"
          className={`pill-btn ${activeFilter === 'gets' ? 'active' : ''}`}
          onClick={() => onFilterChange('gets')}
        >
          ↑ You Will Get (उधार)
        </button>
        <button
          type="button"
          className={`pill-btn ${activeFilter === 'gives' ? 'active' : ''}`}
          onClick={() => onFilterChange('gives')}
        >
          ↓ You Will Give (जमा)
        </button>
      </div>
    </div>
  );
}

export default CustomerSearch;
