/**
 * ============================================================================
 * FILTER BAR COMPONENT
 * ============================================================================
 * 
 * Component for filtering and sorting the discussion feed.
 * 
 * Features:
 * - Sort dropdown (Newest, Most Active, Most Upvoted)
 * - Category filter dropdown
 * - Tag filter pills
 * - Active filter indicators
 * 
 * Layout:
 * - Horizontal bar that sticks below header
 * - Wraps on smaller screens
 */

import React from 'react';
import { TopicCategory, SortOption, TOPIC_CONFIGS, SORT_CONFIGS, DiscussionFilters } from '../../types';
import './FilterBar.css';

interface FilterBarProps {
  /** Current filter state */
  filters: DiscussionFilters;
  /** Current sort option */
  sortBy: SortOption;
  /** Available tags for filtering */
  availableTags: string[];
  /** Total count of discussions matching filters */
  resultCount: number;
  /** Callback when filter changes */
  onFilterChange: (filters: DiscussionFilters) => void;
  /** Callback when sort changes */
  onSortChange: (sort: SortOption) => void;
}

/**
 * FilterBar provides sorting and filtering controls for the discussion feed
 */
const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  sortBy,
  availableTags,
  resultCount,
  onFilterChange,
  onSortChange,
}) => {
  /**
   * Handle category filter change
   */
  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    onFilterChange({
      ...filters,
      category: value === 'all' ? null : value as TopicCategory,
    });
  };

  /**
   * Handle sort option change
   */
  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onSortChange(e.target.value as SortOption);
  };

  /**
   * Toggle a tag in the filter
   */
  const toggleTag = (tag: string) => {
    const newTags = filters.tags.includes(tag)
      ? filters.tags.filter(t => t !== tag)
      : [...filters.tags, tag];
    onFilterChange({ ...filters, tags: newTags });
  };

  /**
   * Clear all filters
   */
  const clearFilters = () => {
    onFilterChange({
      category: null,
      tags: [],
      searchQuery: '',
    });
  };

  // Check if any filters are active
  const hasActiveFilters = filters.category || filters.tags.length > 0 || filters.searchQuery;

  return (
    <div className="filter-bar">
      {/* Main filter controls */}
      <div className="filter-bar-controls">
        {/* Sort dropdown */}
        <div className="filter-bar-group">
          <label htmlFor="sort-select" className="filter-bar-label">
            Sort by
          </label>
          <select
            id="sort-select"
            className="filter-bar-select"
            value={sortBy}
            onChange={handleSortChange}
          >
            {SORT_CONFIGS.map((config) => (
              <option key={config.value} value={config.value}>
                {config.label}
              </option>
            ))}
          </select>
        </div>

        {/* Category filter */}
        <div className="filter-bar-group">
          <label htmlFor="category-select" className="filter-bar-label">
            Category
          </label>
          <select
            id="category-select"
            className="filter-bar-select"
            value={filters.category || 'all'}
            onChange={handleCategoryChange}
          >
            <option value="all">All Categories</option>
            {TOPIC_CONFIGS.map((config) => (
              <option key={config.value} value={config.value}>
                {config.label}
              </option>
            ))}
          </select>
        </div>

        {/* Result count and clear button */}
        <div className="filter-bar-info">
          <span className="filter-bar-count">
            {resultCount} {resultCount === 1 ? 'discussion' : 'discussions'}
          </span>
          {hasActiveFilters && (
            <button className="filter-bar-clear" onClick={clearFilters}>
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Tag filters */}
      {availableTags.length > 0 && (
        <div className="filter-bar-tags">
          <span className="filter-bar-tags-label">Tags:</span>
          <div className="filter-bar-tags-list">
            {availableTags.slice(0, 10).map((tag) => (
              <button
                key={tag}
                className={`filter-bar-tag ${filters.tags.includes(tag) ? 'is-active' : ''}`}
                onClick={() => toggleTag(tag)}
                aria-pressed={filters.tags.includes(tag)}
              >
                #{tag}
              </button>
            ))}
            {availableTags.length > 10 && (
              <span className="filter-bar-tags-more">
                +{availableTags.length - 10} more
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterBar;
