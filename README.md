# Knowledge Sharing Community Forum

A community-driven knowledge sharing platform built with React and TypeScript. This application enables users to browse topic-based discussions, ask questions, share insights, and engage in structured conversations.

## 🎯 Real-World Use Case

This forum is designed for **knowledge-sharing communities** where users can:
- Create and participate in topic-based discussions
- Ask questions and receive answers from community members
- Share insights, tutorials, and best practices
- Engage in threaded conversations with nested replies
- Discover popular and active discussions

**Example scenarios:**
- Developer communities sharing programming knowledge
- Educational platforms for student Q&A
- Professional communities discussing industry topics
- Hobbyist groups sharing tips and techniques

---

## ✨ Features

### 1. Create a Discussion
Users can create new discussion threads with:
- **Title**: A concise heading for the discussion
- **Description**: Rich text content with formatting support
- **Topic Category**: Choose from General, Technology, Science, Programming, Design, Career, Education, or Other
- **Tags**: Optional tags for additional categorization (up to 5)

**Implementation:**
- `DiscussionForm` component handles form state and validation
- Form uses controlled inputs with character limits
- Tags are dynamically added/removed with input field
- Modal overlay provides focused creation experience

### 2. Edit & Delete Discussions
Owners can modify or remove their discussions:
- **Edit**: Opens the same form pre-filled with existing data
- **Delete**: Shows a confirmation dialog before permanent removal

**Implementation:**
- Owner-only action buttons appear on hover
- `ConfirmDialog` component ensures deliberate deletion
- State updates cascade to remove related comments
- Seamless transition back to feed after deletion

### 3. Discussion Feed & Filters
Browse discussions with sorting and filtering:
- **Sort Options**: Newest, Most Active, Most Upvoted
- **Category Filter**: Filter by topic category
- **Tag Filter**: Click tags to filter discussions
- **Result Count**: Shows number of matching discussions

**Implementation:**
- `FilterBar` component manages filter state
- `useMemo` hooks efficiently compute filtered results
- Clear filters button resets to default view
- Empty state encourages starting new discussions

### 4. Reply & Comment System
Engage with discussions through comments:
- **Top-level Comments**: Reply directly to discussions
- **Nested Replies**: Reply to existing comments
- **Visual Hierarchy**: Clear indentation shows conversation structure
- **Collapse/Expand**: Hide lengthy reply threads

**Implementation:**
- `CommentThread` component renders recursively
- Maximum depth of 4 levels prevents extreme nesting
- Visual connector lines show reply relationships
- Reply form appears inline below target comment

### 5. Activity & Engagement Summary
Track discussion popularity and activity:
- **Upvotes**: Total upvote count with toggle functionality
- **Reply Count**: Number of comments and replies
- **Last Active**: Relative time of most recent activity
- **Popular Badge**: Highlights discussions with 30+ upvotes or 20+ replies
- **Active Badge**: Indicates activity within last 24 hours

**Implementation:**
- Engagement metrics displayed on cards and detail view
- Upvote toggling updates count in real-time
- Activity timestamps update with new comments
- Helper functions calculate badge eligibility

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

### Quick Start

1. **Double-click `start.bat`** (Windows)
   
   This will:
   - Check for Node.js installation
   - Install dependencies (first run only)
   - Start the development server
   - Open your default browser to the application

2. **Or run manually:**
   ```bash
   # Install dependencies
   npm install
   
   # Start development server
   npm start
   ```

3. **View the application:**
   
   Open [http://localhost:3000](http://localhost:3000) in your browser

---

## 📁 Project Structure

```
knowledge-sharing-forum/
├── public/
│   └── index.html          # HTML template with font imports
├── src/
│   ├── components/         # React UI components
│   │   ├── Header/         # Navigation header
│   │   ├── FilterBar/      # Sorting and filtering controls
│   │   ├── DiscussionCard/ # Discussion preview cards
│   │   ├── DiscussionForm/ # Create/edit discussion form
│   │   ├── DiscussionDetail/ # Full discussion view
│   │   ├── CommentThread/  # Nested comment display
│   │   ├── Modal/          # Reusable modal overlay
│   │   ├── ConfirmDialog/  # Confirmation dialog
│   │   └── index.ts        # Component exports
│   ├── data/
│   │   └── mockData.ts     # Sample data for demonstration
│   ├── types/
│   │   └── index.ts        # TypeScript type definitions
│   ├── utils/
│   │   └── helpers.ts      # Utility functions
│   ├── App.tsx             # Main application component
│   ├── App.css             # Global styles with design documentation
│   └── index.tsx           # Application entry point
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── start.bat               # Windows startup script
└── README.md               # This documentation
```

---

## 🎨 Design System

### Color Palette

| Purpose | Color | Hex |
|---------|-------|-----|
| Background | Light Gray | `#F9FAFB` |
| Surface | White | `#FFFFFF` |
| Primary Text | Dark Gray | `#1F2937` |
| Secondary Text | Medium Gray | `#6B7280` |
| Primary Accent | Blue | `#3B82F6` |
| Success | Green | `#10B981` |
| Warning | Amber | `#F59E0B` |
| Danger | Red | `#DC2626` |

### Typography

- **Font Family**: Inter (Google Fonts)
- **Base Size**: 16px
- **Scale**: 12px → 28px
- **Weights**: 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold)

### Spacing

Based on 8px grid system:
- Component gaps: 16-24px
- Card padding: 20-28px
- Section spacing: 24-32px

---

## 🛠 Technical Details

### Technologies Used

- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe development
- **CSS3**: Modern styling with CSS variables
- **Create React App**: Build tooling and configuration

### Key Implementation Patterns

1. **State Management**: Local state with `useState` and memoization with `useMemo`
2. **Component Composition**: Reusable, composable components
3. **Recursive Components**: `CommentThread` renders nested replies
4. **Controlled Forms**: Full control over form inputs with validation
5. **Optimistic UI**: Immediate feedback for user actions

### Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## 📝 Code Documentation

All components include comprehensive comments explaining:
- Component purpose and features
- Props and their types
- Layout structure and spacing rules
- Color and typography choices
- Interaction patterns

See individual component files for detailed documentation.

---

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start development server |
| `npm run build` | Create production build |
| `npm test` | Run tests |

---

## 📄 License

This project is for demonstration purposes. Feel free to use and modify for your own projects.

---

## 🙏 Acknowledgments

- **Inter Font**: Beautiful, readable typeface by Rasmus Andersson
- **React Team**: For the excellent framework and documentation
- **TypeScript**: For bringing type safety to JavaScript
