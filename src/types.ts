export type SortOption = 'newest' | 'active' | 'upvoted';

export interface Reply {
  id: string;
  author: string;
  content: string;
  createdAt: string;
  children: Reply[];
}

export interface Discussion {
  id: string;
  title: string;
  description: string;
  topic: string;
  tags: string[];
  author: string;
  createdAt: string;
  lastActiveAt: string;
  upvotes: number;
  replies: Reply[];
}
