/**
 * ============================================================================
 * DISCUSSION DETAIL COMPONENT
 * ============================================================================
 * 
 * Full view of a discussion with all comments and replies.
 * 
 * Features:
 * - Complete discussion content display
 * - Comment thread with nested replies
 * - Reply/comment form
 * - Engagement actions (upvote)
 * 
 * Layout:
 * - Full-width discussion content at top
 * - Comment section below with visual hierarchy for nesting
 */

import React, { useState } from 'react';
import { Discussion, Comment, getTopicConfig } from '../../types';
import { formatRelativeTime, formatDateTime } from '../../utils/helpers';
import CommentThread from '../CommentThread/CommentThread';
import './DiscussionDetail.css';

interface DiscussionDetailProps {
  /** The discussion to display */
  discussion: Discussion;
  /** Comments for this discussion */
  comments: Comment[];
  /** Whether current user owns this discussion */
  isOwner: boolean;
  /** Current user's name for comment attribution */
  currentUserName: string;
  /** Callback to go back to feed */
  onBack: () => void;
  /** Callback when edit is requested */
  onEdit: () => void;
  /** Callback when delete is requested */
  onDelete: () => void;
  /** Callback when upvote is clicked */
  onUpvote: () => void;
  /** Callback when a new comment is added */
  onAddComment: (content: string, parentId: string | null) => void;
  /** Callback when a comment is upvoted */
  onUpvoteComment: (commentId: string) => void;
}

/**
 * DiscussionDetail displays the full discussion with comments
 */
const DiscussionDetail: React.FC<DiscussionDetailProps> = ({
  discussion,
  comments,
  isOwner,
  currentUserName,
  onBack,
  onEdit,
  onDelete,
  onUpvote,
  onAddComment,
  onUpvoteComment,
}) => {
  const [newComment, setNewComment] = useState('');
  const topicConfig = getTopicConfig(discussion.category);

  /**
   * Handle submitting a new top-level comment
   */
  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      onAddComment(newComment.trim(), null);
      setNewComment('');
    }
  };

  /**
   * Organize comments into a tree structure for nested display
   */
  const organizeComments = (): Comment[] => {
    // Get top-level comments (no parent)
    const topLevel = comments.filter(c => c.parentId === null);
    
    // Sort by creation date (oldest first for discussion flow)
    return topLevel.sort((a, b) => 
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );
  };

  /**
   * Get replies for a specific comment
   */
  const getReplies = (parentId: string): Comment[] => {
    return comments
      .filter(c => c.parentId === parentId)
      .sort((a, b) => 
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      );
  };

  const topLevelComments = organizeComments();

  return (
    <div className="discussion-detail">
      {/* Back navigation */}
      <button className="discussion-detail-back" onClick={onBack}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        Back to Discussions
      </button>

      {/* Main discussion content */}
      <article className="discussion-detail-content">
        {/* Header with meta info */}
        <header className="discussion-detail-header">
          <div className="discussion-detail-meta">
            <div className="discussion-detail-author">
              <div className="discussion-detail-avatar">
                {discussion.authorName.charAt(0).toUpperCase()}
              </div>
              <div className="discussion-detail-author-info">
                <span className="discussion-detail-author-name">
                  {discussion.authorName}
                </span>
                <time 
                  className="discussion-detail-time"
                  dateTime={discussion.createdAt.toISOString()}
                  title={formatDateTime(discussion.createdAt)}
                >
                  Posted {formatRelativeTime(discussion.createdAt)}
                </time>
              </div>
            </div>
            
            <div className="discussion-detail-badges">
              <span 
                className="discussion-detail-category"
                style={{ 
                  backgroundColor: `${topicConfig.color}15`,
                  color: topicConfig.color 
                }}
              >
                {topicConfig.label}
              </span>
            </div>
          </div>

          {/* Owner actions */}
          {isOwner && (
            <div className="discussion-detail-actions">
              <button 
                className="discussion-detail-action edit"
                onClick={onEdit}
                title="Edit discussion"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
                Edit
              </button>
              <button 
                className="discussion-detail-action delete"
                onClick={onDelete}
                title="Delete discussion"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="3,6 5,6 21,6" />
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                </svg>
                Delete
              </button>
            </div>
          )}
        </header>

        {/* Title */}
        <h1 className="discussion-detail-title">{discussion.title}</h1>

        {/* Tags */}
        {discussion.tags.length > 0 && (
          <div className="discussion-detail-tags">
            {discussion.tags.map((tag) => (
              <span key={tag} className="discussion-detail-tag">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Content - rendered as HTML */}
        <div 
          className="discussion-detail-body"
          dangerouslySetInnerHTML={{ __html: discussion.content }}
        />

        {/* Engagement bar */}
        <div className="discussion-detail-engagement">
          <button 
            className={`discussion-detail-upvote ${discussion.isUpvoted ? 'is-upvoted' : ''}`}
            onClick={onUpvote}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
            <span>{discussion.upvotes} Upvotes</span>
          </button>
          
          <div className="discussion-detail-stat">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span>{discussion.replyCount} Replies</span>
          </div>
          
          <div className="discussion-detail-stat">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12,6 12,12 16,14" />
            </svg>
            <span>Last active {formatRelativeTime(discussion.lastActiveAt)}</span>
          </div>
        </div>
      </article>

      {/* Comments Section */}
      <section className="discussion-detail-comments">
        <h2 className="discussion-detail-comments-title">
          Comments ({comments.length})
        </h2>

        {/* New comment form */}
        <form className="discussion-detail-comment-form" onSubmit={handleSubmitComment}>
          <div className="discussion-detail-comment-form-avatar">
            {currentUserName.charAt(0).toUpperCase()}
          </div>
          <div className="discussion-detail-comment-form-input-wrapper">
            <textarea
              className="discussion-detail-comment-input"
              placeholder="Add a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              rows={3}
            />
            <button 
              type="submit" 
              className="discussion-detail-comment-submit"
              disabled={!newComment.trim()}
            >
              Post Comment
            </button>
          </div>
        </form>

        {/* Comments list */}
        <div className="discussion-detail-comments-list">
          {topLevelComments.length === 0 ? (
            <div className="discussion-detail-no-comments">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              <p>No comments yet. Be the first to share your thoughts!</p>
            </div>
          ) : (
            topLevelComments.map((comment) => (
              <CommentThread
                key={comment.id}
                comment={comment}
                replies={getReplies(comment.id)}
                allComments={comments}
                currentUserName={currentUserName}
                depth={0}
                onReply={(content, parentId) => onAddComment(content, parentId)}
                onUpvote={onUpvoteComment}
                getReplies={getReplies}
              />
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default DiscussionDetail;
