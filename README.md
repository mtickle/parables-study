# Parables42

A fast, mobile-first reference guide to **all 42 parables of Jesus** in the Gospels, designed for youth groups, small group discussions, and personal study.

Live at: **[parablesapp.com](https://parablesapp.com)**

---

## Features

- **All 42 Parables at a Glance** — Organized into 8 thematic categories with Bible references, main points, and practical takeaways.
- **Instant Search & Filtering** — Filter by Gospel (**Matthew**, **Mark**, **Luke**), topic category, or keyword search.
- **Favorites (No Login Required)** — Save your favorite parables locally using `localStorage` for quick access later.
- **Random Picker** — Tap **Random** to pull up a parable for quick devotionals or youth group icebreakers.
- **Light & Dark Mode** — Automatically respects system preferences with a manual toggle saved locally.
- **Direct Scripture Links** — Jump straight from any parable card to the full passage on BibleGateway (ESV).
- **Installable PWA** — Add to your home screen on iOS or Android for an app-like experience.

---

## Tech Stack

- **React** + **Vite**
- **Tailwind CSS**
- **vite-plugin-pwa** (Progressive Web App support)
- **GitHub Pages** (Custom domain with automated deployment)

---

## Getting Started

```bash
# Install dependencies
npm install

# Run the local dev server
npm run dev

# Build for production
npm run build
```

### Project Structure

```text
├── public/
│   ├── CNAME             # Custom domain for GitHub Pages
│   ├── favicon.png
│   ├── pwa-192x192.png
│   └── pwa-512x512.png
├── src/
│   ├── data/
│   │   └── parables.json # Structured data for all 42 parables
│   ├── App.jsx           # Main UI, filtering, modal, and theme logic
│   └── main.jsx
└── vite.config.js        # Vite + PWA manifest configuration
```

---

## Credits & Contact

- Content based on _Parables at a Glance_ by [Peace with God](https://peacewithgodbible.com). Read each passage in your own Bible.
- Questions or feedback? Reach out at [info@parablesapp.com](mailto:info@parablesapp.com).
