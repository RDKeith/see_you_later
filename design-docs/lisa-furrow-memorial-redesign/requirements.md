# Lisa Furrow Memorial Site - UI Component Requirements

**Project:** Memorial website redesign with blog post listing, search, favorites, and filtering
**Date:** 2025-12-03
**Context:** Next.js 16 with App Router, shadcn/ui (new-york style), 57 blog posts

---

## Executive Summary

This document outlines the complete UI component requirements for redesigning the Lisa Furrow memorial website. The design focuses on creating a warm, Christian-themed interface for women, with robust search functionality, favorites management, category filtering, and responsive navigation.

**Current State:**
- Next.js 16 with App Router
- shadcn/ui configured (new-york style, neutral base color, OKLCH color space)
- Only Card component installed
- 57 blog posts stored as `.txt` files in `public/posts/`
- Warm color scheme: Primary `oklch(0.75 0.15 80)`, Secondary `oklch(0.98 0.01 100)`

---

## 1. shadcn/ui Components Required

### Core UI Components (Install via shadcn CLI)

```bash
# Navigation & Layout
npx shadcn@latest add button
npx shadcn@latest add navigation-menu
npx shadcn@latest add separator
npx shadcn@latest add sheet  # Mobile sidebar/menu

# Search & Filtering
npx shadcn@latest add input
npx shadcn@latest add badge
npx shadcn@latest add command  # Advanced search command palette
npx shadcn@latest add popover  # For filter dropdowns

# Blog Post Display
npx shadcn@latest add card  # Already installed
npx shadcn@latest add skeleton  # Loading states
npx shadcn@latest add scroll-area  # Smooth scrolling for post content

# Pagination
npx shadcn@latest add pagination

# Favorites & Interactions
npx shadcn@latest add toggle  # Heart icon toggle
npx shadcn@latest add tooltip  # Helpful hover states

# Dialogs & Modals
npx shadcn@latest add dialog  # For full post view or confirmations
npx shadcn@latest add alert-dialog  # Confirmations (e.g., clear favorites)

# Accessibility & Feedback
npx shadcn@latest add toast  # Success/error notifications
npx shadcn@latest add progress  # Search/loading indicators

# Optional Advanced Features
npx shadcn@latest add dropdown-menu  # User menu, filter options
npx shadcn@latest add tabs  # Alternative view modes (grid/list)
npx shadcn@latest add breadcrumb  # Post view navigation
```

### Component Usage Matrix

| Component | Primary Use Case | Pages/Features |
|-----------|------------------|----------------|
| **Button** | Primary actions, navigation, favorites toggle | All pages |
| **Navigation Menu** | Main site navigation | Header component |
| **Sheet** | Mobile responsive menu | Header (mobile) |
| **Input** | Search bar | Blog listing page |
| **Badge** | Category tags, post count | Post cards, filters |
| **Command** | Advanced search palette (Cmd+K) | Blog listing (optional) |
| **Popover** | Filter dropdown menus | Blog listing filters |
| **Card** | Blog post preview cards | Blog listing |
| **Skeleton** | Loading states during search | Blog listing |
| **Scroll Area** | Long post content | Individual post view |
| **Pagination** | Navigate between post pages | Blog listing |
| **Toggle** | Favorite heart icon | Post cards, post view |
| **Tooltip** | Icon explanations, post metadata | Throughout |
| **Dialog** | Quick post preview (optional) | Blog listing |
| **Alert Dialog** | Clear all favorites confirmation | Favorites page |
| **Toast** | "Added to favorites", "Removed from favorites" | Post interactions |
| **Progress** | Search processing indicator | Search bar |
| **Dropdown Menu** | Sort options, view modes | Blog listing toolbar |
| **Tabs** | Grid/List view toggle | Blog listing |
| **Breadcrumb** | Navigation back to listing | Post view |

---

## 2. Custom Components to Build

### 2.1 Core Feature Components

#### `components/blog/PostCard.tsx`
**Purpose:** Display individual blog post preview with favorites toggle
**Composition:**
- shadcn `Card` (container)
- shadcn `Button` (heart toggle, read more)
- shadcn `Badge` (categories/tags)
- shadcn `Tooltip` (post metadata on hover)
- lucide-react `Heart` icon (filled/outline states)

**Props:**
```typescript
interface PostCardProps {
  postId: string;
  title: string;
  excerpt: string;
  date?: string;
  categories?: string[];
  isFavorite: boolean;
  onToggleFavorite: (postId: string) => void;
  onReadMore: (postId: string) => void;
}
```

#### `components/blog/SearchBar.tsx`
**Purpose:** Full-text search across all 57 posts (not just current page)
**Composition:**
- shadcn `Input` (search field)
- shadcn `Progress` (loading indicator)
- lucide-react `Search`, `X` icons
- Debounced search handler (300ms)

**Props:**
```typescript
interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  isSearching: boolean;
  resultsCount: number;
  placeholder?: string;
}
```

#### `components/blog/FilterBar.tsx`
**Purpose:** Category/tag filtering with multi-select
**Composition:**
- shadcn `Popover` (filter dropdown)
- shadcn `Badge` (active filters)
- shadcn `Button` (clear filters)
- Checkbox group for category selection

**Props:**
```typescript
interface FilterBarProps {
  availableCategories: string[];
  selectedCategories: string[];
  onCategoryToggle: (category: string) => void;
  onClearFilters: () => void;
}
```

#### `components/blog/BlogListingHeader.tsx`
**Purpose:** Toolbar with search, filters, view mode, and sort
**Composition:**
- `SearchBar` component
- `FilterBar` component
- shadcn `Tabs` (grid/list view)
- shadcn `Dropdown Menu` (sort options)

**Props:**
```typescript
interface BlogListingHeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategories: string[];
  onCategoryChange: (categories: string[]) => void;
  viewMode: 'grid' | 'list';
  onViewModeChange: (mode: 'grid' | 'list') => void;
  sortBy: 'date' | 'title' | 'relevance';
  onSortChange: (sort: string) => void;
}
```

#### `components/blog/PostGrid.tsx`
**Purpose:** Responsive grid of post cards with loading states
**Composition:**
- Multiple `PostCard` components
- shadcn `Skeleton` (loading placeholder)
- CSS Grid layout (1/2/3 columns based on screen size)

**Props:**
```typescript
interface PostGridProps {
  posts: Post[];
  favorites: Set<string>;
  onToggleFavorite: (postId: string) => void;
  isLoading?: boolean;
  emptyStateMessage?: string;
}
```

#### `components/blog/PaginationControls.tsx`
**Purpose:** Navigate between pages of posts
**Composition:**
- shadcn `Pagination` component
- Custom logic for handling filtered results

**Props:**
```typescript
interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  totalResults: number;
  onPageChange: (page: number) => void;
}
```

### 2.2 Navigation Components

#### `components/navigation/Header.tsx` (Enhance existing)
**Purpose:** Responsive navigation with mobile menu
**Composition:**
- shadcn `Navigation Menu` (desktop)
- shadcn `Sheet` (mobile sidebar)
- shadcn `Button` (menu toggle, favorites count badge)
- Logo/site title

**Features:**
- Sticky header with backdrop blur
- Active link highlighting
- Favorites count indicator
- Mobile-responsive hamburger menu

#### `components/navigation/BackToListing.tsx`
**Purpose:** Navigation component for individual post view
**Composition:**
- shadcn `Breadcrumb` component
- shadcn `Button` (back arrow)
- lucide-react `ChevronLeft` icon

### 2.3 Utility Components

#### `components/blog/EmptyState.tsx`
**Purpose:** Display when no posts match search/filters
**Composition:**
- Custom illustration or icon
- Helpful message
- shadcn `Button` (clear filters/search)

#### `components/blog/PostMetadata.tsx`
**Purpose:** Display post date, reading time, categories
**Composition:**
- shadcn `Badge` (categories)
- lucide-react icons (Calendar, Clock)
- Formatted date display

#### `components/blog/FavoritesEmptyState.tsx`
**Purpose:** Display when no favorites have been added
**Composition:**
- Custom warm illustration
- Encouraging message
- shadcn `Button` (browse posts)

---

## 3. Component Hierarchy & Structure

```
app/
├── layout.tsx
│   └── Header (Enhanced)
│       ├── NavigationMenu (desktop)
│       ├── Sheet (mobile menu)
│       └── Button (favorites badge)
│
├── page.tsx (Homepage - Random posts)
│   └── PostGrid
│       └── PostCard[]
│
├── blog/
│   └── page.tsx (Main blog listing)
│       ├── BlogListingHeader
│       │   ├── SearchBar
│       │   │   ├── Input
│       │   │   ├── Progress
│       │   │   └── Button (clear)
│       │   ├── FilterBar
│       │   │   ├── Popover
│       │   │   ├── Badge[]
│       │   │   └── Button (clear)
│       │   ├── Tabs (view mode)
│       │   └── DropdownMenu (sort)
│       │
│       ├── PostGrid or PostList
│       │   └── PostCard[]
│       │       ├── Card
│       │       ├── Toggle (heart)
│       │       ├── Badge[] (categories)
│       │       ├── PostMetadata
│       │       └── Button (read more)
│       │
│       └── PaginationControls
│           └── Pagination
│
├── favorites/
│   └── page.tsx
│       ├── AlertDialog (clear all confirmation)
│       ├── PostGrid
│       └── FavoritesEmptyState
│
└── post/[postId]/
    └── page.tsx
        ├── Breadcrumb
        ├── ScrollArea (post content)
        ├── PostMetadata
        ├── Toggle (favorite)
        └── Button (share, back)

components/
├── ui/ (shadcn components)
│   ├── button.tsx
│   ├── card.tsx
│   ├── input.tsx
│   ├── badge.tsx
│   ├── navigation-menu.tsx
│   ├── sheet.tsx
│   ├── toggle.tsx
│   ├── pagination.tsx
│   ├── popover.tsx
│   ├── dialog.tsx
│   ├── alert-dialog.tsx
│   ├── toast.tsx
│   ├── skeleton.tsx
│   ├── scroll-area.tsx
│   ├── command.tsx
│   ├── dropdown-menu.tsx
│   ├── tabs.tsx
│   ├── breadcrumb.tsx
│   ├── tooltip.tsx
│   ├── progress.tsx
│   └── separator.tsx
│
├── navigation/
│   ├── Header.tsx
│   └── BackToListing.tsx
│
└── blog/
    ├── PostCard.tsx
    ├── PostGrid.tsx
    ├── SearchBar.tsx
    ├── FilterBar.tsx
    ├── BlogListingHeader.tsx
    ├── PaginationControls.tsx
    ├── PostMetadata.tsx
    ├── EmptyState.tsx
    └── FavoritesEmptyState.tsx
```

---

## 4. State Management Strategy

### 4.1 Client-Side State Architecture

**Approach:** React Context + Custom Hooks + localStorage
**Rationale:** Lightweight, no external dependencies, perfect for this scale

#### Core State Contexts

**`contexts/FavoritesContext.tsx`**
```typescript
interface FavoritesContextValue {
  favorites: Set<string>;
  toggleFavorite: (postId: string) => void;
  clearFavorites: () => void;
  isFavorite: (postId: string) => boolean;
}

// Persisted to localStorage: 'lisa-furrow-favorites'
```

**`contexts/SearchFilterContext.tsx`**
```typescript
interface SearchFilterContextValue {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategories: string[];
  toggleCategory: (category: string) => void;
  clearFilters: () => void;
  viewMode: 'grid' | 'list';
  setViewMode: (mode: 'grid' | 'list') => void;
  sortBy: 'date' | 'title' | 'relevance';
  setSortBy: (sort: string) => void;
}

// Persisted to localStorage: 'lisa-furrow-preferences'
```

### 4.2 Custom Hooks

**`hooks/useFavorites.ts`**
- Manages favorites state
- Syncs with localStorage
- Provides toggle/clear functions
- Shows toast notifications on changes

**`hooks/usePostSearch.ts`**
- Debounced search (300ms)
- Full-text search across all 57 posts
- Returns filtered posts + loading state
- Caches search results

**`hooks/usePostFilter.ts`**
- Combines search + category filtering
- Applies sort logic
- Returns paginated results
- Tracks total match count

**`hooks/usePagination.ts`**
- Manages current page state
- Calculates total pages
- Provides next/prev/goto functions
- Resets on filter changes

**`hooks/useLocalStorage.ts`**
- Generic localStorage hook
- JSON serialization
- SSR-safe (checks window)
- Automatic hydration

### 4.3 Data Flow Patterns

```
User Input (Search/Filter)
    ↓
SearchFilterContext updates
    ↓
usePostFilter hook processes
    ↓
Filtered posts array
    ↓
PostGrid renders with results
    ↓
User toggles favorite
    ↓
FavoritesContext updates
    ↓
localStorage persists
    ↓
Toast notification appears
    ↓
PostCard UI updates (heart filled)
```

### 4.4 localStorage Schema

```typescript
// Key: 'lisa-furrow-favorites'
{
  version: 1,
  favorites: ["post-id-1", "post-id-2", ...],
  lastUpdated: "2025-12-03T12:00:00Z"
}

// Key: 'lisa-furrow-preferences'
{
  version: 1,
  viewMode: "grid",
  sortBy: "date"
}
```

---

## 5. Recommended File Organization

```
website-nextjs/
├── app/
│   ├── layout.tsx (Root layout)
│   ├── page.tsx (Homepage)
│   ├── globals.css (Tailwind + shadcn theme)
│   │
│   ├── blog/
│   │   └── page.tsx (Blog listing with search/filters)
│   │
│   ├── favorites/
│   │   └── page.tsx (Favorites page)
│   │
│   └── post/
│       └── [postId]/
│           └── page.tsx (Individual post view)
│
├── components/
│   ├── ui/ (shadcn components - auto-generated)
│   │
│   ├── navigation/
│   │   ├── Header.tsx
│   │   └── BackToListing.tsx
│   │
│   └── blog/
│       ├── PostCard.tsx
│       ├── PostGrid.tsx
│       ├── SearchBar.tsx
│       ├── FilterBar.tsx
│       ├── BlogListingHeader.tsx
│       ├── PaginationControls.tsx
│       ├── PostMetadata.tsx
│       ├── EmptyState.tsx
│       └── FavoritesEmptyState.tsx
│
├── contexts/
│   ├── FavoritesContext.tsx
│   └── SearchFilterContext.tsx
│
├── hooks/
│   ├── useFavorites.ts
│   ├── usePostSearch.ts
│   ├── usePostFilter.ts
│   ├── usePagination.ts
│   └── useLocalStorage.ts
│
├── lib/
│   ├── utils.ts (shadcn cn() utility)
│   ├── posts.ts (Post data utilities)
│   ├── search.ts (Search algorithms)
│   └── categories.ts (Category extraction/management)
│
├── types/
│   ├── post.ts (Post interface definitions)
│   └── index.ts (Barrel exports)
│
└── public/
    └── posts/ (57 .txt files)
```

---

## 6. Implementation Notes

### 6.1 Search Implementation

**Algorithm:** Client-side full-text search using weighted scoring
- **Title match:** 10 points
- **First paragraph match:** 5 points
- **Body match:** 2 points per occurrence
- **Case-insensitive**
- **Debounced 300ms** to prevent excessive re-renders

**Alternative:** Consider `fuse.js` for fuzzy search if exact matching is insufficient

### 6.2 Category Extraction

Since posts are plain text files, categories will need to be:
1. **Extracted from content** (look for common patterns/keywords)
2. **Manually tagged** (create a `posts-metadata.json` file)
3. **Inferred from titles** (use NLP keywords)

**Recommended:** Create a `lib/categories.ts` utility that scans all posts once at build time and generates category mappings.

### 6.3 Pagination Strategy

- **Posts per page:** 12 (grid) or 15 (list view)
- **URL params:** `?page=2&search=grace&category=faith`
- **SEO-friendly:** Use Next.js search params
- **Preserve state:** Filter/search state persists across pagination

### 6.4 Performance Optimizations

1. **Lazy load post content:** Only load full text when needed
2. **Virtual scrolling:** If displaying all 57 posts at once
3. **Image optimization:** Use Next.js `<Image>` for any photos
4. **Memoization:** Memoize search/filter functions with `useMemo`
5. **Code splitting:** Dynamic imports for heavy components

### 6.5 Accessibility Requirements

- **Keyboard navigation:** All interactive elements keyboard-accessible
- **ARIA labels:** Screen reader support for icons/buttons
- **Focus management:** Proper focus indicators and trap in modals
- **Color contrast:** WCAG AA compliant (4.5:1 minimum)
- **Skip links:** Skip to main content link
- **Semantic HTML:** Proper heading hierarchy (h1 → h2 → h3)

### 6.6 Mobile Responsiveness

**Breakpoints:**
- **Mobile:** < 640px (1 column, simplified filters)
- **Tablet:** 640px - 1024px (2 columns)
- **Desktop:** > 1024px (3 columns, full features)

**Mobile-specific adjustments:**
- Sheet component for navigation (slide-in menu)
- Stacked filters instead of horizontal toolbar
- Larger touch targets (min 44x44px)
- Simplified search bar (full-width)

---

## 7. Design Theme Guidelines

### 7.1 Christian-Themed, Warm Design for Women

**Color Palette (OKLCH):**
- **Primary:** `oklch(0.75 0.15 80)` - Warm peachy-gold (faith, warmth)
- **Secondary:** `oklch(0.98 0.01 100)` - Soft cream (purity, peace)
- **Background:** `oklch(0.85 0.05 230)` - Light lavender-gray
- **Accent:** Soft rose, sage green, warm beige

**Typography:**
- **Headings:** Elegant serif (consider Georgia, Lora, or Crimson Text)
- **Body:** Clean sans-serif (Geist Sans - already configured)
- **Scripture quotes:** Italic serif with decorative quote marks

**Iconography:**
- **Lucide icons:** Soft, rounded variants
- **Heart icon:** Use filled heart for favorites (warm pink/coral)
- **Decorative elements:** Subtle floral borders, soft dividers

**Card Design:**
- Soft shadows (no harsh edges)
- Rounded corners (10px border radius)
- Subtle hover effects (gentle lift + glow)
- Warm gradient overlays on hover

### 7.2 Visual Hierarchy

1. **Hero section:** Welcoming message about Lisa's legacy
2. **Search bar:** Prominent, inviting ("Search Lisa's reflections...")
3. **Post cards:** Large, readable titles with excerpts
4. **Favorites icon:** Visible but not overwhelming
5. **Filters:** Secondary, collapsible on mobile

### 7.3 Emotional Design Principles

- **Comforting:** Soft colors, generous whitespace
- **Inviting:** Clear calls-to-action, friendly microcopy
- **Respectful:** Elegant typography, thoughtful spacing
- **Uplifting:** Positive messaging, inspiring quotes
- **Personal:** Lisa's voice/photos throughout

---

## 8. Validation & Testing Checklist

### Functional Testing
- [ ] Search returns accurate results across all 57 posts
- [ ] Favorites persist after page refresh
- [ ] Pagination works with active filters
- [ ] Category filters combine correctly (AND logic)
- [ ] Mobile menu opens/closes smoothly
- [ ] Toast notifications appear for favorites actions
- [ ] Empty states display when no results found
- [ ] Back navigation works from post view

### Accessibility Testing
- [ ] All interactive elements keyboard-accessible (Tab/Enter)
- [ ] Screen reader announces favorites count
- [ ] ARIA labels present on icon-only buttons
- [ ] Focus visible on all interactive elements
- [ ] Color contrast meets WCAG AA standards
- [ ] Skip to content link functional

### Performance Testing
- [ ] Search completes in < 200ms
- [ ] Page load time < 2s
- [ ] No layout shift during loading
- [ ] Smooth scrolling on all devices
- [ ] Images optimized and lazy-loaded

### Cross-browser Testing
- [ ] Chrome (desktop + mobile)
- [ ] Safari (macOS + iOS)
- [ ] Firefox
- [ ] Edge

---

## 9. Installation Command Summary

```bash
# Navigate to Next.js directory
cd website-nextjs

# Install all shadcn components in order
npx shadcn@latest add button
npx shadcn@latest add navigation-menu
npx shadcn@latest add separator
npx shadcn@latest add sheet
npx shadcn@latest add input
npx shadcn@latest add badge
npx shadcn@latest add command
npx shadcn@latest add popover
npx shadcn@latest add skeleton
npx shadcn@latest add scroll-area
npx shadcn@latest add pagination
npx shadcn@latest add toggle
npx shadcn@latest add tooltip
npx shadcn@latest add dialog
npx shadcn@latest add alert-dialog
npx shadcn@latest add toast
npx shadcn@latest add progress
npx shadcn@latest add dropdown-menu
npx shadcn@latest add tabs
npx shadcn@latest add breadcrumb

# Card already installed, no need to reinstall

# Install additional dependencies
npm install date-fns  # Date formatting
npm install clsx tailwind-merge class-variance-authority  # Likely already installed
```

---

## 10. Next Steps & Implementation Phases

### Phase 1: Foundation (Week 1)
1. Install all shadcn components
2. Create base custom components (PostCard, SearchBar)
3. Set up contexts (Favorites, SearchFilter)
4. Build utility functions (posts.ts, search.ts, categories.ts)

### Phase 2: Core Features (Week 2)
1. Implement blog listing page with search
2. Add category filtering
3. Build pagination controls
4. Create favorites page

### Phase 3: Polish (Week 3)
1. Enhance Header with responsive navigation
2. Add toast notifications
3. Implement loading skeletons
4. Create empty states

### Phase 4: Refinement (Week 4)
1. Accessibility audit and fixes
2. Performance optimization
3. Cross-browser testing
4. Design refinements (warm theme polish)

---

## 11. Open Questions & Decisions Needed

1. **Category Taxonomy:** Should we manually define categories or auto-extract from content?
2. **Search Scope:** Include only post titles/bodies, or also metadata/tags?
3. **Favorites Limit:** Any limit on number of posts a user can favorite?
4. **URL Structure:** Should individual posts use `/post/[slug]` or `/blog/[slug]`?
5. **Analytics:** Should we track search queries, popular posts, favorite trends?
6. **Share Functionality:** Social media sharing buttons on individual posts?
7. **Print Styles:** CSS for printing individual posts?
8. **RSS Feed:** Generate RSS/Atom feed from posts?

---

## Conclusion

This requirements document provides a complete roadmap for implementing the Lisa Furrow memorial site redesign. With 20 shadcn components, 9 custom components, and a thoughtful state management strategy, the site will offer a warm, accessible, and feature-rich experience for visitors honoring Lisa's legacy.

**Total Component Count:**
- **shadcn/ui components:** 20
- **Custom components:** 9 (navigation) + 9 (blog) = 18
- **Context providers:** 2
- **Custom hooks:** 5
- **Utility modules:** 3

**Estimated Development Time:** 3-4 weeks (1 developer)

**Key Success Metrics:**
- Search results in < 200ms
- Mobile-responsive on all devices
- WCAG AA accessibility compliance
- Favorites persist reliably
- Warm, inviting design aesthetic
