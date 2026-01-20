/**
 * ============================================================================
 * MOCK DATA FOR KNOWLEDGE SHARING COMMUNITY FORUM
 * ============================================================================
 * 
 * This file contains sample data to demonstrate the forum functionality.
 * In a production environment, this data would come from a backend API.
 * 
 * Data includes:
 * - Sample users
 * - Sample discussions with various categories and engagement levels
 * - Sample comments with nested reply structure
 */

import { Discussion, Comment, User } from '../types';

// ============================================================================
// MOCK USERS
// ============================================================================

export const mockUsers: User[] = [
  {
    id: 'user-1',
    username: 'johndoe',
    displayName: 'John Doe',
    createdAt: new Date('2024-01-15'),
  },
  {
    id: 'user-2',
    username: 'janesmith',
    displayName: 'Jane Smith',
    createdAt: new Date('2024-02-20'),
  },
  {
    id: 'user-3',
    username: 'techguru',
    displayName: 'Tech Guru',
    createdAt: new Date('2024-03-10'),
  },
  {
    id: 'user-4',
    username: 'designpro',
    displayName: 'Design Pro',
    createdAt: new Date('2024-04-05'),
  },
];

// Current user for demo purposes
export const currentUser: User = mockUsers[0];

// ============================================================================
// MOCK DISCUSSIONS
// ============================================================================

export const mockDiscussions: Discussion[] = [
  {
    id: 'disc-1',
    title: 'Best practices for React state management in 2024',
    content: `<p>I've been working with React for a few years now, and I'm curious about the current best practices for state management. With the evolution of React hooks and the emergence of new libraries, what are your recommendations?</p>
    <p>Specifically, I'm interested in:</p>
    <ul>
      <li>When to use local state vs. global state</li>
      <li>Context API vs. Redux vs. Zustand vs. Jotai</li>
      <li>Server state management (React Query, SWR)</li>
    </ul>
    <p>What patterns have worked well for you in production applications?</p>`,
    category: 'programming',
    tags: ['react', 'state-management', 'best-practices'],
    authorId: 'user-2',
    authorName: 'Jane Smith',
    createdAt: new Date('2024-12-01T10:00:00'),
    updatedAt: new Date('2024-12-01T10:00:00'),
    upvotes: 42,
    replyCount: 15,
    lastActiveAt: new Date('2024-12-15T14:30:00'),
    isUpvoted: false,
  },
  {
    id: 'disc-2',
    title: 'How do you approach learning a new programming language?',
    content: `<p>I'm planning to learn Rust this year, and I'd love to hear about your strategies for picking up a new programming language effectively.</p>
    <p>Do you prefer:</p>
    <ul>
      <li>Following official tutorials and documentation</li>
      <li>Building projects from day one</li>
      <li>Taking structured online courses</li>
      <li>Reading books</li>
    </ul>
    <p>What's worked best for you?</p>`,
    category: 'education',
    tags: ['learning', 'programming', 'rust', 'career-growth'],
    authorId: 'user-3',
    authorName: 'Tech Guru',
    createdAt: new Date('2024-12-05T09:15:00'),
    updatedAt: new Date('2024-12-05T09:15:00'),
    upvotes: 28,
    replyCount: 23,
    lastActiveAt: new Date('2024-12-18T11:45:00'),
    isUpvoted: true,
  },
  {
    id: 'disc-3',
    title: 'Design systems: Building vs. Adopting existing ones',
    content: `<p>Our team is at a crossroads deciding whether to build our own design system or adopt an existing one like Material UI, Chakra, or Radix.</p>
    <p>For those who have gone through this decision:</p>
    <ul>
      <li>What factors influenced your choice?</li>
      <li>How much customization did you need?</li>
      <li>What are the maintenance costs?</li>
    </ul>
    <p>Any insights would be greatly appreciated!</p>`,
    category: 'design',
    tags: ['design-systems', 'ui', 'frontend', 'team-decisions'],
    authorId: 'user-4',
    authorName: 'Design Pro',
    createdAt: new Date('2024-12-10T14:20:00'),
    updatedAt: new Date('2024-12-10T14:20:00'),
    upvotes: 35,
    replyCount: 18,
    lastActiveAt: new Date('2024-12-17T16:00:00'),
    isUpvoted: false,
  },
  {
    id: 'disc-4',
    title: 'Career transition: From backend to full-stack development',
    content: `<p>I've been a backend developer for 5 years, primarily working with Python and Java. I'm now looking to transition to full-stack development.</p>
    <p>My questions are:</p>
    <ul>
      <li>What frontend skills should I prioritize?</li>
      <li>How do I balance learning new skills while delivering on current projects?</li>
      <li>Are there specific projects that helped you make this transition?</li>
    </ul>`,
    category: 'career',
    tags: ['career', 'full-stack', 'backend', 'learning'],
    authorId: 'user-1',
    authorName: 'John Doe',
    createdAt: new Date('2024-12-12T08:30:00'),
    updatedAt: new Date('2024-12-12T08:30:00'),
    upvotes: 19,
    replyCount: 12,
    lastActiveAt: new Date('2024-12-16T09:20:00'),
    isUpvoted: false,
  },
  {
    id: 'disc-5',
    title: 'The future of AI in software development',
    content: `<p>With tools like GitHub Copilot and ChatGPT becoming mainstream, how do you see AI shaping the future of software development?</p>
    <p>Topics I'd love to discuss:</p>
    <ul>
      <li>Will AI replace developers or augment them?</li>
      <li>What skills will become more valuable?</li>
      <li>How should we adapt our learning strategies?</li>
    </ul>`,
    category: 'technology',
    tags: ['ai', 'future', 'software-development', 'automation'],
    authorId: 'user-3',
    authorName: 'Tech Guru',
    createdAt: new Date('2024-12-08T16:45:00'),
    updatedAt: new Date('2024-12-08T16:45:00'),
    upvotes: 56,
    replyCount: 31,
    lastActiveAt: new Date('2024-12-19T10:15:00'),
    isUpvoted: true,
  },
  {
    id: 'disc-6',
    title: 'Introduction and community guidelines',
    content: `<p>Welcome to our Knowledge Sharing Community! 🎉</p>
    <p>This is a space for learning, sharing, and growing together. Here are some guidelines:</p>
    <ul>
      <li>Be respectful and constructive in discussions</li>
      <li>Share your knowledge and experiences generously</li>
      <li>Ask questions without fear - there are no stupid questions</li>
      <li>Credit sources and give attribution where due</li>
    </ul>
    <p>Feel free to introduce yourself in the comments!</p>`,
    category: 'general',
    tags: ['welcome', 'guidelines', 'community'],
    authorId: 'user-1',
    authorName: 'John Doe',
    createdAt: new Date('2024-11-01T12:00:00'),
    updatedAt: new Date('2024-11-01T12:00:00'),
    upvotes: 89,
    replyCount: 45,
    lastActiveAt: new Date('2024-12-19T15:30:00'),
    isUpvoted: true,
  },
];

// ============================================================================
// MOCK COMMENTS
// ============================================================================

export const mockComments: Comment[] = [
  // Comments for Discussion 1 (React State Management)
  {
    id: 'comment-1',
    discussionId: 'disc-1',
    parentId: null,
    content: 'Great question! I think the answer really depends on the scale of your application. For smaller apps, React\'s built-in useState and useContext are often sufficient.',
    authorId: 'user-3',
    authorName: 'Tech Guru',
    createdAt: new Date('2024-12-01T11:30:00'),
    updatedAt: new Date('2024-12-01T11:30:00'),
    upvotes: 12,
    isUpvoted: false,
  },
  {
    id: 'comment-2',
    discussionId: 'disc-1',
    parentId: 'comment-1',
    content: 'I agree! Context is great for small to medium apps, but I\'ve found that Zustand is a nice middle ground when you need something more powerful without Redux\'s boilerplate.',
    authorId: 'user-4',
    authorName: 'Design Pro',
    createdAt: new Date('2024-12-01T12:15:00'),
    updatedAt: new Date('2024-12-01T12:15:00'),
    upvotes: 8,
    isUpvoted: true,
  },
  {
    id: 'comment-3',
    discussionId: 'disc-1',
    parentId: 'comment-2',
    content: 'Zustand is fantastic! The DX is so much better than Redux. Have you tried Jotai as well? It has a similar philosophy but uses atoms.',
    authorId: 'user-1',
    authorName: 'John Doe',
    createdAt: new Date('2024-12-01T14:00:00'),
    updatedAt: new Date('2024-12-01T14:00:00'),
    upvotes: 5,
    isUpvoted: false,
  },
  {
    id: 'comment-4',
    discussionId: 'disc-1',
    parentId: null,
    content: 'Don\'t forget about server state! React Query has been a game-changer for me. It separates server state from client state beautifully.',
    authorId: 'user-1',
    authorName: 'John Doe',
    createdAt: new Date('2024-12-02T09:00:00'),
    updatedAt: new Date('2024-12-02T09:00:00'),
    upvotes: 15,
    isUpvoted: true,
  },
  {
    id: 'comment-5',
    discussionId: 'disc-1',
    parentId: 'comment-4',
    content: 'Yes! React Query + Zustand is my go-to combination now. Server state in React Query, client state in Zustand. Clean separation of concerns.',
    authorId: 'user-2',
    authorName: 'Jane Smith',
    createdAt: new Date('2024-12-02T10:30:00'),
    updatedAt: new Date('2024-12-02T10:30:00'),
    upvotes: 10,
    isUpvoted: false,
  },
  
  // Comments for Discussion 5 (AI in Software Development)
  {
    id: 'comment-6',
    discussionId: 'disc-5',
    parentId: null,
    content: 'I believe AI will augment developers rather than replace them. The key is to embrace these tools and learn how to use them effectively.',
    authorId: 'user-2',
    authorName: 'Jane Smith',
    createdAt: new Date('2024-12-08T18:00:00'),
    updatedAt: new Date('2024-12-08T18:00:00'),
    upvotes: 20,
    isUpvoted: true,
  },
  {
    id: 'comment-7',
    discussionId: 'disc-5',
    parentId: 'comment-6',
    content: 'Exactly! I\'ve been using Copilot for months now, and it\'s made me more productive, not less relevant. It handles the boilerplate while I focus on architecture and problem-solving.',
    authorId: 'user-4',
    authorName: 'Design Pro',
    createdAt: new Date('2024-12-08T19:15:00'),
    updatedAt: new Date('2024-12-08T19:15:00'),
    upvotes: 14,
    isUpvoted: false,
  },
  {
    id: 'comment-8',
    discussionId: 'disc-5',
    parentId: null,
    content: 'I think soft skills and system design thinking will become even more valuable. AI can write code, but understanding what to build and why is still a human skill.',
    authorId: 'user-1',
    authorName: 'John Doe',
    createdAt: new Date('2024-12-09T08:00:00'),
    updatedAt: new Date('2024-12-09T08:00:00'),
    upvotes: 25,
    isUpvoted: true,
  },
];

// ============================================================================
// HELPER FUNCTIONS FOR MOCK DATA GENERATION
// ============================================================================

/**
 * Generate a unique ID for new items
 */
export const generateId = (prefix: string): string => {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Get all available tags from discussions
 */
export const getAllTags = (): string[] => {
  const tagSet = new Set<string>();
  mockDiscussions.forEach(d => d.tags.forEach(t => tagSet.add(t)));
  return Array.from(tagSet).sort();
};
