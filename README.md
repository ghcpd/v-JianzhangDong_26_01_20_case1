# Knowledge Sharing Community Forum UI

A minimal, content-first React + TypeScript interface that simulates a real-world knowledge sharing community. Users can create, edit, delete, filter, and reply to topic-based discussions with nested threads and engagement signals.

## Real-world Use Case
A team-friendly forum where people can start topic-first threads, add rich descriptions, tag them, and keep momentum through nested replies and activity cues.

## Features
1. **Create a Discussion** — Title, rich-text-ish description (bold/italic markers), topic select, and optional tags (comma separated).
2. **Edit & Delete Discussions** — Inline edit state and a confirmation dialog before delete.
3. **Discussion Feed & Filters** — Feed sorted by newest, most active, or most upvoted; filters by topic or tag.
4. **Reply & Comment System** — Nested replies with indentation and inline reply boxes per node.
5. **Activity & Engagement Summary** — Reply counts, last active time, upvote signal, and a “Popular” badge for high-signal threads.

## Project Structure
- `src/App.tsx` — UI logic, sample data, create/edit/delete, sorting/filtering, nested replies, and activity signals.
- `src/types.ts` — Shared TypeScript models for discussions and replies.
- `src/styles.css` — Layout, spacing scale, typography, color system, and interaction states.
- `index.html` — Font imports and root mounting point.
- `vite.config.ts`, `tsconfig*.json`, `package.json` — Build and tooling configuration.
- `start.bat` — One-click Windows launcher that installs dependencies if missing and opens the app.

## Getting Started (Windows)
1. Install **Node.js 18+** from https://nodejs.org if you don’t have it.
2. Double-click `start.bat` (or run it from a terminal). It will:
   - Verify Node is available.
   - Run `npm install` if `node_modules` is missing.
   - Start Vite in dev mode and open the app in your default browser.

You can also run manually:
```bash
npm install
npm run dev -- --open
```

## Interaction Notes
- **Formatting:** Descriptions and replies accept `**bold**` and `*italic*`; line breaks are preserved.
- **Sorting:**
  - *Newest* — creation time.
  - *Most active* — reply volume and recency.
  - *Most upvoted* — by `upvotes` field.
- **Filters:** Combine topic and tag filters to narrow the feed.
- **Deletion:** Requires confirmation to prevent accidental loss.

## Design System (quick reference)
- Typeface: DM Sans (UI) + Source Serif 4 (titles) for a calm, readable hierarchy.
- Spacing: 4px grid with common steps (8, 12, 16, 20, 24, 32, 48).
- Colors: Light background (#f7f7f9), ink (#1f2430), accent (#2f6fed), soft accent (#e0e7ff), borders (#e1e5ec).
- Interaction: Subtle shadow for panels, crisp focus rings in accent color, elevated primary buttons.

## Notes on Data
All data is in-memory sample seed data. Refreshing the page resets the state; hook it up to an API or persistence layer as needed.
