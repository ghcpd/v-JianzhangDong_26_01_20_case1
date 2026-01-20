/**
 * ============================================================================
 * TYPE DEFINITIONS FOR KNOWLEDGE SHARING COMMUNITY FORUM
 * ============================================================================
 * 
 * This file contains all TypeScript type definitions used throughout the
 * application. Types are organized by domain and include comprehensive
 * documentation for maintainability.
 * 
 * Type Structure:
 * - Discussion: Main thread entity
 * - Comment: Reply/comment entity supporting nested replies
 * - User: User information (simplified for demo)
 * - Filter/Sort: UI state types for filtering and sorting
 */

// ============================================================================
// USER TYPES
// ============================================================================

/**
 * Represents a user in the community forum
 * In a real application, this would include authentication details
 */
export interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl?: string;
  createdAt: Date;
}

// ============================================================================
// TOPIC & TAG TYPES
// ============================================================================

/**
 * Available topic categories for discussions
 * These categories help organize discussions and enable filtering
 */
export type TopicCategory = 
  | 'general'
  | 'technology'
  | 'science'
  | 'programming'
  | 'design'
  | 'career'
  | 'education'
  | 'other';

/**
 * Display configuration for topic categories
 * Includes label and color for UI rendering
 */
export interface TopicConfig {
  value: TopicCategory;
  label: string;
  color: string;  // CSS color value for category badge
}

/**
 * Tag attached to discussions for additional categorization
 */
export interface Tag {
  id: string;
  name: string;
}

// ============================================================================
// DISCUSSION TYPES
// ============================================================================

/**
 * Main discussion thread entity
 * Represents a topic created by a user that others can engage with
 */
export interface Discussion {
  id: string;
  title: string;
  /** Rich text content (HTML string) for the discussion description */
  content: string;
  /** Topic category for primary classification */
  category: TopicCategory;
  /** Optional tags for additional categorization */
  tags: string[];
  /** User who created the discussion */
  authorId: string;
  authorName: string;
  /** Timestamps */
  createdAt: Date;
  updatedAt: Date;
  /** Engagement metrics */
  upvotes: number;
  /** Total number of comments (including nested replies) */
  replyCount: number;
  /** Timestamp of the most recent activity (comment/reply) */
  lastActiveAt: Date;
  /** Whether the current user has upvoted this discussion */
  isUpvoted?: boolean;
}

/**
 * Form data for creating or editing a discussion
 * Excludes auto-generated fields like id, timestamps, and metrics
 */
export interface DiscussionFormData {
  title: string;
  content: string;
  category: TopicCategory;
  tags: string[];
}

// ============================================================================
// COMMENT TYPES
// ============================================================================

/**
 * Comment/Reply entity supporting nested replies
 * Uses parentId to establish comment hierarchy
 */
export interface Comment {
  id: string;
  /** ID of the parent discussion */
  discussionId: string;
  /** ID of the parent comment (null for top-level comments) */
  parentId: string | null;
  /** Comment content (supports basic formatting) */
  content: string;
  /** Author information */
  authorId: string;
  authorName: string;
  /** Timestamps */
  createdAt: Date;
  updatedAt: Date;
  /** Engagement */
  upvotes: number;
  /** Whether the current user has upvoted this comment */
  isUpvoted?: boolean;
  /** Nested depth level (calculated, not stored) */
  depth?: number;
}

/**
 * Form data for creating a new comment
 */
export interface CommentFormData {
  content: string;
  discussionId: string;
  parentId: string | null;
}

// ============================================================================
// FILTER & SORT TYPES
// ============================================================================

/**
 * Available sorting options for the discussion feed
 */
export type SortOption = 'newest' | 'mostActive' | 'mostUpvoted';

/**
 * Filter configuration for discussion feed
 */
export interface DiscussionFilters {
  /** Filter by topic category (null = all categories) */
  category: TopicCategory | null;
  /** Filter by tags (empty array = no tag filter) */
  tags: string[];
  /** Search query for title/content (empty string = no search) */
  searchQuery: string;
}

/**
 * Sort configuration with label for UI display
 */
export interface SortConfig {
  value: SortOption;
  label: string;
  description: string;
}

// ============================================================================
// UI STATE TYPES
// ============================================================================

/**
 * Modal dialog state for create/edit operations
 */
export interface ModalState {
  isOpen: boolean;
  mode: 'create' | 'edit' | 'delete';
  discussionId?: string;
}

/**
 * Toast notification configuration
 */
export interface Toast {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
  duration?: number;
}

// ============================================================================
// CONSTANTS
// ============================================================================

/**
 * Topic category configurations for UI rendering
 * Colors are selected to be accessible and visually distinct
 */
export const TOPIC_CONFIGS: TopicConfig[] = [
  { value: 'general', label: 'General', color: '#6B7280' },
  { value: 'technology', label: 'Technology', color: '#3B82F6' },
  { value: 'science', label: 'Science', color: '#10B981' },
  { value: 'programming', label: 'Programming', color: '#8B5CF6' },
  { value: 'design', label: 'Design', color: '#EC4899' },
  { value: 'career', label: 'Career', color: '#F59E0B' },
  { value: 'education', label: 'Education', color: '#06B6D4' },
  { value: 'other', label: 'Other', color: '#9CA3AF' },
];

/**
 * Sort option configurations for UI rendering
 */
export const SORT_CONFIGS: SortConfig[] = [
  { 
    value: 'newest', 
    label: 'Newest', 
    description: 'Most recently created discussions first' 
  },
  { 
    value: 'mostActive', 
    label: 'Most Active', 
    description: 'Discussions with recent activity first' 
  },
  { 
    value: 'mostUpvoted', 
    label: 'Most Upvoted', 
    description: 'Highest upvoted discussions first' 
  },
];

/**
 * Get topic configuration by category value
 */
export const getTopicConfig = (category: TopicCategory): TopicConfig => {
  return TOPIC_CONFIGS.find(t => t.value === category) || TOPIC_CONFIGS[0];
};
