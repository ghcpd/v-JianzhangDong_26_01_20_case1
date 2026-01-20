/**
 * Main Application Component
 * 
 * This is the root component that manages the application state and coordinates
 * between different views (Discussion Feed, Create/Edit, Discussion Detail).
 * 
 * Layout Structure:
 * - Header with app title and navigation
 * - Main content area that switches between different views
 * - Clean, single-page application flow
 */

import React, { useState } from 'react';
import { Discussion, FilterCriteria, SortOption, TopicCategory } from './types';
import { initialDiscussions } from './mockData';
import DiscussionFeed from './components/DiscussionFeed';
import DiscussionDetail from './components/DiscussionDetail';
import CreateEditDiscussion from './components/CreateEditDiscussion';
import './App.css';

/**
 * View modes for the application
 */
type ViewMode = 'feed' | 'detail' | 'create' | 'edit';

const App: React.FC = () => {
  // State management for discussions
  const [discussions, setDiscussions] = useState<Discussion[]>(initialDiscussions);
  
  // Current view and selected discussion
  const [currentView, setCurrentView] = useState<ViewMode>('feed');
  const [selectedDiscussionId, setSelectedDiscussionId] = useState<string | null>(null);
  
  // Filter and sort criteria
  const [filterCriteria, setFilterCriteria] = useState<FilterCriteria>({
    category: 'All',
    tags: [],
    sortBy: 'newest' as SortOption
  });

  /**
   * Handler: Create a new discussion
   */
  const handleCreateDiscussion = (discussion: Omit<Discussion, 'id' | 'timestamp' | 'lastActiveTime' | 'replies' | 'upvotes' | 'views'>) => {
    const newDiscussion: Discussion = {
      ...discussion,
      id: Date.now().toString(),
      timestamp: new Date(),
      lastActiveTime: new Date(),
      replies: [],
      upvotes: 0,
      views: 0
    };
    setDiscussions([newDiscussion, ...discussions]);
    setCurrentView('feed');
  };

  /**
   * Handler: Update an existing discussion
   */
  const handleUpdateDiscussion = (updatedDiscussion: Discussion) => {
    setDiscussions(discussions.map(d => 
      d.id === updatedDiscussion.id ? updatedDiscussion : d
    ));
    setCurrentView('feed');
  };

  /**
   * Handler: Delete a discussion with confirmation
   */
  const handleDeleteDiscussion = (id: string) => {
    if (window.confirm('Are you sure you want to delete this discussion? This action cannot be undone.')) {
      setDiscussions(discussions.filter(d => d.id !== id));
      setCurrentView('feed');
    }
  };

  /**
   * Handler: View discussion details
   */
  const handleViewDiscussion = (id: string) => {
    setSelectedDiscussionId(id);
    setCurrentView('detail');
    
    // Increment view count
    setDiscussions(discussions.map(d => 
      d.id === id ? { ...d, views: d.views + 1 } : d
    ));
  };

  /**
   * Handler: Edit a discussion
   */
  const handleEditDiscussion = (id: string) => {
    setSelectedDiscussionId(id);
    setCurrentView('edit');
  };

  /**
   * Handler: Add a reply to a discussion
   */
  const handleAddReply = (discussionId: string, content: string, parentId: string | null) => {
    const newReply = {
      id: `r${Date.now()}`,
      author: 'Current User', // In a real app, this would be the logged-in user
      content,
      timestamp: new Date(),
      parentId,
      upvotes: 0
    };

    setDiscussions(discussions.map(d => {
      if (d.id === discussionId) {
        return {
          ...d,
          replies: [...d.replies, newReply],
          lastActiveTime: new Date()
        };
      }
      return d;
    }));
  };

  /**
   * Handler: Navigate back to feed
   */
  const handleBackToFeed = () => {
    setCurrentView('feed');
    setSelectedDiscussionId(null);
  };

  // Get the currently selected discussion
  const selectedDiscussion = selectedDiscussionId 
    ? discussions.find(d => d.id === selectedDiscussionId) 
    : null;

  return (
    <div className="app">
      {/* Application Header */}
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title" onClick={handleBackToFeed}>
            💡 Knowledge Sharing Forum
          </h1>
          <p className="app-subtitle">Share insights, ask questions, and learn together</p>
        </div>
        {currentView === 'feed' && (
          <button 
            className="btn btn-primary create-btn"
            onClick={() => setCurrentView('create')}
          >
            + New Discussion
          </button>
        )}
      </header>

      {/* Main Content Area */}
      <main className="app-main">
        {/* Discussion Feed View */}
        {currentView === 'feed' && (
          <DiscussionFeed
            discussions={discussions}
            filterCriteria={filterCriteria}
            onFilterChange={setFilterCriteria}
            onViewDiscussion={handleViewDiscussion}
            onEditDiscussion={handleEditDiscussion}
            onDeleteDiscussion={handleDeleteDiscussion}
          />
        )}

        {/* Discussion Detail View */}
        {currentView === 'detail' && selectedDiscussion && (
          <DiscussionDetail
            discussion={selectedDiscussion}
            onBack={handleBackToFeed}
            onEdit={() => handleEditDiscussion(selectedDiscussion.id)}
            onDelete={() => handleDeleteDiscussion(selectedDiscussion.id)}
            onAddReply={handleAddReply}
          />
        )}

        {/* Create Discussion View */}
        {currentView === 'create' && (
          <CreateEditDiscussion
            mode="create"
            onSave={handleCreateDiscussion}
            onCancel={handleBackToFeed}
          />
        )}

        {/* Edit Discussion View */}
        {currentView === 'edit' && selectedDiscussion && (
          <CreateEditDiscussion
            mode="edit"
            discussion={selectedDiscussion}
            onSave={handleUpdateDiscussion}
            onCancel={handleBackToFeed}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>© 2026 Knowledge Sharing Forum • Built with React & TypeScript</p>
      </footer>
    </div>
  );
};

export default App;
