/**
 * DiscussionDetail Component
 * 
 * Displays a single discussion thread with all its details and replies.
 * 
 * Features:
 * - Full discussion content display
 * - Nested reply system with visual hierarchy
 * - Reply to discussion or to specific comments
 * - Edit/delete actions for discussion owner
 * - Engagement metrics
 * - Clear visual indentation for nested replies
 * 
 * Layout: Content-focused design with clear typography hierarchy
 */

import React, { useState } from 'react';
import { Discussion, Reply } from '../types';
import './DiscussionDetail.css';

interface DiscussionDetailProps {
  discussion: Discussion;
  onBack: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onAddReply: (discussionId: string, content: string, parentId: string | null) => void;
}

const DiscussionDetail: React.FC<DiscussionDetailProps> = ({
  discussion,
  onBack,
  onEdit,
  onDelete,
  onAddReply
}) => {
  const [replyContent, setReplyContent] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);

  /**
   * Format timestamp to readable format
   */
  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  /**
   * Handle reply submission
   */
  const handleSubmitReply = (parentId: string | null) => {
    if (!replyContent.trim()) {
      alert('Please enter a reply');
      return;
    }

    onAddReply(discussion.id, replyContent, parentId);
    setReplyContent('');
    setReplyingTo(null);
  };

  /**
   * Get replies for a specific parent (or top-level if parentId is null)
   */
  const getRepliesForParent = (parentId: string | null): Reply[] => {
    return discussion.replies.filter(reply => reply.parentId === parentId);
  };

  /**
   * Render a single reply with nested children
   */
  const renderReply = (reply: Reply, depth: number = 0): React.ReactNode => {
    const childReplies = getRepliesForParent(reply.id);
    const isReplying = replyingTo === reply.id;

    return (
      <div key={reply.id} className="reply-container" style={{ marginLeft: `${depth * 24}px` }}>
        <div className="reply-card">
          <div className="reply-header">
            <div className="reply-meta">
              <span className="reply-author">{reply.author}</span>
              <span className="reply-time">{formatDate(reply.timestamp)}</span>
            </div>
            <div className="reply-stats">
              <span className="reply-upvotes">⬆️ {reply.upvotes}</span>
            </div>
          </div>

          <p className="reply-content">{reply.content}</p>

          <div className="reply-actions">
            <button
              className="reply-action-btn"
              onClick={() => setReplyingTo(isReplying ? null : reply.id)}
            >
              💬 Reply
            </button>
          </div>

          {/* Reply input for this comment */}
          {isReplying && (
            <div className="reply-input-section">
              <textarea
                className="reply-input"
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                placeholder={`Reply to ${reply.author}...`}
                rows={3}
              />
              <div className="reply-input-actions">
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setReplyingTo(null);
                    setReplyContent('');
                  }}
                >
                  Cancel
                </button>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => handleSubmitReply(reply.id)}
                >
                  Submit Reply
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Render nested replies */}
        {childReplies.length > 0 && (
          <div className="nested-replies">
            {childReplies.map(childReply => renderReply(childReply, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  const topLevelReplies = getRepliesForParent(null);
  const isReplyingToDiscussion = replyingTo === 'discussion';

  return (
    <div className="discussion-detail">
      {/* Back Button */}
      <button className="back-btn" onClick={onBack}>
        ← Back to Discussions
      </button>

      {/* Discussion Content */}
      <article className="discussion-content">
        {/* Header */}
        <header className="discussion-detail-header">
          <div className="discussion-detail-meta">
            <span className="discussion-detail-category">{discussion.category}</span>
            <span className="discussion-detail-author">by {discussion.author}</span>
            <span className="discussion-detail-time">{formatDate(discussion.timestamp)}</span>
          </div>
          <div className="discussion-detail-actions">
            <button className="action-btn" onClick={onEdit} title="Edit">
              ✏️ Edit
            </button>
            <button className="action-btn" onClick={onDelete} title="Delete">
              🗑️ Delete
            </button>
          </div>
        </header>

        {/* Title */}
        <h1 className="discussion-detail-title">{discussion.title}</h1>

        {/* Tags */}
        <div className="discussion-detail-tags">
          {discussion.tags.map(tag => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>

        {/* Description */}
        <div className="discussion-detail-description">
          {discussion.description}
        </div>

        {/* Engagement Stats */}
        <div className="discussion-detail-stats">
          <div className="stat-item">
            <span className="stat-icon">💬</span>
            <span className="stat-text">{discussion.replies.length} replies</span>
          </div>
          <div className="stat-item">
            <span className="stat-icon">👁️</span>
            <span className="stat-text">{discussion.views} views</span>
          </div>
          <div className="stat-item">
            <span className="stat-icon">⬆️</span>
            <span className="stat-text">{discussion.upvotes} upvotes</span>
          </div>
          <div className="stat-item">
            <span className="stat-icon">🕒</span>
            <span className="stat-text">Last active {formatDate(discussion.lastActiveTime)}</span>
          </div>
        </div>
      </article>

      {/* Reply Section */}
      <section className="replies-section">
        <div className="replies-header">
          <h2 className="replies-title">
            💬 {discussion.replies.length} {discussion.replies.length === 1 ? 'Reply' : 'Replies'}
          </h2>
          <button
            className="btn btn-primary"
            onClick={() => setReplyingTo(isReplyingToDiscussion ? null : 'discussion')}
          >
            {isReplyingToDiscussion ? 'Cancel' : '+ Add Reply'}
          </button>
        </div>

        {/* Main reply input */}
        {isReplyingToDiscussion && (
          <div className="main-reply-input">
            <textarea
              className="reply-input"
              value={replyContent}
              onChange={(e) => setReplyContent(e.target.value)}
              placeholder="Share your thoughts and insights..."
              rows={5}
            />
            <div className="reply-input-actions">
              <button
                className="btn btn-secondary"
                onClick={() => {
                  setReplyingTo(null);
                  setReplyContent('');
                }}
              >
                Cancel
              </button>
              <button
                className="btn btn-primary"
                onClick={() => handleSubmitReply(null)}
              >
                Submit Reply
              </button>
            </div>
          </div>
        )}

        {/* Display all replies */}
        {discussion.replies.length === 0 ? (
          <div className="no-replies">
            <p>No replies yet. Be the first to share your thoughts!</p>
          </div>
        ) : (
          <div className="replies-list">
            {topLevelReplies.map(reply => renderReply(reply, 0))}
          </div>
        )}
      </section>
    </div>
  );
};

export default DiscussionDetail;
