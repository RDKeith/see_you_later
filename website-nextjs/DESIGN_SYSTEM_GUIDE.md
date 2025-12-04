# Memorial Website Design System Guide

This guide explains how to use the design system implemented in `app/globals.css` for Lisa Furrow's memorial website.

## Design Philosophy

The design system is crafted to evoke:
- **Warmth and Comfort**: Through golden, rose, and sage color palette
- **Reverence**: Elegant typography and generous spacing
- **Contemplation**: Optimal reading experience with clear hierarchy
- **Timelessness**: Classic design choices that honor memory

---

## Color Palette

### Primary Colors

```tsx
// Golden Light - For primary actions, headings accents
className="bg-golden text-primary-foreground"
className="text-golden"

// Soft Rose - For secondary elements, gentle emphasis
className="bg-rose text-rose-foreground"
className="text-rose"

// Sage Green - For accents, peaceful elements
className="bg-sage text-sage-foreground"
className="text-sage"

// Warm Burgundy - For favorites, special markers
className="bg-burgundy text-burgundy-foreground"
className="text-burgundy"
```

### Gradients

```tsx
// Warm gradient (golden to rose)
className="bg-gradient-warm"

// Golden gradient
className="bg-gradient-golden"

// Rose gradient
className="bg-gradient-rose"

// Peaceful gradient (background to sage)
className="bg-gradient-peaceful"
```

---

## Typography

### Font Families

- **Cormorant Garamond** (serif): Headings, quotes, scripture
- **Inter** (sans-serif): Body text, UI elements

```tsx
// Apply serif font
className="font-serif"

// Apply sans-serif font
className="font-sans"
```

### Heading Styles

All headings automatically use Cormorant Garamond with responsive sizing:

```tsx
<h1>Main Page Title</h1>  {/* 2.25rem → 3.5rem */}
<h2>Section Title</h2>     {/* 1.875rem → 2.75rem */}
<h3>Subsection</h3>        {/* 1.5rem → 2rem */}
```

### Special Text Elements

```tsx
// Lead paragraph (intro text)
<p className="lead">
  Larger, prominent introduction text...
</p>

// Scripture quote with special styling
<blockquote className="scripture">
  "For I know the plans I have for you..."
  <cite>Jeremiah 29:11</cite>
</blockquote>

// Regular blockquote
<blockquote>
  A meaningful quote from Lisa's writing...
</blockquote>
```

### Reading Width

```tsx
// Optimal reading line length (70 characters)
className="reading-width"

// Wider reading area (85 characters)
className="reading-width-wide"
```

---

## Spacing

### Custom Spacing Scale

Use CSS variables for consistent spacing:

```css
--space-xs: 0.5rem   (8px)
--space-sm: 1rem     (16px)
--space-md: 1.5rem   (24px)
--space-lg: 2.5rem   (40px)
--space-xl: 4rem     (64px)
--space-2xl: 6rem    (96px)
```

### Utility Classes

```tsx
// Section spacing (96px top/bottom)
className="space-section"

// Container horizontal padding (responsive)
className="space-container"

// Memorial container with max-width
className="container-memorial"
```

---

## Shadows

### Layered Warm Shadows

```tsx
// Small shadow
className="shadow-warm-sm"

// Medium shadow (cards)
className="shadow-warm-md"

// Large shadow (elevated cards)
className="shadow-warm-lg"

// Extra large shadow (modals, popovers)
className="shadow-warm-xl"
```

### Glow Effects

For special emphasis:

```tsx
className="glow-golden"  // Soft golden glow
className="glow-rose"    // Soft rose glow
className="glow-sage"    // Soft sage glow
```

---

## Components

### Card Component

```tsx
<div className="card-memorial">
  <h3>Blog Post Title</h3>
  <p>Post excerpt...</p>
</div>
```

Features:
- Automatic hover lift effect
- Warm shadows
- Golden border on hover
- 400ms smooth transitions

### Buttons

```tsx
// Primary button (golden)
<button className="btn-primary">
  Read More
</button>

// Secondary button (rose tint)
<button className="btn-secondary">
  View All Posts
</button>

// Favorite button (burgundy heart)
<button className="btn-favorite">
  ♥ Favorite
</button>
```

### Navigation Links

```tsx
<a href="/about" className="nav-link">About</a>
<a href="/posts" className="nav-link active">Posts</a>
```

### Input Fields

```tsx
<input
  type="text"
  placeholder="Search posts..."
  className="input-memorial"
/>
```

### Tags/Badges

```tsx
<span className="tag-memorial">Faith</span>
<span className="tag-memorial tag-rose">Family</span>
<span className="tag-memorial tag-sage">Hope</span>
```

### Divider with Ornament

```tsx
<div className="divider-ornament" />
```

Creates a decorative horizontal divider with a centered ✦ symbol.

### Images

```tsx
<Image
  src="/photos/lisa.jpg"
  alt="Lisa Furrow"
  width={800}
  height={600}
  className="image-memorial"
/>
```

---

## Animations

### Fade In

```tsx
<div className="animate-fade-in">
  Content fades in on mount
</div>
```

### Staggered Animation

Perfect for lists of blog posts:

```tsx
<div className="animate-stagger">
  <div>Post 1</div>  {/* Appears immediately */}
  <div>Post 2</div>  {/* 100ms delay */}
  <div>Post 3</div>  {/* 200ms delay */}
</div>
```

### Loading State

```tsx
<div className="loading-gentle">
  Gentle pulsing animation
</div>
```

---

## Border Radius

Soft, organic curves throughout:

```tsx
// Available via Tailwind
className="rounded-sm"   // 8px
className="rounded-md"   // 12px
className="rounded-lg"   // 16px
className="rounded-xl"   // 24px
className="rounded-2xl"  // 32px
```

---

## Example: Blog Post Card

Here's a complete example combining multiple design system elements:

```tsx
<article className="card-memorial animate-fade-in">
  {/* Header with tags */}
  <div className="flex gap-2 mb-4">
    <span className="tag-memorial">Faith</span>
    <span className="tag-memorial tag-sage">Encouragement</span>
  </div>

  {/* Title */}
  <h3 className="font-serif text-2xl mb-3">
    Walking in Grace
  </h3>

  {/* Excerpt */}
  <p className="reading-width mb-6">
    Today I was reminded of God's endless grace and how it sustains
    us through every season of life...
  </p>

  {/* Footer */}
  <div className="flex items-center justify-between">
    <time className="text-sm text-muted-foreground">
      March 15, 2024
    </time>
    <button className="btn-primary">
      Read More
    </button>
  </div>
</article>
```

---

## Example: Scripture Callout

```tsx
<blockquote className="scripture">
  "I can do all things through Christ who strengthens me."
  <cite>Philippians 4:13</cite>
</blockquote>
```

---

## Responsive Design

All components are mobile-first and fully responsive:

- **Base styles**: Mobile (320px+)
- **sm**: 640px+
- **md**: 768px+
- **lg**: 1024px+
- **xl**: 1280px+
- **2xl**: 1536px+

The design system handles:
- Responsive typography (clamp() for fluid scaling)
- Touch-friendly interactive elements (44x44px minimum)
- Automatic spacing adjustments
- Container padding that grows with viewport

---

## Accessibility Features

### Built-in Accessibility

- **WCAG AA compliant** color contrast ratios
- **Keyboard navigation** with visible focus states
- **Screen reader support** via semantic HTML
- **Reduced motion** support for accessibility preferences

### Focus States

All interactive elements have clear focus indicators:

```tsx
// Automatic focus visible on all focusable elements
:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 4px;
}
```

### Screen Reader Only Text

```tsx
<span className="sr-only">
  Additional context for screen readers
</span>
```

---

## Dark Mode Support

Dark mode is configured (though optional for a memorial site):

```tsx
<html className="dark">
  {/* Content automatically adapts to dark theme */}
</html>
```

All colors automatically adjust while maintaining:
- Contrast ratios
- Visual hierarchy
- Brand warmth

---

## Print Styles

The site is optimized for printing:

```tsx
// Hide elements when printing
className="no-print"
```

Print styles ensure:
- Clean black text on white
- Proper page breaks
- Preserved blockquotes and headings

---

## Best Practices

### Do's

1. **Use semantic HTML** (h1-h6, article, section, nav, etc.)
2. **Leverage component classes** (`.card-memorial`, `.btn-primary`)
3. **Apply generous whitespace** using spacing utilities
4. **Use warm colors** from the memorial palette
5. **Maintain reading width** constraints for long-form content
6. **Add subtle animations** for elegance, not distraction

### Don'ts

1. **Avoid harsh black** (#000000) - use `--foreground` instead
2. **Don't use aggressive animations** - keep transitions reverent (300-600ms)
3. **Avoid bright, saturated colors** - maintain warm, muted tones
4. **Don't overcrowd content** - embrace whitespace
5. **Avoid small touch targets** on mobile - minimum 44x44px

---

## Quick Reference

### Most Used Classes

```tsx
// Containers
className="container-memorial space-section"

// Cards
className="card-memorial"

// Buttons
className="btn-primary"
className="btn-secondary"

// Typography
className="font-serif text-3xl"
className="lead"

// Spacing
className="mb-6"  // Tailwind
style={{ marginTop: 'var(--space-xl)' }}  // Custom tokens

// Colors
className="text-golden"
className="bg-rose"

// Shadows
className="shadow-warm-md"

// Animations
className="animate-fade-in"
```

---

## Support

For questions about the design system or to request new components, refer to:
- **globals.css** - Complete source of truth
- **Tailwind CSS v4 docs** - For utility classes
- **shadcn/ui docs** - For pre-built components

The design system is built to honor Lisa's memory with warmth, elegance, and reverence.
