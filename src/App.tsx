/**
 * ============================================================================
 * KNOWLEDGE SHARING COMMUNITY FORUM - MAIN APPLICATION
 * ============================================================================
 * 
 * This is the main application component that orchestrates the forum functionality.
 * 
 * Features Implemented:
 * 1. Create Discussion - Users can create new discussion threads
 * 2. Edit & Delete - Owners can modify or remove their discussions
 * 3. Discussion Feed - Sortable and filterable list of discussions
 * 4. Reply & Comment System - Nested reply structure with visual hierarchy
 * 5. Engagement Summary - Upvotes, reply counts, activity indicators
 * 
 * State Management:
 * - Uses React's useState for local state management
 * - In production, this would connect to a backend API
 * 
 * Component Structure:
 * - App (main container)
 *   ├── Header (navigation and actions)
 *   ├── FilterBar (sorting and filtering)
 *   ├── DiscussionFeed (list of cards) OR DiscussionDetail (single view)
 *   ├── Modal (for create/edit forms)
 *   └── ConfirmDialog (for delete confirmation)
 */

import React, { useState, useMemo, useCallback } from 'react';
import {
  Discussion,
  Comment,
  DiscussionFormData,
  DiscussionFilters,
  SortOption,
} from './types';
import {
  mockDiscussions,
  mockComments,
  currentUser,
  generateId,
  getAllTags,
} from './data/mockData';
import {
  Header,
  DiscussionCard,
  DiscussionForm,
  DiscussionDetail,
  FilterBar,
  Modal,
  ConfirmDialog,
} from './components';
import './App.css';

/**
 * Main Application Component
 */
const App: React.FC = () => {
  // ============================================================================
  // STATE MANAGEMENT
  // ============================================================================

  // Discussion data state
  const [discussions, setDiscussions] = useState<Discussion[]>(mockDiscussions);
  const [comments, setComments] = useState<Comment[]>(mockComments);

  // View state - which discussion is being viewed (null = feed view)
  const [selectedDiscussionId, setSelectedDiscussionId] = useState<string | null>(null);

  // Filter and sort state
  const [filters, setFilters] = useState<DiscussionFilters>({
    category: null,
    tags: [],
    searchQuery: '',
  });
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  // Modal state for create/edit forms
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingDiscussion, setEditingDiscussion] = useState<Discussion | null>(null);

  // Delete confirmation state
  const [deletingDiscussionId, setDeletingDiscussionId] = useState<string | null>(null);

  // ============================================================================
  // COMPUTED VALUES
  // ============================================================================

  /**
   * Get all available tags from discussions
   */
  const availableTags = useMemo(() => {
    const tagSet = new Set<string>();
    discussions.forEach(d => d.tags.forEach(t => tagSet.add(t)));
    return Array.from(tagSet).sort();
  }, [discussions]);

  /**
   * Filter and sort discussions based on current state
   */
  const filteredDiscussions = useMemo(() => {
    let result = [...discussions];

    // Apply category filter
    if (filters.category) {
      result = result.filter(d => d.category === filters.category);
    }

    // Apply tag filter (match any)
    if (filters.tags.length > 0) {
      result = result.filter(d => 
        filters.tags.some(tag => d.tags.includes(tag))
      );
    }

    // Apply search filter
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(d => 
        d.title.toLowerCase().includes(query) ||
        d.content.toLowerCase().includes(query)
      );
    }

    // Apply sorting
    switch (sortBy) {
      case 'newest':
        result.sort((a, b) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case 'mostActive':
        result.sort((a, b) => 
          new Date(b.lastActiveAt).getTime() - new Date(a.lastActiveAt).getTime()
        );
        break;
      case 'mostUpvoted':
        result.sort((a, b) => b.upvotes - a.upvotes);
        break;
    }

    return result;
  }, [discussions, filters, sortBy]);

  /**
   * Get the currently selected discussion
   */
  const selectedDiscussion = useMemo(() => {
    if (!selectedDiscussionId) return null;
    return discussions.find(d => d.id === selectedDiscussionId) || null;
  }, [selectedDiscussionId, discussions]);

  /**
   * Get comments for the selected discussion
   */
  const selectedDiscussionComments = useMemo(() => {
    if (!selectedDiscussionId) return [];
    return comments.filter(c => c.discussionId === selectedDiscussionId);
  }, [selectedDiscussionId, comments]);

  // ============================================================================
  // DISCUSSION HANDLERS
  // ============================================================================

  /**
   * Create a new discussion
   */
  const handleCreateDiscussion = useCallback((data: DiscussionFormData) => {
    const newDiscussion: Discussion = {
      id: generateId('disc'),
      title: data.title,
      content: data.content,
      category: data.category,
      tags: data.tags,
      authorId: currentUser.id,
      authorName: currentUser.displayName,
      createdAt: new Date(),
      updatedAt: new Date(),
      upvotes: 0,
      replyCount: 0,
      lastActiveAt: new Date(),
      isUpvoted: false,
    };

    setDiscussions(prev => [newDiscussion, ...prev]);
    setIsCreateModalOpen(false);
  }, []);

  /**
   * Edit an existing discussion
   */
  const handleEditDiscussion = useCallback((data: DiscussionFormData) => {
    if (!editingDiscussion) return;

    setDiscussions(prev => prev.map(d => 
      d.id === editingDiscussion.id
        ? {
            ...d,
            title: data.title,
            content: data.content,
            category: data.category,
            tags: data.tags,
            updatedAt: new Date(),
          }
        : d
    ));

    setEditingDiscussion(null);
  }, [editingDiscussion]);

  /**
   * Delete a discussion
   */
  const handleDeleteDiscussion = useCallback(() => {
    if (!deletingDiscussionId) return;

    setDiscussions(prev => prev.filter(d => d.id !== deletingDiscussionId));
    setComments(prev => prev.filter(c => c.discussionId !== deletingDiscussionId));
    
    // If viewing the deleted discussion, go back to feed
    if (selectedDiscussionId === deletingDiscussionId) {
      setSelectedDiscussionId(null);
    }

    setDeletingDiscussionId(null);
  }, [deletingDiscussionId, selectedDiscussionId]);

  /**
   * Toggle upvote on a discussion
   */
  const handleUpvoteDiscussion = useCallback((discussionId: string) => {
    setDiscussions(prev => prev.map(d => 
      d.id === discussionId
        ? {
            ...d,
            upvotes: d.isUpvoted ? d.upvotes - 1 : d.upvotes + 1,
            isUpvoted: !d.isUpvoted,
          }
        : d
    ));
  }, []);

  // ============================================================================
  // COMMENT HANDLERS
  // ============================================================================

  /**
   * Add a new comment or reply
   */
  const handleAddComment = useCallback((content: string, parentId: string | null) => {
    if (!selectedDiscussionId) return;

    const newComment: Comment = {
      id: generateId('comment'),
      discussionId: selectedDiscussionId,
      parentId,
      content,
      authorId: currentUser.id,
      authorName: currentUser.displayName,
      createdAt: new Date(),
      updatedAt: new Date(),
      upvotes: 0,
      isUpvoted: false,
    };

    setComments(prev => [...prev, newComment]);

    // Update discussion reply count and last active time
    setDiscussions(prev => prev.map(d => 
      d.id === selectedDiscussionId
        ? {
            ...d,
            replyCount: d.replyCount + 1,
            lastActiveAt: new Date(),
          }
        : d
    ));
  }, [selectedDiscussionId]);

  /**
   * Toggle upvote on a comment
   */
  const handleUpvoteComment = useCallback((commentId: string) => {
    setComments(prev => prev.map(c => 
      c.id === commentId
        ? {
            ...c,
            upvotes: c.isUpvoted ? c.upvotes - 1 : c.upvotes + 1,
            isUpvoted: !c.isUpvoted,
          }
        : c
    ));
  }, []);

  // ============================================================================
  // RENDER
  // ============================================================================

  return (
    <div className="app">
      {/* Header with navigation and create button */}
      <Header
        userName={currentUser.displayName}
        onCreateClick={() => setIsCreateModalOpen(true)}
      />

      {/* Main content area */}
      <main className="app-main">
        <div className="app-container">
          {selectedDiscussion ? (
            // Single discussion view with comments
            <DiscussionDetail
              discussion={selectedDiscussion}
              comments={selectedDiscussionComments}
              isOwner={selectedDiscussion.authorId === currentUser.id}
              currentUserName={currentUser.displayName}
              onBack={() => setSelectedDiscussionId(null)}
              onEdit={() => setEditingDiscussion(selectedDiscussion)}
              onDelete={() => setDeletingDiscussionId(selectedDiscussion.id)}
              onUpvote={() => handleUpvoteDiscussion(selectedDiscussion.id)}
              onAddComment={handleAddComment}
              onUpvoteComment={handleUpvoteComment}
            />
          ) : (
            // Discussion feed view
            <>
              {/* Filter and sort controls */}
              <FilterBar
                filters={filters}
                sortBy={sortBy}
                availableTags={availableTags}
                resultCount={filteredDiscussions.length}
                onFilterChange={setFilters}
                onSortChange={setSortBy}
              />

              {/* Discussion cards */}
              <div className="discussion-feed">
                {filteredDiscussions.length === 0 ? (
                  <div className="discussion-feed-empty">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                    <h3>No discussions found</h3>
                    <p>Try adjusting your filters or start a new discussion!</p>
                    <button 
                      className="discussion-feed-empty-btn"
                      onClick={() => setIsCreateModalOpen(true)}
                    >
                      Start a Discussion
                    </button>
                  </div>
                ) : (
                  filteredDiscussions.map(discussion => (
                    <DiscussionCard
                      key={discussion.id}
                      discussion={discussion}
                      isOwner={discussion.authorId === currentUser.id}
                      onClick={() => setSelectedDiscussionId(discussion.id)}
                      onEdit={() => setEditingDiscussion(discussion)}
                      onDelete={() => setDeletingDiscussionId(discussion.id)}
                      onUpvote={() => handleUpvoteDiscussion(discussion.id)}
                    />
                  ))
                )}
              </div>
            </>
          )}
        </div>
      </main>

      {/* Create Discussion Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        size="large"
      >
        <DiscussionForm
          mode="create"
          onSubmit={handleCreateDiscussion}
          onCancel={() => setIsCreateModalOpen(false)}
        />
      </Modal>

      {/* Edit Discussion Modal */}
      <Modal
        isOpen={!!editingDiscussion}
        onClose={() => setEditingDiscussion(null)}
        size="large"
      >
        {editingDiscussion && (
          <DiscussionForm
            mode="edit"
            initialData={{
              title: editingDiscussion.title,
              content: editingDiscussion.content,
              category: editingDiscussion.category,
              tags: editingDiscussion.tags,
            }}
            onSubmit={handleEditDiscussion}
            onCancel={() => setEditingDiscussion(null)}
          />
        )}
      </Modal>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={!!deletingDiscussionId}
        title="Delete Discussion"
        message="Are you sure you want to delete this discussion? This action cannot be undone and all comments will be permanently removed."
        confirmText="Delete"
        cancelText="Cancel"
        isDestructive
        onConfirm={handleDeleteDiscussion}
        onCancel={() => setDeletingDiscussionId(null)}
      />
    </div>
  );
};

export default App;
