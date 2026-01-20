/**
 * ============================================================================
 * DISCUSSION CARD COMPONENT
 * ============================================================================
 * 
 * Card component for displaying a discussion preview in the feed.
 * 
 * Layout Structure:
 * - Main container with hover effects
 * - Header: Author info, timestamp, category badge
 * - Body: Title, content excerpt
 * - Footer: Tags, engagement metrics, actions
 * 
 * Visual Hierarchy:
 * - Title is most prominent (larger, bolder)
 * - Category badge uses color coding
 * - Engagement metrics use subtle styling
 * - Actions appear on hover for clean default state
 */

import React from 'react';
import { Discussion, getTopicConfig } from '../../types';
import { formatRelativeTime, createExcerpt, isPopular, isRecentlyActive } from '../../utils/helpers';
import './DiscussionCard.css';

interface DiscussionCardProps {
  /** The discussion data to display */
  discussion: Discussion;
  /** Whether this card belongs to the current user (enables edit/delete) */
  isOwner: boolean;
  /** Callback when card is clicked to view full discussion */
  onClick: () => void;
  /** Callback when edit button is clicked */
  onEdit: () => void;
  /** Callback when delete button is clicked */
  onDelete: () => void;
  /** Callback when upvote button is clicked */
  onUpvote: () => void;
}

/**
 * DiscussionCard displays a preview of a discussion thread
 * with engagement metrics and action buttons
 */
const DiscussionCard: React.FC<DiscussionCardProps> = ({
  discussion,
  isOwner,
  onClick,
  onEdit,
  onDelete,
  onUpvote,
}) => {
  // Get topic configuration for color and label
  const topicConfig = getTopicConfig(discussion.category);
  
  // Create text excerpt from HTML content
  const excerpt = createExcerpt(discussion.content, 180);
  
  // Check if discussion qualifies for badges
  const showPopularBadge = isPopular(discussion.upvotes, discussion.replyCount);
  const showActiveBadge = isRecentlyActive(discussion.lastActiveAt);

  /**
   * Handle click on action buttons
   * Stops propagation to prevent card click
   */
  const handleActionClick = (e: React.MouseEvent, action: () => void) => {
    e.stopPropagation();
    action();
  };

  return (
    <article 
      className="discussion-card"
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`View discussion: ${discussion.title}`}
    >
      {/* Card Header: Author, timestamp, category */}
      <header className="discussion-card-header">
        <div className="discussion-card-meta">
          {/* Author avatar and name */}
          <div className="discussion-card-author">
            <div className="discussion-card-avatar">
              {discussion.authorName.charAt(0).toUpperCase()}
            </div>
            <span className="discussion-card-author-name">
              {discussion.authorName}
            </span>
          </div>
          
          {/* Timestamp */}
          <span className="discussion-card-dot">•</span>
          <time 
            className="discussion-card-time"
            dateTime={discussion.createdAt.toISOString()}
            title={discussion.createdAt.toLocaleString()}
          >
            {formatRelativeTime(discussion.createdAt)}
          </time>
        </div>
        
        {/* Category badge and status indicators */}
        <div className="discussion-card-badges">
          {showPopularBadge && (
            <span className="discussion-card-badge discussion-card-badge-popular">
              🔥 Popular
            </span>
          )}
          {showActiveBadge && (
            <span className="discussion-card-badge discussion-card-badge-active">
              ⚡ Active
            </span>
          )}
          <span 
            className="discussion-card-category"
            style={{ 
              backgroundColor: `${topicConfig.color}15`,
              color: topicConfig.color 
            }}
          >
            {topicConfig.label}
          </span>
        </div>
      </header>

      {/* Card Body: Title and excerpt */}
      <div className="discussion-card-body">
        <h3 className="discussion-card-title">{discussion.title}</h3>
        <p className="discussion-card-excerpt">{excerpt}</p>
      </div>

      {/* Tags */}
      {discussion.tags.length > 0 && (
        <div className="discussion-card-tags">
          {discussion.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="discussion-card-tag">
              #{tag}
            </span>
          ))}
          {discussion.tags.length > 4 && (
            <span className="discussion-card-tag-more">
              +{discussion.tags.length - 4} more
            </span>
          )}
        </div>
      )}

      {/* Card Footer: Engagement metrics and actions */}
      <footer className="discussion-card-footer">
        {/* Engagement metrics */}
        <div className="discussion-card-stats">
          {/* Upvotes */}
          <button 
            className={`discussion-card-stat discussion-card-upvote ${discussion.isUpvoted ? 'is-upvoted' : ''}`}
            onClick={(e) => handleActionClick(e, onUpvote)}
            aria-label={`${discussion.upvotes} upvotes${discussion.isUpvoted ? ', you upvoted' : ''}`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
            <span>{discussion.upvotes}</span>
          </button>
          
          {/* Reply count */}
          <div className="discussion-card-stat" title={`${discussion.replyCount} replies`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span>{discussion.replyCount}</span>
          </div>
          
          {/* Last activity */}
          <div className="discussion-card-stat discussion-card-activity" title="Last activity">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12,6 12,12 16,14" />
            </svg>
            <span>{formatRelativeTime(discussion.lastActiveAt)}</span>
          </div>
        </div>

        {/* Owner actions (edit/delete) */}
        {isOwner && (
          <div className="discussion-card-actions">
            <button
              className="discussion-card-action discussion-card-action-edit"
              onClick={(e) => handleActionClick(e, onEdit)}
              aria-label="Edit discussion"
              title="Edit"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
            </button>
            <button
              className="discussion-card-action discussion-card-action-delete"
              onClick={(e) => handleActionClick(e, onDelete)}
              aria-label="Delete discussion"
              title="Delete"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="3,6 5,6 21,6" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
            </button>
          </div>
        )}
      </footer>
    </article>
  );
};

export default DiscussionCard;
