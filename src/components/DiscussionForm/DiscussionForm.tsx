/**
 * ============================================================================
 * DISCUSSION FORM COMPONENT
 * ============================================================================
 * 
 * Form component for creating and editing discussions.
 * Supports rich text editing, category selection, and tag input.
 * 
 * Features:
 * - Title input with character count
 * - Rich text editor for content (simplified textarea with formatting hints)
 * - Category dropdown
 * - Tag input with add/remove functionality
 * 
 * Accessibility:
 * - All inputs have associated labels
 * - Error states are announced to screen readers
 * - Form can be submitted via Enter key or button
 */

import React, { useState, useEffect } from 'react';
import { DiscussionFormData, TopicCategory, TOPIC_CONFIGS } from '../../types';
import './DiscussionForm.css';

interface DiscussionFormProps {
  /** Initial form data for editing, undefined for new discussions */
  initialData?: DiscussionFormData;
  /** Form mode - affects button labels and behavior */
  mode: 'create' | 'edit';
  /** Callback when form is submitted with valid data */
  onSubmit: (data: DiscussionFormData) => void;
  /** Callback when form is cancelled */
  onCancel: () => void;
}

// Maximum lengths for form fields
const MAX_TITLE_LENGTH = 150;
const MAX_CONTENT_LENGTH = 5000;
const MAX_TAGS = 5;

/**
 * DiscussionForm provides a form for creating or editing discussions
 */
const DiscussionForm: React.FC<DiscussionFormProps> = ({
  initialData,
  mode,
  onSubmit,
  onCancel,
}) => {
  // Form state
  const [title, setTitle] = useState(initialData?.title || '');
  const [content, setContent] = useState(initialData?.content || '');
  const [category, setCategory] = useState<TopicCategory>(initialData?.category || 'general');
  const [tags, setTags] = useState<string[]>(initialData?.tags || []);
  const [tagInput, setTagInput] = useState('');
  
  // Validation state
  const [errors, setErrors] = useState<{ title?: string; content?: string }>({});
  const [touched, setTouched] = useState<{ title?: boolean; content?: boolean }>({});

  // Reset form when initialData changes (e.g., switching between edit targets)
  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setContent(initialData.content);
      setCategory(initialData.category);
      setTags(initialData.tags);
    }
  }, [initialData]);

  /**
   * Validate form fields
   * Returns true if form is valid
   */
  const validateForm = (): boolean => {
    const newErrors: { title?: string; content?: string } = {};
    
    if (!title.trim()) {
      newErrors.title = 'Title is required';
    } else if (title.length > MAX_TITLE_LENGTH) {
      newErrors.title = `Title must be less than ${MAX_TITLE_LENGTH} characters`;
    }
    
    if (!content.trim()) {
      newErrors.content = 'Content is required';
    } else if (content.length > MAX_CONTENT_LENGTH) {
      newErrors.content = `Content must be less than ${MAX_CONTENT_LENGTH} characters`;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle form submission
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mark all fields as touched
    setTouched({ title: true, content: true });
    
    if (validateForm()) {
      // Wrap plain text content in paragraph tags for rich text display
      const formattedContent = content.includes('<') ? content : `<p>${content}</p>`;
      
      onSubmit({
        title: title.trim(),
        content: formattedContent,
        category,
        tags,
      });
    }
  };

  /**
   * Handle adding a new tag
   */
  const handleAddTag = () => {
    const newTag = tagInput.trim().toLowerCase().replace(/[^a-z0-9-]/g, '-');
    
    if (newTag && !tags.includes(newTag) && tags.length < MAX_TAGS) {
      setTags([...tags, newTag]);
      setTagInput('');
    }
  };

  /**
   * Handle tag input key press (Enter to add)
   */
  const handleTagKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag();
    }
  };

  /**
   * Handle removing a tag
   */
  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  return (
    <form className="discussion-form" onSubmit={handleSubmit}>
      {/* Form Header */}
      <div className="discussion-form-header">
        <h2 className="discussion-form-title">
          {mode === 'create' ? 'Start a New Discussion' : 'Edit Discussion'}
        </h2>
        <p className="discussion-form-subtitle">
          {mode === 'create' 
            ? 'Share your knowledge, ask questions, or start a conversation.'
            : 'Update your discussion details below.'}
        </p>
      </div>

      {/* Title Input */}
      <div className="discussion-form-field">
        <label htmlFor="discussion-title" className="discussion-form-label">
          Title <span className="required">*</span>
        </label>
        <input
          id="discussion-title"
          type="text"
          className={`discussion-form-input ${errors.title && touched.title ? 'has-error' : ''}`}
          placeholder="What would you like to discuss?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={() => setTouched({ ...touched, title: true })}
          maxLength={MAX_TITLE_LENGTH}
          aria-describedby={errors.title ? 'title-error' : 'title-count'}
        />
        <div className="discussion-form-field-footer">
          {errors.title && touched.title ? (
            <span id="title-error" className="discussion-form-error" role="alert">
              {errors.title}
            </span>
          ) : (
            <span id="title-count" className="discussion-form-char-count">
              {title.length}/{MAX_TITLE_LENGTH}
            </span>
          )}
        </div>
      </div>

      {/* Category Select */}
      <div className="discussion-form-field">
        <label htmlFor="discussion-category" className="discussion-form-label">
          Category <span className="required">*</span>
        </label>
        <select
          id="discussion-category"
          className="discussion-form-select"
          value={category}
          onChange={(e) => setCategory(e.target.value as TopicCategory)}
        >
          {TOPIC_CONFIGS.map((topic) => (
            <option key={topic.value} value={topic.value}>
              {topic.label}
            </option>
          ))}
        </select>
      </div>

      {/* Content Textarea */}
      <div className="discussion-form-field">
        <label htmlFor="discussion-content" className="discussion-form-label">
          Description <span className="required">*</span>
        </label>
        <textarea
          id="discussion-content"
          className={`discussion-form-textarea ${errors.content && touched.content ? 'has-error' : ''}`}
          placeholder="Provide details, context, or ask your question here. You can use basic HTML formatting like <b>, <i>, <ul>, <li>..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onBlur={() => setTouched({ ...touched, content: true })}
          maxLength={MAX_CONTENT_LENGTH}
          rows={8}
          aria-describedby={errors.content ? 'content-error' : 'content-count'}
        />
        <div className="discussion-form-field-footer">
          {errors.content && touched.content ? (
            <span id="content-error" className="discussion-form-error" role="alert">
              {errors.content}
            </span>
          ) : (
            <span id="content-count" className="discussion-form-char-count">
              {content.length}/{MAX_CONTENT_LENGTH}
            </span>
          )}
        </div>
      </div>

      {/* Tags Input */}
      <div className="discussion-form-field">
        <label htmlFor="discussion-tags" className="discussion-form-label">
          Tags <span className="optional">(optional, max {MAX_TAGS})</span>
        </label>
        <div className="discussion-form-tags-container">
          {/* Existing tags */}
          {tags.map((tag) => (
            <span key={tag} className="discussion-form-tag">
              #{tag}
              <button
                type="button"
                className="discussion-form-tag-remove"
                onClick={() => handleRemoveTag(tag)}
                aria-label={`Remove tag ${tag}`}
              >
                ×
              </button>
            </span>
          ))}
          
          {/* Tag input */}
          {tags.length < MAX_TAGS && (
            <div className="discussion-form-tag-input-wrapper">
              <input
                id="discussion-tags"
                type="text"
                className="discussion-form-tag-input"
                placeholder="Add a tag..."
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleTagKeyDown}
                onBlur={handleAddTag}
              />
            </div>
          )}
        </div>
        <p className="discussion-form-hint">
          Press Enter to add a tag. Tags help others find your discussion.
        </p>
      </div>

      {/* Form Actions */}
      <div className="discussion-form-actions">
        <button
          type="button"
          className="discussion-form-btn discussion-form-btn-cancel"
          onClick={onCancel}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="discussion-form-btn discussion-form-btn-submit"
        >
          {mode === 'create' ? 'Create Discussion' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
};

export default DiscussionForm;
