/**
 * CreateEditDiscussion Component
 * 
 * Form component for creating new discussions or editing existing ones.
 * 
 * Features:
 * - Title input with validation
 * - Rich text description (textarea with formatting support)
 * - Category selection
 * - Tag management (add/remove tags)
 * - Form validation
 * - Save and cancel actions
 * 
 * Layout: Clean form design with clear labels and helpful placeholders
 */

import React, { useState, useEffect } from 'react';
import { Discussion, TopicCategory } from '../types';
import './CreateEditDiscussion.css';

interface CreateEditDiscussionProps {
  mode: 'create' | 'edit';
  discussion?: Discussion;
  onSave: (discussion: any) => void;
  onCancel: () => void;
}

const CreateEditDiscussion: React.FC<CreateEditDiscussionProps> = ({
  mode,
  discussion,
  onSave,
  onCancel
}) => {
  const categories: TopicCategory[] = ['Technology', 'Science', 'Business', 'Design', 'Health', 'Education', 'General'];

  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<TopicCategory>('General');
  const [tags, setTags] = useState<string[]>([]);
  const [currentTag, setCurrentTag] = useState('');
  const [author, setAuthor] = useState('Current User');

  // Validation errors
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  /**
   * Initialize form with existing discussion data in edit mode
   */
  useEffect(() => {
    if (mode === 'edit' && discussion) {
      setTitle(discussion.title);
      setDescription(discussion.description);
      setCategory(discussion.category);
      setTags(discussion.tags);
      setAuthor(discussion.author);
    }
  }, [mode, discussion]);

  /**
   * Validate form fields
   */
  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!title.trim()) {
      newErrors.title = 'Title is required';
    } else if (title.length < 10) {
      newErrors.title = 'Title must be at least 10 characters';
    }

    if (!description.trim()) {
      newErrors.description = 'Description is required';
    } else if (description.length < 50) {
      newErrors.description = 'Description must be at least 50 characters';
    }

    if (!author.trim()) {
      newErrors.author = 'Author name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle form submission
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    if (mode === 'edit' && discussion) {
      // Update existing discussion
      onSave({
        ...discussion,
        title,
        description,
        category,
        tags,
        author
      });
    } else {
      // Create new discussion
      onSave({
        title,
        description,
        category,
        tags,
        author
      });
    }
  };

  /**
   * Add a tag to the discussion
   */
  const handleAddTag = () => {
    const trimmedTag = currentTag.trim();
    if (trimmedTag && !tags.includes(trimmedTag)) {
      setTags([...tags, trimmedTag]);
      setCurrentTag('');
    }
  };

  /**
   * Remove a tag from the discussion
   */
  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  /**
   * Handle tag input key press (Enter to add)
   */
  const handleTagKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag();
    }
  };

  return (
    <div className="create-edit-discussion">
      <div className="form-container">
        <div className="form-header">
          <h2>{mode === 'create' ? '✨ Create New Discussion' : '✏️ Edit Discussion'}</h2>
          <p className="form-subtitle">
            {mode === 'create' 
              ? 'Share your knowledge and start a conversation with the community'
              : 'Update your discussion details'
            }
          </p>
        </div>

        <form onSubmit={handleSubmit} className="discussion-form">
          {/* Author Field */}
          <div className="form-group">
            <label htmlFor="author" className="form-label">
              Your Name <span className="required">*</span>
            </label>
            <input
              id="author"
              type="text"
              className={`form-input ${errors.author ? 'error' : ''}`}
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Enter your name"
            />
            {errors.author && <span className="error-message">{errors.author}</span>}
          </div>

          {/* Title Field */}
          <div className="form-group">
            <label htmlFor="title" className="form-label">
              Discussion Title <span className="required">*</span>
            </label>
            <input
              id="title"
              type="text"
              className={`form-input ${errors.title ? 'error' : ''}`}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter a clear, descriptive title (min. 10 characters)"
            />
            {errors.title && <span className="error-message">{errors.title}</span>}
            <span className="char-count">{title.length} characters</span>
          </div>

          {/* Category Field */}
          <div className="form-group">
            <label htmlFor="category" className="form-label">
              Category <span className="required">*</span>
            </label>
            <select
              id="category"
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value as TopicCategory)}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <span className="field-hint">Choose the most relevant category for your discussion</span>
          </div>

          {/* Description Field (Rich Text) */}
          <div className="form-group">
            <label htmlFor="description" className="form-label">
              Description <span className="required">*</span>
            </label>
            <textarea
              id="description"
              className={`form-textarea ${errors.description ? 'error' : ''}`}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide detailed information about your topic. You can include examples, context, and specific questions. (min. 50 characters)"
              rows={10}
            />
            {errors.description && <span className="error-message">{errors.description}</span>}
            <span className="char-count">{description.length} characters</span>
          </div>

          {/* Tags Field */}
          <div className="form-group">
            <label htmlFor="tags" className="form-label">
              Tags (Optional)
            </label>
            <div className="tag-input-container">
              <input
                id="tags"
                type="text"
                className="form-input"
                value={currentTag}
                onChange={(e) => setCurrentTag(e.target.value)}
                onKeyPress={handleTagKeyPress}
                placeholder="Add relevant tags (press Enter to add)"
              />
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleAddTag}
              >
                Add Tag
              </button>
            </div>
            <span className="field-hint">Tags help others find your discussion</span>
            
            {/* Display added tags */}
            {tags.length > 0 && (
              <div className="tags-list">
                {tags.map(tag => (
                  <span key={tag} className="tag-item">
                    {tag}
                    <button
                      type="button"
                      className="tag-remove"
                      onClick={() => handleRemoveTag(tag)}
                      aria-label={`Remove ${tag}`}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Form Actions */}
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {mode === 'create' ? '✨ Create Discussion' : '💾 Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateEditDiscussion;
