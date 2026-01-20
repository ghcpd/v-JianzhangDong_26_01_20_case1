/**
 * ============================================================================
 * COMMENT THREAD COMPONENT
 * ============================================================================
 * 
 * Recursive component for displaying comments with nested replies.
 * 
 * Features:
 * - Displays comment content with author info
 * - Reply functionality inline
 * - Upvote interaction
 * - Visual indentation for reply depth
 * 
 * Nesting Rules:
 * - Each depth level adds left indentation
 * - Maximum visual depth of 4 levels to prevent extreme nesting
 * - Reply button available at all levels
 */

import React, { useState } from 'react';
import { Comment } from '../../types';
import { formatRelativeTime } from '../../utils/helpers';
import './CommentThread.css';

interface CommentThreadProps {
  /** The comment to display */
  comment: Comment;
  /** Direct replies to this comment */
  replies: Comment[];
  /** All comments for recursive lookup */
  allComments: Comment[];
  /** Current user's name for reply attribution */
  currentUserName: string;
  /** Current nesting depth (0 = top level) */
  depth: number;
  /** Callback when reply is submitted */
  onReply: (content: string, parentId: string) => void;
  /** Callback when upvote is clicked */
  onUpvote: (commentId: string) => void;
  /** Function to get replies for a comment */
  getReplies: (parentId: string) => Comment[];
}

// Maximum visual depth for nested replies
const MAX_DEPTH = 4;

/**
 * CommentThread displays a comment and its nested replies recursively
 */
const CommentThread: React.FC<CommentThreadProps> = ({
  comment,
  replies,
  allComments,
  currentUserName,
  depth,
  onReply,
  onUpvote,
  getReplies,
}) => {
  const [isReplying, setIsReplying] = useState(false);
  const [replyContent, setReplyContent] = useState('');
  const [isCollapsed, setIsCollapsed] = useState(false);

  /**
   * Handle submitting a reply
   */
  const handleSubmitReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (replyContent.trim()) {
      onReply(replyContent.trim(), comment.id);
      setReplyContent('');
      setIsReplying(false);
    }
  };

  /**
   * Cancel reply and clear input
   */
  const handleCancelReply = () => {
    setReplyContent('');
    setIsReplying(false);
  };

  // Calculate indentation based on depth (capped at MAX_DEPTH)
  const visualDepth = Math.min(depth, MAX_DEPTH);
  const indentStyle = {
    marginLeft: visualDepth > 0 ? `${visualDepth * 24}px` : '0',
  };

  return (
    <div className="comment-thread" style={indentStyle}>
      {/* Visual connector for nested comments */}
      {depth > 0 && <div className="comment-thread-connector" />}
      
      {/* Comment content */}
      <article className="comment-item">
        {/* Comment header */}
        <header className="comment-header">
          <div className="comment-avatar">
            {comment.authorName.charAt(0).toUpperCase()}
          </div>
          <div className="comment-meta">
            <span className="comment-author">{comment.authorName}</span>
            <time 
              className="comment-time"
              dateTime={comment.createdAt.toISOString()}
              title={comment.createdAt.toLocaleString()}
            >
              {formatRelativeTime(comment.createdAt)}
            </time>
          </div>
          
          {/* Collapse button for comments with replies */}
          {replies.length > 0 && (
            <button 
              className="comment-collapse"
              onClick={() => setIsCollapsed(!isCollapsed)}
              aria-label={isCollapsed ? 'Expand replies' : 'Collapse replies'}
            >
              {isCollapsed ? `+ ${replies.length} replies` : '−'}
            </button>
          )}
        </header>

        {/* Comment body */}
        <div className="comment-body">
          <p className="comment-content">{comment.content}</p>
        </div>

        {/* Comment actions */}
        <footer className="comment-footer">
          <button 
            className={`comment-action comment-upvote ${comment.isUpvoted ? 'is-upvoted' : ''}`}
            onClick={() => onUpvote(comment.id)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
            <span>{comment.upvotes}</span>
          </button>
          
          <button 
            className="comment-action comment-reply-btn"
            onClick={() => setIsReplying(!isReplying)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 10h10a8 8 0 0 1 8 8v4M3 10l6 6m-6-6l6-6" />
            </svg>
            <span>Reply</span>
          </button>
        </footer>

        {/* Reply form */}
        {isReplying && (
          <form className="comment-reply-form" onSubmit={handleSubmitReply}>
            <div className="comment-reply-avatar">
              {currentUserName.charAt(0).toUpperCase()}
            </div>
            <div className="comment-reply-input-wrapper">
              <textarea
                className="comment-reply-input"
                placeholder={`Reply to ${comment.authorName}...`}
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                rows={2}
                autoFocus
              />
              <div className="comment-reply-actions">
                <button 
                  type="button" 
                  className="comment-reply-cancel"
                  onClick={handleCancelReply}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="comment-reply-submit"
                  disabled={!replyContent.trim()}
                >
                  Reply
                </button>
              </div>
            </div>
          </form>
        )}
      </article>

      {/* Nested replies */}
      {!isCollapsed && replies.length > 0 && (
        <div className="comment-replies">
          {replies.map((reply) => (
            <CommentThread
              key={reply.id}
              comment={reply}
              replies={getReplies(reply.id)}
              allComments={allComments}
              currentUserName={currentUserName}
              depth={depth + 1}
              onReply={onReply}
              onUpvote={onUpvote}
              getReplies={getReplies}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CommentThread;
