/**
 * ============================================================================
 * HEADER COMPONENT
 * ============================================================================
 * 
 * The main navigation header for the Knowledge Sharing Forum.
 * 
 * Layout Structure:
 * - Fixed at top with subtle shadow for depth
 * - Uses flexbox for horizontal layout
 * - Logo/brand on left, actions on right
 * 
 * Spacing Rules:
 * - Horizontal padding: 24px (matches container padding)
 * - Vertical padding: 16px for comfortable click targets
 * - Gap between items: 16px
 */

import React from 'react';
import './Header.css';

interface HeaderProps {
  /** Callback when "Create Discussion" button is clicked */
  onCreateClick: () => void;
  /** Current user display name */
  userName: string;
}

/**
 * Header component displaying the forum branding and primary actions
 */
const Header: React.FC<HeaderProps> = ({ onCreateClick, userName }) => {
  return (
    <header className="header">
      {/* Container constrains content width on large screens */}
      <div className="header-container">
        {/* Brand section with logo and site name */}
        <div className="header-brand">
          {/* 
            Logo icon - using a simple book/knowledge icon
            Could be replaced with an actual SVG logo in production
          */}
          <div className="header-logo">
            <svg 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
              strokeLinecap="round" 
              strokeLinejoin="round"
              className="header-logo-icon"
            >
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
          </div>
          <div className="header-title-group">
            <h1 className="header-title">Knowledge Forum</h1>
            <span className="header-subtitle">Community Hub</span>
          </div>
        </div>
        
        {/* Actions section with user info and create button */}
        <div className="header-actions">
          {/* Search placeholder - could be expanded into full search */}
          <div className="header-search">
            <svg 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
              className="header-search-icon"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <span className="header-search-text">Search discussions...</span>
          </div>
          
          {/* Primary action button for creating new discussion */}
          <button 
            className="header-create-btn"
            onClick={onCreateClick}
            aria-label="Create new discussion"
          >
            <svg 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
              className="header-create-icon"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            <span className="header-create-text">New Discussion</span>
          </button>
          
          {/* User avatar/info */}
          <div className="header-user" title={userName}>
            <div className="header-avatar">
              {userName.charAt(0).toUpperCase()}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
