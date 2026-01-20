import { useMemo, useState } from 'react';
import { Discussion, Reply, SortOption } from './types';

const initialDiscussions: Discussion[] = [
  {
    id: 'd1',
    title: 'Scaling knowledge sharing for a hybrid team',
    description:
      'We are moving from a small colocated team to a hybrid setup. Looking for patterns to keep tribal knowledge discoverable. **What tools and rituals work?**',
    topic: 'Knowledge Ops',
    tags: ['remote', 'tooling', 'rituals'],
    author: 'Avery Chen',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    lastActiveAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    upvotes: 48,
    replies: [
      {
        id: 'r1',
        author: 'Samira Q.',
        content: 'Daily async standups in Threads + weekly "open notepad" sessions worked for us.',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString(),
        children: [
          {
            id: 'r1-1',
            author: 'Avery Chen',
            content: 'Love the "open notepad" idea. How do you encourage quieter folks?',
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString(),
            children: []
          }
        ]
      },
      {
        id: 'r2',
        author: 'Diego M.',
        content: 'We document decisions in a single decision log channel with links back to specs.',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
        children: []
      }
    ]
  },
  {
    id: 'd2',
    title: 'Lightweight RFC template for internal tooling',
    description:
      'Looking for a fast template that keeps engineers writing and reviewing internal RFCs. Prefer examples with sections that avoid bloat.',
    topic: 'Architecture',
    tags: ['rfc', 'templates'],
    author: 'Nikki Rao',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    lastActiveAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    upvotes: 22,
    replies: [
      {
        id: 'r3',
        author: 'Jonah L.',
        content: '3 sections: Context, Proposal, Edge cases. Keep it under 2 pages.',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 15).toISOString(),
        children: []
      }
    ]
  },
  {
    id: 'd3',
    title: 'Playbook: onboarding subject matter experts as mentors',
    description:
      'How do you invite SMEs to mentor without overloading them? Looking for incentive ideas and a simple cadence.',
    topic: 'Community',
    tags: ['mentorship', 'playbook'],
    author: 'Leo Park',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 9).toISOString(),
    lastActiveAt: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(),
    upvotes: 12,
    replies: []
  }
];

const topics = ['Knowledge Ops', 'Architecture', 'Community', 'Research', 'Product'];

const makeId = () => (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2, 9));

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const renderRichText = (value: string) => {
  const escaped = escapeHtml(value);
  const bolded = escaped.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  const italicized = bolded.replace(/\*(.*?)\*/g, '<em>$1</em>');
  return italicized.replace(/\n/g, '<br />');
};

const formatRelativeTime = (value: string) => {
  const diff = Date.now() - new Date(value).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
};

const countReplies = (replies: Reply[]): number =>
  replies.reduce((total, reply) => total + 1 + countReplies(reply.children), 0);

const addReply = (replies: Reply[], parentId: string | null, newReply: Reply): Reply[] => {
  if (!parentId) {
    return [...replies, newReply];
  }
  return replies.map((reply) =>
    reply.id === parentId
      ? { ...reply, children: [...reply.children, newReply] }
      : { ...reply, children: addReply(reply.children, parentId, newReply) }
  );
};

function App() {
  const [discussions, setDiscussions] = useState<Discussion[]>(initialDiscussions);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [topic, setTopic] = useState(topics[0]);
  const [tagsInput, setTagsInput] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [sortOption, setSortOption] = useState<SortOption>('newest');
  const [filterTopic, setFilterTopic] = useState<string>('all');
  const [filterTag, setFilterTag] = useState<string>('all');
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const allTags = useMemo(() => {
    const set = new Set<string>();
    discussions.forEach((d) => d.tags.forEach((tag) => set.add(tag)));
    return Array.from(set);
  }, [discussions]);

  const sortedFiltered = useMemo(() => {
    const filtered = discussions.filter((d) => {
      const matchesTopic = filterTopic === 'all' || d.topic === filterTopic;
      const matchesTag = filterTag === 'all' || d.tags.includes(filterTag);
      return matchesTopic && matchesTag;
    });

    return [...filtered].sort((a, b) => {
      if (sortOption === 'newest') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sortOption === 'active') {
        const aScore = countReplies(a.replies) + (Date.now() - new Date(a.lastActiveAt).getTime()) / 1000000;
        const bScore = countReplies(b.replies) + (Date.now() - new Date(b.lastActiveAt).getTime()) / 1000000;
        return bScore - aScore;
      }
      return b.upvotes - a.upvotes;
    });
  }, [discussions, filterTag, filterTopic, sortOption]);

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setTopic(topics[0]);
    setTagsInput('');
    setEditingId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    if (!title.trim() || !description.trim()) return;

    if (editingId) {
      setDiscussions((prev) =>
        prev.map((d) =>
          d.id === editingId
            ? {
                ...d,
                title: title.trim(),
                description: description.trim(),
                topic,
                tags,
                lastActiveAt: new Date().toISOString()
              }
            : d
        )
      );
    } else {
      const now = new Date().toISOString();
      const newDiscussion: Discussion = {
        id: makeId(),
        title: title.trim(),
        description: description.trim(),
        topic,
        tags,
        author: 'You',
        createdAt: now,
        lastActiveAt: now,
        upvotes: 0,
        replies: []
      };
      setDiscussions((prev) => [newDiscussion, ...prev]);
    }

    resetForm();
  };

  const startEdit = (discussion: Discussion) => {
    setEditingId(discussion.id);
    setTitle(discussion.title);
    setDescription(discussion.description);
    setTopic(discussion.topic);
    setTagsInput(discussion.tags.join(', '));
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    setDiscussions((prev) => prev.filter((d) => d.id !== deleteTarget));
    if (editingId === deleteTarget) resetForm();
    setDeleteTarget(null);
  };

  const handleReply = (discussionId: string, parentId: string | null) => {
    const key = parentId ? `${discussionId}-${parentId}` : `${discussionId}-root`;
    const draft = replyDrafts[key];
    if (!draft || !draft.trim()) return;

    setDiscussions((prev) =>
      prev.map((d) => {
        if (d.id !== discussionId) return d;
        const newReply: Reply = {
          id: makeId(),
          author: 'You',
          content: draft.trim(),
          createdAt: new Date().toISOString(),
          children: []
        };
        return {
          ...d,
          replies: addReply(d.replies, parentId, newReply),
          lastActiveAt: new Date().toISOString()
        };
      })
    );

    setReplyDrafts((prev) => ({ ...prev, [key]: '' }));
  };

  const engagementSummary = useMemo(() => {
    const totalReplies = discussions.reduce((sum, d) => sum + countReplies(d.replies), 0);
    const popular = discussions.filter((d) => d.upvotes >= 25).length;
    return { totalReplies, popular };
  }, [discussions]);

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">Knowledge Sharing Community</p>
          <h1>Topic-first discussions for teams who document</h1>
          <p className="lede">
            Start structured threads, capture reusable answers, and keep momentum with clear activity signals.
          </p>
          <div className="hero-stats">
            <div>
              <span className="stat-value">{discussions.length}</span>
              <span className="stat-label">Active discussions</span>
            </div>
            <div>
              <span className="stat-value">{engagementSummary.totalReplies}</span>
              <span className="stat-label">Replies across threads</span>
            </div>
            <div>
              <span className="stat-value">{engagementSummary.popular}</span>
              <span className="stat-label">Popular this week</span>
            </div>
          </div>
        </div>
        <div className="hero-card">
          <h3>Interaction patterns</h3>
          <ul>
            <li>Create / edit / delete threads with topic + tags</li>
            <li>Nested replies with clear indentation</li>
            <li>Filter by topic or tag; sort by activity</li>
            <li>Popular threads highlighted via upvotes</li>
          </ul>
        </div>
      </header>

      <main className="layout">
        <section className="panel form-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Submit</p>
              <h2>{editingId ? 'Edit discussion' : 'Create a discussion'}</h2>
            </div>
            {editingId && (
              <button className="ghost" onClick={resetForm}>
                Cancel edit
              </button>
            )}
          </div>
          <form onSubmit={handleSubmit} className="stack" aria-label="discussion form">
            <label className="stack">
              <span className="label">Title</span>
              <input
                required
                placeholder="e.g., Playbook: rotating documentation owners"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </label>
            <label className="stack">
              <span className="label">Description (supports **bold** and *italic*)</span>
              <textarea
                required
                rows={5}
                placeholder="Share context, constraints, artifacts, and what good answers look like..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </label>
            <div className="grid-2">
              <label className="stack">
                <span className="label">Topic</span>
                <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                  {topics.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>
              <label className="stack">
                <span className="label">Tags (comma separated)</span>
                <input
                  placeholder="e.g., onboarding, rituals"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                />
              </label>
            </div>
            <button type="submit" className="primary">
              {editingId ? 'Save changes' : 'Create discussion'}
            </button>
          </form>
        </section>

        <section className="panel feed-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Explore</p>
              <h2>Discussion feed</h2>
            </div>
            <div className="filters">
              <select value={filterTopic} onChange={(e) => setFilterTopic(e.target.value)}>
                <option value="all">All topics</option>
                {topics.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <select value={filterTag} onChange={(e) => setFilterTag(e.target.value)}>
                <option value="all">All tags</option>
                {allTags.map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}
              </select>
              <select value={sortOption} onChange={(e) => setSortOption(e.target.value as SortOption)}>
                <option value="newest">Newest</option>
                <option value="active">Most active</option>
                <option value="upvoted">Most upvoted</option>
              </select>
            </div>
          </div>

          <div className="feed">
            {sortedFiltered.map((discussion) => {
              const replyCount = countReplies(discussion.replies);
              const popular = discussion.upvotes >= 25;
              return (
                <article key={discussion.id} className="card">
                  <header className="card-head">
                    <div>
                      <div className="topic-row">
                        <span className="topic-pill">{discussion.topic}</span>
                        {popular && <span className="pill accent">Popular</span>}
                        <span className="meta">{formatRelativeTime(discussion.createdAt)} • {discussion.author}</span>
                      </div>
                      <h3>{discussion.title}</h3>
                      <div
                        className="description"
                        dangerouslySetInnerHTML={{ __html: renderRichText(discussion.description) }}
                      />
                    </div>
                    <div className="card-actions">
                      <button className="ghost" onClick={() => startEdit(discussion)}>
                        Edit
                      </button>
                      <button className="ghost danger" onClick={() => setDeleteTarget(discussion.id)}>
                        Delete
                      </button>
                    </div>
                  </header>

                  <div className="meta-row">
                    <div className="tags">
                      {discussion.tags.map((tag) => (
                        <span key={tag} className="pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="signals">
                      <span>{replyCount} replies</span>
                      <span>Last active {formatRelativeTime(discussion.lastActiveAt)}</span>
                      <span>{discussion.upvotes} upvotes</span>
                    </div>
                  </div>

                  <div className="reply-block">
                    <label className="stack">
                      <span className="label">Reply to discussion</span>
                      <textarea
                        rows={3}
                        placeholder="Add a reply to move this forward"
                        value={replyDrafts[`${discussion.id}-root`] || ''}
                        onChange={(e) =>
                          setReplyDrafts((prev) => ({ ...prev, [`${discussion.id}-root`]: e.target.value }))
                        }
                      />
                    </label>
                    <button onClick={() => handleReply(discussion.id, null)} className="secondary">
                      Reply
                    </button>
                  </div>

                  {discussion.replies.length > 0 && (
                    <div className="thread" aria-label="threaded replies">
                      {discussion.replies.map((reply) => (
                        <ReplyItem
                          key={reply.id}
                          reply={reply}
                          discussionId={discussion.id}
                          replyDrafts={replyDrafts}
                          setReplyDrafts={setReplyDrafts}
                          onReply={handleReply}
                        />
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      </main>

      {deleteTarget && (
        <div className="modal">
          <div className="modal-card">
            <h3>Delete discussion?</h3>
            <p>This will remove the thread and its replies. You cannot undo this action.</p>
            <div className="modal-actions">
              <button className="ghost" onClick={() => setDeleteTarget(null)}>
                Cancel
              </button>
              <button className="primary danger" onClick={confirmDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface ReplyItemProps {
  reply: Reply;
  discussionId: string;
  replyDrafts: Record<string, string>;
  setReplyDrafts: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  onReply: (discussionId: string, parentId: string | null) => void;
}

const ReplyItem = ({ reply, discussionId, replyDrafts, setReplyDrafts, onReply }: ReplyItemProps) => {
  const key = `${discussionId}-${reply.id}`;
  return (
    <div className="reply">
      <div className="reply-content">
        <div className="reply-meta">
          <span className="author">{reply.author}</span>
          <span className="meta">{formatRelativeTime(reply.createdAt)}</span>
        </div>
        <div dangerouslySetInnerHTML={{ __html: renderRichText(reply.content) }} />
      </div>
      <div className="reply-controls">
        <textarea
          rows={2}
          placeholder="Reply"
          value={replyDrafts[key] || ''}
          onChange={(e) => setReplyDrafts((prev) => ({ ...prev, [key]: e.target.value }))}
        />
        <button className="ghost" onClick={() => onReply(discussionId, reply.id)}>
          Reply
        </button>
      </div>
      {reply.children.length > 0 && (
        <div className="reply-children">
          {reply.children.map((child) => (
            <ReplyItem
              key={child.id}
              reply={child}
              discussionId={discussionId}
              replyDrafts={replyDrafts}
              setReplyDrafts={setReplyDrafts}
              onReply={onReply}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default App;
