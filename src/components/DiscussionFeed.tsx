/**
 * DiscussionFeed Component
 * 
 * Displays a list of discussion threads with filtering and sorting capabilities.
 * 
 * Features:
 * - Filter by category and tags
 * - Sort by newest, most active, or most upvoted
 * - Display engagement metrics (replies, views, upvotes)
 * - Click to view discussion details
 * - Edit/delete actions for discussion owners
 * 
 * Layout: Clean card-based design with clear information hierarchy
 */

import React from 'react';
import { Discussion, FilterCriteria, SortOption, TopicCategory } from '../types';
import { getAllTags } from '../mockData';
import './DiscussionFeed.css';

interface DiscussionFeedProps {
  discussions: Discussion[];
  filterCriteria: FilterCriteria;
  onFilterChange: (criteria: FilterCriteria) => void;
  onViewDiscussion: (id: string) => void;
  onEditDiscussion: (id: string) => void;
  onDeleteDiscussion: (id: string) => void;
}

const DiscussionFeed: React.FC<DiscussionFeedProps> = ({
  discussions,
  filterCriteria,
  onFilterChange,
  onViewDiscussion,
  onEditDiscussion,
  onDeleteDiscussion
}) => {
  const allTags = getAllTags(discussions);
  const categories: (TopicCategory | 'All')[] = ['All', 'Technology', 'Science', 'Business', 'Design', 'Health', 'Education', 'General'];

  /**
   * Apply filters and sorting to discussions
   */
  const getFilteredAndSortedDiscussions = (): Discussion[] => {
    let filtered = [...discussions];

    // Filter by category
    if (filterCriteria.category !== 'All') {
      filtered = filtered.filter(d => d.category === filterCriteria.category);
    }

    // Filter by tags (if any tags selected, discussion must have at least one matching tag)
    if (filterCriteria.tags.length > 0) {
      filtered = filtered.filter(d => 
        d.tags.some(tag => filterCriteria.tags.includes(tag))
      );
    }

    // Sort discussions
    filtered.sort((a, b) => {
      switch (filterCriteria.sortBy) {
        case 'newest':
          return b.timestamp.getTime() - a.timestamp.getTime();
        case 'mostActive':
          return b.lastActiveTime.getTime() - a.lastActiveTime.getTime();
        case 'mostUpvoted':
          return b.upvotes - a.upvotes;
        default:
          return 0;
      }
    });

    return filtered;
  };

  const filteredDiscussions = getFilteredAndSortedDiscussions();

  /**
   * Format timestamp to relative time
   */
  const formatRelativeTime = (date: Date): string => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor(diff / (1000 * 60));

    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    return 'Just now';
  };

  /**
   * Toggle tag selection
   */
  const toggleTag = (tag: string) => {
    const newTags = filterCriteria.tags.includes(tag)
      ? filterCriteria.tags.filter(t => t !== tag)
      : [...filterCriteria.tags, tag];
    
    onFilterChange({ ...filterCriteria, tags: newTags });
  };

  return (
    <div className="discussion-feed">
      {/* Filter and Sort Controls */}
      <div className="feed-controls">
        <div className="controls-section">
          <h3 className="controls-title">Filters</h3>
          
          {/* Category Filter */}
          <div className="filter-group">
            <label className="filter-label">Category</label>
            <select 
              className="filter-select"
              value={filterCriteria.category}
              onChange={(e) => onFilterChange({ 
                ...filterCriteria, 
                category: e.target.value as TopicCategory | 'All' 
              })}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Tag Filter */}
          <div className="filter-group">
            <label className="filter-label">Tags</label>
            <div className="tag-filter-list">
              {allTags.map(tag => (
                <button
                  key={tag}
                  className={`tag-filter-btn ${filterCriteria.tags.includes(tag) ? 'active' : ''}`}
                  onClick={() => toggleTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Sort Options */}
          <div className="filter-group">
            <label className="filter-label">Sort By</label>
            <div className="sort-options">
              <button
                className={`sort-btn ${filterCriteria.sortBy === 'newest' ? 'active' : ''}`}
                onClick={() => onFilterChange({ ...filterCriteria, sortBy: 'newest' })}
              >
                🆕 Newest
              </button>
              <button
                className={`sort-btn ${filterCriteria.sortBy === 'mostActive' ? 'active' : ''}`}
                onClick={() => onFilterChange({ ...filterCriteria, sortBy: 'mostActive' })}
              >
                🔥 Most Active
              </button>
              <button
                className={`sort-btn ${filterCriteria.sortBy === 'mostUpvoted' ? 'active' : ''}`}
                onClick={() => onFilterChange({ ...filterCriteria, sortBy: 'mostUpvoted' })}
              >
                ⭐ Most Upvoted
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Discussion List */}
      <div className="discussions-container">
        <div className="discussions-header">
          <h2 className="discussions-title">
            {filteredDiscussions.length} Discussion{filteredDiscussions.length !== 1 ? 's' : ''}
          </h2>
        </div>

        {filteredDiscussions.length === 0 ? (
          <div className="empty-state">
            <p>No discussions found matching your criteria.</p>
            <p>Try adjusting your filters or create a new discussion!</p>
          </div>
        ) : (
          <div className="discussions-list">
            {filteredDiscussions.map(discussion => (
              <div key={discussion.id} className="discussion-card">
                {/* Discussion Header */}
                <div className="discussion-header">
                  <div className="discussion-meta">
                    <span className="discussion-category">{discussion.category}</span>
                    <span className="discussion-author">by {discussion.author}</span>
                    <span className="discussion-time">{formatRelativeTime(discussion.timestamp)}</span>
                  </div>
                  <div className="discussion-actions">
                    <button 
                      className="action-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditDiscussion(discussion.id);
                      }}
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button 
                      className="action-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteDiscussion(discussion.id);
                      }}
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </div>
                </div>

                {/* Discussion Title */}
                <h3 
                  className="discussion-title"
                  onClick={() => onViewDiscussion(discussion.id)}
                >
                  {discussion.title}
                </h3>

                {/* Discussion Description Preview */}
                <p className="discussion-description">
                  {discussion.description.substring(0, 200)}
                  {discussion.description.length > 200 && '...'}
                </p>

                {/* Tags */}
                <div className="discussion-tags">
                  {discussion.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>

                {/* Engagement Metrics */}
                <div className="discussion-stats">
                  <div className="stat">
                    <span className="stat-icon">💬</span>
                    <span className="stat-value">{discussion.replies.length}</span>
                    <span className="stat-label">Replies</span>
                  </div>
                  <div className="stat">
                    <span className="stat-icon">👁️</span>
                    <span className="stat-value">{discussion.views}</span>
                    <span className="stat-label">Views</span>
                  </div>
                  <div className="stat">
                    <span className="stat-icon">⬆️</span>
                    <span className="stat-value">{discussion.upvotes}</span>
                    <span className="stat-label">Upvotes</span>
                  </div>
                  <div className="stat">
                    <span className="stat-icon">🕒</span>
                    <span className="stat-value">{formatRelativeTime(discussion.lastActiveTime)}</span>
                    <span className="stat-label">Last Active</span>
                  </div>
                </div>

                {/* Popular Badge */}
                {discussion.upvotes > 20 && (
                  <div className="popular-badge">🔥 Popular Discussion</div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DiscussionFeed;
