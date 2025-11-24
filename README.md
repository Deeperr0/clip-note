# 📎 ClipNote – Chrome Extension for Saving Web Snippets

ClipNote is a lightweight Chrome extension that lets you save highlighted text from any webpage with a single right-click.  
Your notes are organized automatically, searchable, synced across devices, and accessible from a clean popup interface or a full-page view.

This project was built to improve my frontend skills, understand Chrome Extension architecture, and publish a real product used by others.

---

## Features

- **Right-click to Save** — highlight text → right-click → _Save to ClipNote_
- **Organized by Date** — Today, Yesterday, This Week, Last Week, Earlier
- **Search Bar** — instantly filter all saved notes
- **Expandable Collections** — collapse or expand note groups
- **Open Source Link** — jump back to the webpage the note came from
- **Delete Notes** — with optional delete confirmation
- **Settings Panel** — toggle creation dates + delete confirmation
- **Chrome Sync Storage** — notes automatically sync across devices
- **LocalStorage Fallback** for development mode
- **Modern UI** — built with Tailwind CSS, responsive, clean, readable

---

## Tech Stack

- **React + TypeScript**
- **Tailwind CSS v4**
- **Chrome Extensions Manifest V3**
- **Vite**
- **Chrome Storage Sync**
- **Context Menus API**
- **Service Worker background script**
- **Google Fonts (Dancing Script, Source Sans 3)**

---

## What I Learned

This project strengthened several technical and architectural skills:

### Chrome Extension Development

- How Manifest V3 works (service workers, restricted APIs)
- Creating context menu listeners for user-initiated events
- Opening the popup programmatically with `chrome.action.openPopup()`
- Using `chrome.tabs` safely and minimally
- Deploying extensions to the Chrome Web Store

### State Management & React Patterns

- Using derived state vs stored state (search filtering with `useMemo`)
- Clean component patterns for collapsible UI sections
- Handling UI differences between development mode and extension mode

### Storage & Persistence

- Using **Chrome Storage Sync** to persist data across devices
- Implementing a safe **localStorage fallback** for UI development
- Structuring note objects with timestamps and metadata

### UI/UX Design

- Designing a compact popup that remains readable and functional
- Implementing a full-page view for long-form note-reading
- Creating a consistent icon system (SVG components)
- Building accessible buttons and focus states

### Publishing Workflow

- Packaging the extension with Vite
- Bundling a production-ready `dist` folder
- Meeting Chrome Web Store screenshot and asset requirements

---

## Installation (Developer Mode)

1. Clone the repository
2. Install dependencies
   ```bash
   npm install
   ```
3. Build the extension
   ```bash
   npm run build
   ```
4. Open chrome://extensions/
5. Enable Developer Mode
6. Click Load unpacked
7. Select the dist/ folder

### Privacy

ClipNote stores your notes only in Chrome’s local/sync storage.
No external servers, no tracking, no analytics.

Read the full [Privacy Policy](./PRIVACY.md)

### Future Improvements

- Custom note categories
- Keyboard shortcuts
- Export notes to markdown
- Pin important notes
- Dark mode

### Contact

If you have questions, suggestions, or want to report an issue please open an issue on the GitHub repository.

### Support

If you find ClipNote useful, consider starring the repository!
It helps others discover the project and supports continued development.
