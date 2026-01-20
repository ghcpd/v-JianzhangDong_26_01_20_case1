/**
 * Mock Data for Knowledge Sharing Forum
 * 
 * This file contains sample discussions and replies for demonstration purposes.
 * In a real application, this data would come from a backend API.
 */

import { Discussion, TopicCategory } from './types';

/**
 * Generate sample discussions with realistic content
 */
export const initialDiscussions: Discussion[] = [
  {
    id: '1',
    title: 'Best Practices for React Performance Optimization',
    description: 'I\'ve been working on a large React application and noticed some performance issues. What are your go-to strategies for optimizing React app performance? Looking for both general principles and specific techniques.',
    author: 'Alex Chen',
    category: 'Technology' as TopicCategory,
    tags: ['React', 'Performance', 'JavaScript'],
    timestamp: new Date('2026-01-18T10:30:00'),
    lastActiveTime: new Date('2026-01-20T14:20:00'),
    upvotes: 24,
    views: 156,
    replies: [
      {
        id: 'r1',
        author: 'Sarah Johnson',
        content: 'Start with React.memo for component memoization and useMemo/useCallback hooks to prevent unnecessary re-renders. Also consider code splitting with React.lazy.',
        timestamp: new Date('2026-01-18T11:15:00'),
        parentId: null,
        upvotes: 12
      },
      {
        id: 'r2',
        author: 'Michael Brown',
        content: 'Don\'t forget about the React DevTools Profiler! It\'s invaluable for identifying performance bottlenecks.',
        timestamp: new Date('2026-01-18T13:45:00'),
        parentId: null,
        upvotes: 8
      },
      {
        id: 'r3',
        author: 'Alex Chen',
        content: 'Great tips! I\'ll try the Profiler approach first. Have you had success with virtualization for long lists?',
        timestamp: new Date('2026-01-18T14:20:00'),
        parentId: 'r2',
        upvotes: 3
      },
      {
        id: 'r4',
        author: 'Michael Brown',
        content: 'Yes! react-window or react-virtualized are excellent for that. They only render visible items, which drastically improves performance with large datasets.',
        timestamp: new Date('2026-01-20T14:20:00'),
        parentId: 'r3',
        upvotes: 5
      }
    ]
  },
  {
    id: '2',
    title: 'Understanding Quantum Computing: A Beginner\'s Guide',
    description: 'Quantum computing is gaining more attention. Can someone explain the fundamental concepts in simple terms? What makes it different from classical computing?',
    author: 'Emma Wilson',
    category: 'Science' as TopicCategory,
    tags: ['Quantum Computing', 'Physics', 'Technology'],
    timestamp: new Date('2026-01-19T09:00:00'),
    lastActiveTime: new Date('2026-01-19T16:30:00'),
    upvotes: 18,
    views: 203,
    replies: [
      {
        id: 'r5',
        author: 'Dr. James Lee',
        content: 'The key difference is that quantum computers use qubits instead of classical bits. While a bit can be 0 or 1, a qubit can be in a superposition of both states simultaneously, enabling parallel computation.',
        timestamp: new Date('2026-01-19T10:30:00'),
        parentId: null,
        upvotes: 15
      },
      {
        id: 'r6',
        author: 'Lisa Park',
        content: 'Think of it like checking multiple paths in a maze simultaneously instead of one at a time. This makes certain types of problems exponentially faster to solve.',
        timestamp: new Date('2026-01-19T16:30:00'),
        parentId: null,
        upvotes: 9
      }
    ]
  },
  {
    id: '3',
    title: 'Effective Remote Team Management Strategies',
    description: 'With remote work becoming the norm, what strategies have you found most effective for managing distributed teams? Looking for insights on communication, productivity, and team culture.',
    author: 'David Martinez',
    category: 'Business' as TopicCategory,
    tags: ['Remote Work', 'Management', 'Team Building'],
    timestamp: new Date('2026-01-17T14:00:00'),
    lastActiveTime: new Date('2026-01-19T11:00:00'),
    upvotes: 31,
    views: 287,
    replies: [
      {
        id: 'r7',
        author: 'Rachel Green',
        content: 'Regular video check-ins are crucial. We do daily standups and weekly team socials. Also, having clear documentation and async communication channels helps a lot.',
        timestamp: new Date('2026-01-17T15:30:00'),
        parentId: null,
        upvotes: 14
      },
      {
        id: 'r8',
        author: 'Tom Anderson',
        content: 'Trust and autonomy are key. Set clear expectations and goals, then let your team work in their own way. Micromanaging kills productivity in remote settings.',
        timestamp: new Date('2026-01-19T11:00:00'),
        parentId: null,
        upvotes: 19
      }
    ]
  },
  {
    id: '4',
    title: 'Modern CSS Layout Techniques: Flexbox vs Grid',
    description: 'When should I use Flexbox and when should I use CSS Grid? I understand the basics but struggle with choosing the right tool for different layouts.',
    author: 'Olivia Taylor',
    category: 'Design' as TopicCategory,
    tags: ['CSS', 'Web Design', 'Layout'],
    timestamp: new Date('2026-01-20T08:00:00'),
    lastActiveTime: new Date('2026-01-20T08:00:00'),
    upvotes: 7,
    views: 89,
    replies: []
  },
  {
    id: '5',
    title: 'Mental Health Tips for Developers',
    description: 'Burnout is real in tech. What are your strategies for maintaining good mental health while working in a demanding field? Let\'s share our experiences and support each other.',
    author: 'Chris Thompson',
    category: 'Health' as TopicCategory,
    tags: ['Mental Health', 'Work-Life Balance', 'Wellness'],
    timestamp: new Date('2026-01-16T16:00:00'),
    lastActiveTime: new Date('2026-01-18T12:00:00'),
    upvotes: 42,
    views: 512,
    replies: [
      {
        id: 'r9',
        author: 'Nina Patel',
        content: 'Taking regular breaks is essential. I use the Pomodoro technique and make sure to step away from my desk during lunch. Also, exercise and proper sleep are non-negotiable.',
        timestamp: new Date('2026-01-17T09:00:00'),
        parentId: null,
        upvotes: 21
      },
      {
        id: 'r10',
        author: 'Kevin Wu',
        content: 'Setting boundaries is crucial. I turn off work notifications after 6 PM and keep weekends sacred. It\'s okay to say no to extra work when you\'re at capacity.',
        timestamp: new Date('2026-01-17T14:30:00'),
        parentId: null,
        upvotes: 18
      },
      {
        id: 'r11',
        author: 'Maria Rodriguez',
        content: 'Don\'t forget about social connection! Isolation can worsen mental health. Join coding communities, attend meetups, or find an accountability partner.',
        timestamp: new Date('2026-01-18T12:00:00'),
        parentId: null,
        upvotes: 11
      }
    ]
  }
];

/**
 * Extract all unique tags from discussions
 */
export const getAllTags = (discussions: Discussion[]): string[] => {
  const tagSet = new Set<string>();
  discussions.forEach(discussion => {
    discussion.tags.forEach(tag => tagSet.add(tag));
  });
  return Array.from(tagSet).sort();
};
