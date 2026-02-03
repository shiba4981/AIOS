import { useState } from 'react';

export default function PortfolioFilters({ 
  categories, 
  technologies, 
  selectedCategory, 
  selectedTech,
  searchTerm,
  sortBy,
  onCategoryChange, 
  onTechChange,
  onSearchChange,
  onSortChange,
  onClearFilters 
}) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const sortOptions = [
    { value: 'featured', label: 'Featured First' },
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'title', label: 'Title A-Z' },
    { value: 'client', label: 'Client A-Z' }
  ];

  const hasActiveFilters = selectedCategory !== 'All' || selectedTech || searchTerm || sortBy !== 'featured';

  return (
    <div className="portfolio-filters-container">
      {/* Main Filter Bar */}
      <div className="portfolio-filters-main">
        {/* Search Bar */}
        <div className="search-container">
          <div className="search-input-wrapper">
            <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
            <input
              type="text"
              placeholder="Search projects, clients, technologies..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="search-input"
            />
            {searchTerm && (
              <button 
                className="search-clear"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Category Filters */}
        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Advanced Filters Toggle */}
        <button 
          className={`advanced-toggle ${showAdvanced ? 'active' : ''}`}
          onClick={() => setShowAdvanced(!showAdvanced)}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46"></polygon>
          </svg>
          Advanced Filters
        </button>
      </div>

      {/* Advanced Filters Panel */}
      {showAdvanced && (
        <div className="portfolio-filters-advanced">
          <div className="filters-row">
            {/* Technology Filter */}
            <div className="filter-group">
              <label>Technology</label>
              <select 
                value={selectedTech || ''} 
                onChange={(e) => onTechChange(e.target.value || null)}
                className="filter-select"
              >
                <option value="">All Technologies</option>
                {technologies.map(tech => (
                  <option key={tech} value={tech}>{tech}</option>
                ))}
              </select>
            </div>

            {/* Sort Filter */}
            <div className="filter-group">
              <label>Sort By</label>
              <select 
                value={sortBy} 
                onChange={(e) => onSortChange(e.target.value)}
                className="filter-select"
              >
                {sortOptions.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>

            {/* Clear Filters */}
            {hasActiveFilters && (
              <div className="filter-group">
                <label>&nbsp;</label>
                <button 
                  className="clear-filters-btn"
                  onClick={onClearFilters}
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>

          {/* Active Filters Display */}
          {hasActiveFilters && (
            <div className="active-filters">
              <span className="active-filters-label">Active Filters:</span>
              <div className="active-filters-list">
                {selectedCategory !== 'All' && (
                  <span className="active-filter">
                    Category: {selectedCategory}
                    <button onClick={() => onCategoryChange('All')} className="filter-remove">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                      </svg>
                    </button>
                  </span>
                )}
                {selectedTech && (
                  <span className="active-filter">
                    Technology: {selectedTech}
                    <button onClick={() => onTechChange(null)} className="filter-remove">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                      </svg>
                    </button>
                  </span>
                )}
                {searchTerm && (
                  <span className="active-filter">
                    Search: "{searchTerm}"
                    <button onClick={() => onSearchChange('')} className="filter-remove">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                      </svg>
                    </button>
                  </span>
                )}
                {sortBy !== 'featured' && (
                  <span className="active-filter">
                    Sort: {sortOptions.find(opt => opt.value === sortBy)?.label}
                    <button onClick={() => onSortChange('featured')} className="filter-remove">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                      </svg>
                    </button>
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Results Count */}
      <div className="filters-results-info">
        <span className="results-count">
          {/* This will be populated by the parent component */}
        </span>
      </div>
    </div>
  );
}
