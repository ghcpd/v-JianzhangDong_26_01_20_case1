/**
 * Type Definitions for Knowledge Sharing Forum
 * 
 * This file contains all TypeScript interfaces and types used throughout the application.
 * It ensures type safety and provides clear documentation for data structures.
 */

/**
 * Available topic categories for discussions
 */
export type TopicCategory = 
  | 'Technology'
  | 'Science'
  | 'Business'
  | 'Design'
  | 'Health'
  | 'Education'
  | 'General';

/**
 * Represents a single reply/comment in a discussion
 */
export interface Reply {
  id: string;
  author: string;
  content: string;
  timestamp: Date;
  parentId: string | null; // null for top-level replies, otherwise the ID of the parent reply
  upvotes: number;
}

/**
 * Represents a discussion thread
 */
export interface Discussion {
  id: string;
  title: string;
  description: string; // Rich text content
  author: string;
  category: TopicCategory;
  tags: string[];
  timestamp: Date;
  lastActiveTime: Date;
  replies: Reply[];
  upvotes: number;
  views: number;
}

/**
 * Sort options for the discussion feed
 */
export type SortOption = 'newest' | 'mostActive' | 'mostUpvoted';

/**
 * Filter criteria for discussions
 */
export interface FilterCriteria {
  category: TopicCategory | 'All';
  tags: string[];
  sortBy: SortOption;
}
