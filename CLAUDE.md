# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a memorial website project for Lisa Furrow consisting of two main components:
1. **Python scraper** (`scraper.py`) - Scrapes blog posts from Lisa Furrow's Blogspot blog
2. **Next.js website** (`website-nextjs/`) - Memorial website displaying blog posts, media, and organizations she supported

## Project Structure

### Root Level
- `scraper.py` - BeautifulSoup-based web scraper that extracts blog posts from lisafurrow.blogspot.com and saves them as text files
- `venv/` - Python virtual environment for the scraper
- `website-nextjs/` - Next.js 16 application (App Router architecture)

### Next.js Application Architecture

The website uses **Next.js 16 with App Router** and has a hybrid routing structure:
- **App Router**: Primary routing in `app/` directory for main pages (Home, About, Organizations, Media, Give)
- **Pages Router**: Legacy `pages/post/[postId].tsx` for dynamic blog post routes using `getStaticPaths` and `getStaticProps`

**Key Components:**
- `app/layout.tsx` - Root layout with Header component and Geist fonts
- `app/page.tsx` - Homepage that reads and displays 3 random posts from `public/posts/`
- `pages/post/[postId].tsx` - Dynamic route for individual blog posts (statically generated)
- `components/Header.tsx` - Fixed navigation header
- `public/posts/` - Directory containing scraped blog posts as `.txt` files (created by scraper.py)

**Data Flow:**
- Posts are scraped by `scraper.py` and saved as text files
- The Next.js app reads posts directly from the filesystem using `fs` and `path` modules
- Homepage uses async Server Components to fetch and display random posts
- Individual post pages are statically generated at build time

**Styling:**
- Tailwind CSS v4 with custom theme defined in `app/globals.css`
- Custom color scheme using OKLCH color space with CSS variables
- Dark mode support configured via `.dark` class
- Primary color: `oklch(0.75 0.15 80)` (warm tone)
- Secondary color: `oklch(0.98 0.01 100)` (light background)

## Development Commands

### Python Scraper
```bash
# Activate virtual environment
source venv/bin/activate

# Run scraper (saves posts to posts/ directory)
python scraper.py

# Install dependencies
pip install requests beautifulsoup4
```

### Next.js Website
**IMPORTANT:** All commands must be run from the `website-nextjs/` directory (not the root):

```bash
# Change to the Next.js directory first
cd website-nextjs

# Install dependencies
npm install

# Run development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## Important Notes

- **Posts Directory:** The scraper creates a `posts/` directory in the root, but the Next.js app expects posts in `website-nextjs/public/posts/`. You may need to copy or move the scraped posts to the correct location.

- **Hybrid Routing:** The app uses both App Router and Pages Router. Individual blog posts still use the Pages Router pattern with `getStaticPaths`/`getStaticProps` for static generation.

- **File-based Content:** Blog posts are stored as plain `.txt` files with the post title as the filename. The app reads these directly from the filesystem at build time.

- **TypeScript Configuration:** Uses `@/*` path alias for imports, targeting ES2017 with strict mode enabled.

- **shadcn/ui Configuration:** The project uses shadcn/ui with the "new-york" style. Components are in `components/ui/` and use the `cn()` utility from `lib/utils.ts` for class merging.

- **Dependencies:**
  - Next.js 16.0.1
  - React 19.2.0
  - Tailwind CSS v4
  - lucide-react for icons
  - class-variance-authority, clsx, tailwind-merge for styling utilities
