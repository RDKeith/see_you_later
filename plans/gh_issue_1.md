# Implementation Plan: Issue #1 - Redesign Memorial Site

> **Issue:** [Redesign Memorial Site: Beautiful Blog-Centered Experience](https://github.com/RDKeith/see_you_later/issues/1)
> **Generated:** 2025-12-03
> **Total Estimated Effort:** 20-28 hours

---

## Executive Summary

Transform the Lisa Furrow memorial site into a beautiful, blog-centered experience with full-text search, favorites, category filters, and a warm Christian-themed design. Prepare for Cloudflare Pages deployment and future R2 storage migration.

---

## Phase 1: Data Layer Foundation

**Effort:** 3-4 hours

### Task 1.1: Create Posts Service

**Files:**
- `website-nextjs/lib/posts/index.ts` (new)
- `website-nextjs/lib/posts/posts-service.ts` (new)
- `website-nextjs/lib/posts/types.ts` (new)
- `website-nextjs/lib/posts/categories.ts` (new)
- `website-nextjs/lib/posts/search-index.ts` (new)

**Acceptance Criteria:**
- [ ] `Post` interface with slug, title, content, excerpt, categories, wordCount
- [ ] `getAllPosts()` returns all 57 posts with metadata
- [ ] `getPostBySlug(slug)` returns single post or null
- [ ] `getPostsByCategory(category)` filters posts
- [ ] `getCategories()` returns unique category list
- [ ] `getPaginatedPosts(page, limit)` returns paginated results
- [ ] `getFeaturedPosts(count)` returns random selection
- [ ] URL-safe slug generation from filenames
- [ ] Excerpt generation (first 200 chars)
- [ ] Word count calculation for reading time

**Tests:**
- [ ] Unit test: slug generation handles spaces, special chars
- [ ] Unit test: getAllPosts returns 57 posts
- [ ] Unit test: pagination returns correct page/total
- [ ] Unit test: category filtering works correctly

---

### Task 1.2: Implement Category Extraction

**Files:**
- `website-nextjs/lib/posts/categories.ts` (new)
- `website-nextjs/data/category-overrides.json` (new)

**Acceptance Criteria:**
- [ ] Auto-categorize posts based on content keywords
- [ ] Categories: Faith & Trust, Healing Journey, Scripture, Encouragement, Christian Living
- [ ] Support manual category overrides via JSON config
- [ ] Each post has 1-3 categories

**Tests:**
- [ ] Unit test: keyword detection assigns correct categories
- [ ] Unit test: manual overrides take precedence

---

### Task 1.3: Build Search Index

**Files:**
- `website-nextjs/lib/posts/search-index.ts` (new)
- `website-nextjs/scripts/generate-search-index.ts` (new)

**Acceptance Criteria:**
- [ ] Generate JSON search index at build time
- [ ] Index includes: id, title, content, categories, excerpt
- [ ] FlexSearch integration for client-side search
- [ ] Weighted scoring: title (10), first paragraph (5), body (2)

**Tests:**
- [ ] Unit test: search index contains all 57 posts
- [ ] Integration test: FlexSearch returns relevant results

---

## Phase 2: App Router Migration

**Effort:** 2-3 hours

### Task 2.1: Create Posts Listing Page

**Files:**
- `website-nextjs/app/posts/page.tsx` (new)
- `website-nextjs/app/posts/layout.tsx` (new)

**Acceptance Criteria:**
- [ ] Server Component that fetches all posts
- [ ] Displays posts in responsive grid (1/2/3 columns)
- [ ] URL params for filters: `?category=faith&page=2&q=grace`
- [ ] Metadata for SEO (title, description)

**Tests:**
- [ ] E2E test: /posts page loads with posts
- [ ] E2E test: pagination updates URL and content

---

### Task 2.2: Create Individual Post Page

**Files:**
- `website-nextjs/app/posts/[slug]/page.tsx` (new)
- `website-nextjs/app/posts/[slug]/not-found.tsx` (new)

**Acceptance Criteria:**
- [ ] `generateStaticParams` generates all 57 post routes
- [ ] Full post content display with proper typography
- [ ] Back to listing navigation
- [ ] Related posts suggestion (same category)
- [ ] 404 handling for invalid slugs

**Tests:**
- [ ] E2E test: individual post pages render correctly
- [ ] E2E test: 404 page for non-existent slugs

---

### Task 2.3: Set Up Redirects & Clean Up

**Files:**
- `website-nextjs/public/_redirects` (new)
- `website-nextjs/pages/post/[postId].tsx` (delete)
- `website-nextjs/next.config.ts` (modify)

**Acceptance Criteria:**
- [ ] Redirect `/post/:slug` to `/posts/:slug` (301)
- [ ] Remove legacy Pages Router post route
- [ ] Update all internal links to new paths

**Tests:**
- [ ] E2E test: old URLs redirect to new paths

---

## Phase 3: Search Implementation

**Effort:** 3-4 hours

### Task 3.1: Install Dependencies & Create Search Hook

**Files:**
- `website-nextjs/package.json` (modify - add flexsearch)
- `website-nextjs/hooks/useSearch.ts` (new)
- `website-nextjs/hooks/useDebounce.ts` (new)

**Acceptance Criteria:**
- [ ] FlexSearch installed and configured
- [ ] `useSearch` hook with debounced input (300ms)
- [ ] Search state: query, results, isSearching
- [ ] Searches across ALL 57 posts (not just current page)

**Tests:**
- [ ] Unit test: debounce delays search execution
- [ ] Unit test: search returns matching posts

---

### Task 3.2: Build Search UI Components

**Files:**
- `website-nextjs/components/search/SearchDialog.tsx` (new)
- `website-nextjs/components/search/SearchInput.tsx` (new)
- `website-nextjs/components/search/SearchResults.tsx` (new)

**Acceptance Criteria:**
- [ ] Command+K / Ctrl+K opens search modal
- [ ] Real-time results as user types
- [ ] Keyboard navigation (arrow keys, enter)
- [ ] Results show title, excerpt, category badges
- [ ] Empty state when no results
- [ ] Click result navigates to post

**Tests:**
- [ ] E2E test: Cmd+K opens search dialog
- [ ] E2E test: typing shows results
- [ ] E2E test: keyboard navigation works
- [ ] Accessibility test: screen reader compatible

---

## Phase 4: Favorites Feature

**Effort:** 1-2 hours

### Task 4.1: Create Favorites Hook & Context

**Files:**
- `website-nextjs/hooks/useFavorites.ts` (new)
- `website-nextjs/hooks/useLocalStorage.ts` (new)
- `website-nextjs/contexts/FavoritesContext.tsx` (new)

**Acceptance Criteria:**
- [ ] `useFavorites` hook with localStorage persistence
- [ ] Methods: getFavorites, addFavorite, removeFavorite, toggleFavorite, isFavorite
- [ ] localStorage key: `lisa-furrow-favorites`
- [ ] Handle SSR hydration (no mismatch)

**Tests:**
- [ ] Unit test: favorites persist to localStorage
- [ ] Unit test: toggle adds/removes correctly
- [ ] Integration test: hydration works without errors

---

### Task 4.2: Build Favorites UI

**Files:**
- `website-nextjs/components/blog/FavoriteButton.tsx` (new)
- `website-nextjs/app/favorites/page.tsx` (new)

**Acceptance Criteria:**
- [ ] Heart icon button with filled/unfilled states
- [ ] Subtle animation on toggle (scale, glow)
- [ ] Favorites page shows all favorited posts
- [ ] Empty state when no favorites
- [ ] "Clear all" functionality with confirmation

**Tests:**
- [ ] E2E test: clicking heart adds to favorites
- [ ] E2E test: favorites page shows correct posts
- [ ] Accessibility test: button has proper aria labels

---

## Phase 5: Category Filters & Pagination

**Effort:** 2-3 hours

### Task 5.1: Install shadcn Components

**Files:**
- `website-nextjs/components/ui/badge.tsx` (new via shadcn)
- `website-nextjs/components/ui/button.tsx` (new via shadcn)
- `website-nextjs/components/ui/pagination.tsx` (new via shadcn)
- `website-nextjs/components/ui/dialog.tsx` (new via shadcn)
- `website-nextjs/components/ui/input.tsx` (new via shadcn)
- `website-nextjs/components/ui/command.tsx` (new via shadcn)
- `website-nextjs/components/ui/popover.tsx` (new via shadcn)
- `website-nextjs/components/ui/toggle.tsx` (new via shadcn)
- `website-nextjs/components/ui/toast.tsx` (new via shadcn)
- `website-nextjs/components/ui/skeleton.tsx` (new via shadcn)

**Command:**
```bash
cd website-nextjs
npx shadcn@latest add badge button pagination dialog input command popover toggle toast skeleton scroll-area navigation-menu sheet separator dropdown-menu tabs breadcrumb tooltip
```

**Acceptance Criteria:**
- [ ] All shadcn components installed
- [ ] Components use project theme variables

---

### Task 5.2: Build Filter & Pagination Components

**Files:**
- `website-nextjs/components/filters/CategoryFilter.tsx` (new)
- `website-nextjs/components/filters/ActiveFilters.tsx` (new)
- `website-nextjs/components/pagination/PaginationControls.tsx` (new)
- `website-nextjs/hooks/usePagination.ts` (new)

**Acceptance Criteria:**
- [ ] Category pills/badges for each category
- [ ] Multi-select category filtering
- [ ] Active filters display with clear button
- [ ] Pagination with page numbers, prev/next
- [ ] URL state sync for filters and page

**Tests:**
- [ ] E2E test: clicking category filters results
- [ ] E2E test: pagination navigates correctly
- [ ] E2E test: URL reflects filter/page state

---

## Phase 6: Styling Redesign

**Effort:** 5-7 hours

### Task 6.1: Implement Design Tokens

**Files:**
- `website-nextjs/app/design-tokens.css` (new)
- `website-nextjs/app/globals.css` (modify)

**Acceptance Criteria:**
- [ ] Color palette: Golden primary, Rose secondary, Sage accent
- [ ] Typography: Cormorant (headings), Inter (body), Crimson Pro (quotes)
- [ ] Spacing scale with generous whitespace
- [ ] Shadow system (subtle, elevated)
- [ ] Border radius system (soft, organic)
- [ ] Dark mode variables defined

**Color Palette (OKLCH):**
```css
--color-primary: oklch(0.82 0.12 75);      /* Divine Golden Light */
--color-secondary: oklch(0.75 0.10 15);    /* Compassionate Rose */
--color-accent: oklch(0.70 0.08 140);      /* Peaceful Sage */
--color-favorite: oklch(0.65 0.20 25);     /* Warm Burgundy */
--color-surface: oklch(0.98 0.01 75);      /* Warm Off-White */
--color-text-primary: oklch(0.25 0.02 75); /* Warm Dark */
```

---

### Task 6.2: Redesign Header & Navigation

**Files:**
- `website-nextjs/components/Header.tsx` (modify)
- `website-nextjs/components/navigation/MobileNav.tsx` (new)
- `website-nextjs/components/navigation/NavLink.tsx` (new)

**Acceptance Criteria:**
- [ ] Elegant header with site title in Cormorant font
- [ ] Navigation: Home, About Lisa, Writings, Organizations, Give
- [ ] Search trigger button (magnifying glass)
- [ ] Favorites count badge
- [ ] Mobile hamburger menu with Sheet component
- [ ] Sticky header with subtle shadow on scroll

---

### Task 6.3: Create Footer Component

**Files:**
- `website-nextjs/components/Footer.tsx` (new)
- `website-nextjs/app/layout.tsx` (modify)

**Acceptance Criteria:**
- [ ] Memorial dedication text
- [ ] Navigation links
- [ ] Social/sharing links
- [ ] Copyright with year
- [ ] Warm, elegant styling

---

### Task 6.4: Style Blog Components

**Files:**
- `website-nextjs/components/blog/PostCard.tsx` (new)
- `website-nextjs/components/blog/PostGrid.tsx` (new)
- `website-nextjs/components/blog/PostContent.tsx` (new)
- `website-nextjs/components/blog/PostMetadata.tsx` (new)
- `website-nextjs/components/blog/EmptyState.tsx` (new)

**Acceptance Criteria:**
- [ ] PostCard: elevated on hover, category badges, favorite button
- [ ] PostGrid: responsive 1/2/3 column layout
- [ ] PostContent: beautiful typography, blockquote styling
- [ ] Scripture quotes styled with accent font
- [ ] Reading time estimate display
- [ ] Gentle fade-up animations on load

---

### Task 6.5: Redesign Homepage

**Files:**
- `website-nextjs/app/page.tsx` (modify)

**Acceptance Criteria:**
- [ ] Hero section with Lisa's name and mission
- [ ] Featured posts section (3 random)
- [ ] "View All Writings" CTA button
- [ ] Organizations teaser section
- [ ] Beautiful gradient backgrounds
- [ ] Warm, inviting aesthetic

---

## Phase 7: Cloudflare Pages Configuration

**Effort:** 1-2 hours

### Task 7.1: Configure Static Export

**Files:**
- `website-nextjs/next.config.ts` (modify)
- `website-nextjs/wrangler.toml` (new)
- `website-nextjs/public/_headers` (new)

**Acceptance Criteria:**
- [ ] `output: 'export'` for static generation
- [ ] `images: { unoptimized: true }` for Cloudflare
- [ ] All pages statically generated
- [ ] Cache headers configured
- [ ] Redirects file for legacy URLs

**next.config.ts:**
```typescript
const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};
```

---

### Task 7.2: Prepare R2 Migration Path

**Files:**
- `website-nextjs/lib/media/media-service.ts` (new)
- `website-nextjs/.env.example` (new)

**Acceptance Criteria:**
- [ ] `getMediaUrl(path)` abstraction for future R2
- [ ] Environment variable: `USE_R2`, `R2_PUBLIC_URL`
- [ ] Documentation for R2 migration steps

---

## Phase 8: Accessibility & Polish

**Effort:** 2-3 hours

### Task 8.1: Accessibility Audit

**Files:**
- Various component files (modify as needed)

**Acceptance Criteria:**
- [ ] All interactive elements keyboard accessible
- [ ] ARIA labels on icon buttons
- [ ] Focus visible states styled
- [ ] Skip to main content link
- [ ] Semantic HTML structure
- [ ] Color contrast meets WCAG AA
- [ ] Reduced motion support

**Tests:**
- [ ] Axe accessibility audit passes
- [ ] Keyboard navigation complete flow
- [ ] Screen reader testing (VoiceOver)

---

### Task 8.2: Performance Optimization

**Files:**
- Various files (modify as needed)

**Acceptance Criteria:**
- [ ] Images optimized (if any added)
- [ ] Fonts subset and preloaded
- [ ] CSS purged of unused styles
- [ ] JavaScript bundle analyzed
- [ ] Core Web Vitals green

**Tests:**
- [ ] Lighthouse score > 90 all categories
- [ ] Build size < 500KB initial JS

---

### Task 8.3: Final Polish

**Files:**
- Various files (modify as needed)

**Acceptance Criteria:**
- [ ] Loading states with skeletons
- [ ] Error boundaries for graceful failures
- [ ] Toast notifications for actions
- [ ] Smooth page transitions
- [ ] Favicon and meta images
- [ ] 404 page styled

---

## Summary: Effort by Phase

| Phase | Description | Hours |
|-------|-------------|-------|
| 1 | Data Layer Foundation | 3-4 |
| 2 | App Router Migration | 2-3 |
| 3 | Search Implementation | 3-4 |
| 4 | Favorites Feature | 1-2 |
| 5 | Filters & Pagination | 2-3 |
| 6 | Styling Redesign | 5-7 |
| 7 | Cloudflare Configuration | 1-2 |
| 8 | Accessibility & Polish | 2-3 |
| **Total** | | **20-28** |

---

## Dependencies to Install

```bash
cd website-nextjs

# Search library
npm install flexsearch

# shadcn components
npx shadcn@latest add badge button pagination dialog input command popover toggle toast skeleton scroll-area navigation-menu sheet separator dropdown-menu tabs breadcrumb tooltip

# Optional: date formatting
npm install date-fns
```

---

## Design System Quick Reference

### Colors (OKLCH)
- **Primary (Golden):** `oklch(0.82 0.12 75)`
- **Secondary (Rose):** `oklch(0.75 0.10 15)`
- **Accent (Sage):** `oklch(0.70 0.08 140)`
- **Favorite (Burgundy):** `oklch(0.65 0.20 25)`

### Typography
- **Headings:** Cormorant (serif)
- **Body:** Inter (sans-serif)
- **Quotes:** Crimson Pro (serif italic)

### Principles
- Reverent simplicity
- Generous whitespace
- Subtle elevation on hover
- Warm, comforting tones
- Accessible to all

---

## Files Summary

**New Files (40+):**
- `lib/posts/*` (5 files)
- `hooks/*` (5 files)
- `contexts/*` (1 file)
- `components/blog/*` (6 files)
- `components/search/*` (3 files)
- `components/filters/*` (2 files)
- `components/navigation/*` (2 files)
- `components/ui/*` (15+ shadcn components)
- `app/posts/*` (3 files)
- `app/favorites/*` (1 file)
- Config files (3 files)

**Modified Files (8):**
- `app/globals.css`
- `app/layout.tsx`
- `app/page.tsx`
- `components/Header.tsx`
- `next.config.ts`
- `package.json`

**Deleted Files (1):**
- `pages/post/[postId].tsx`
