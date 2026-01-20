/**
 * ============================================================================
 * UTILITY FUNCTIONS
 * ============================================================================
 * 
 * Common utility functions used throughout the application.
 * These include date formatting, text manipulation, and helper functions.
 */

/**
 * Format a date to a relative time string (e.g., "2 hours ago", "3 days ago")
 * This provides a user-friendly way to display timestamps
 * 
 * @param date - The date to format
 * @returns A human-readable relative time string
 */
export const formatRelativeTime = (date: Date): string => {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  // Less than a minute
  if (diffInSeconds < 60) {
    return 'just now';
  }
  
  // Less than an hour
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes} ${diffInMinutes === 1 ? 'minute' : 'minutes'} ago`;
  }
  
  // Less than a day
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours} ${diffInHours === 1 ? 'hour' : 'hours'} ago`;
  }
  
  // Less than a week
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) {
    return `${diffInDays} ${diffInDays === 1 ? 'day' : 'days'} ago`;
  }
  
  // Less than a month
  const diffInWeeks = Math.floor(diffInDays / 7);
  if (diffInWeeks < 4) {
    return `${diffInWeeks} ${diffInWeeks === 1 ? 'week' : 'weeks'} ago`;
  }
  
  // Less than a year
  const diffInMonths = Math.floor(diffInDays / 30);
  if (diffInMonths < 12) {
    return `${diffInMonths} ${diffInMonths === 1 ? 'month' : 'months'} ago`;
  }
  
  // More than a year
  const diffInYears = Math.floor(diffInDays / 365);
  return `${diffInYears} ${diffInYears === 1 ? 'year' : 'years'} ago`;
};

/**
 * Format a date to a readable string (e.g., "Dec 15, 2024")
 * 
 * @param date - The date to format
 * @returns A formatted date string
 */
export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

/**
 * Format a date with time (e.g., "Dec 15, 2024 at 2:30 PM")
 * 
 * @param date - The date to format
 * @returns A formatted date and time string
 */
export const formatDateTime = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
};

/**
 * Truncate text to a maximum length with ellipsis
 * 
 * @param text - The text to truncate
 * @param maxLength - Maximum character length
 * @returns Truncated text with ellipsis if needed
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - 3) + '...';
};

/**
 * Strip HTML tags from a string
 * Useful for creating plain text excerpts from rich text content
 * 
 * @param html - HTML string to strip
 * @returns Plain text without HTML tags
 */
export const stripHtml = (html: string): string => {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return doc.body.textContent || '';
};

/**
 * Create an excerpt from HTML content
 * Strips HTML tags and truncates to specified length
 * 
 * @param html - HTML content
 * @param maxLength - Maximum excerpt length (default: 150)
 * @returns Plain text excerpt
 */
export const createExcerpt = (html: string, maxLength: number = 150): string => {
  const plainText = stripHtml(html);
  return truncateText(plainText, maxLength);
};

/**
 * Format a number for display (e.g., 1000 -> 1K, 1000000 -> 1M)
 * 
 * @param num - The number to format
 * @returns Formatted number string
 */
export const formatNumber = (num: number): string => {
  if (num < 1000) return num.toString();
  if (num < 1000000) {
    const k = num / 1000;
    return k % 1 === 0 ? `${k}K` : `${k.toFixed(1)}K`;
  }
  const m = num / 1000000;
  return m % 1 === 0 ? `${m}M` : `${m.toFixed(1)}M`;
};

/**
 * Generate initials from a name (e.g., "John Doe" -> "JD")
 * Used for avatar placeholders
 * 
 * @param name - Full name
 * @returns Initials (max 2 characters)
 */
export const getInitials = (name: string): string => {
  const words = name.trim().split(' ');
  if (words.length === 1) {
    return words[0].substring(0, 2).toUpperCase();
  }
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
};

/**
 * Debounce function to limit how often a function can be called
 * 
 * @param func - Function to debounce
 * @param wait - Wait time in milliseconds
 * @returns Debounced function
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout | null = null;
  
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

/**
 * Check if a discussion is "popular" based on engagement metrics
 * A discussion is considered popular if it has high upvotes or reply count
 * 
 * @param upvotes - Number of upvotes
 * @param replyCount - Number of replies
 * @returns Boolean indicating if the discussion is popular
 */
export const isPopular = (upvotes: number, replyCount: number): boolean => {
  return upvotes >= 30 || replyCount >= 20;
};

/**
 * Check if a discussion was recently active (within last 24 hours)
 * 
 * @param lastActiveAt - Last activity timestamp
 * @returns Boolean indicating recent activity
 */
export const isRecentlyActive = (lastActiveAt: Date): boolean => {
  const now = new Date();
  const diffInHours = (now.getTime() - lastActiveAt.getTime()) / (1000 * 60 * 60);
  return diffInHours < 24;
};
