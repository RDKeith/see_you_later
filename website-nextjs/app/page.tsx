import Link from 'next/link';
import { getFeaturedPosts } from '@/lib/posts';

export default function Home() {
  const featuredPosts = getFeaturedPosts(3);

  return (
    <main className="text-center">
      {/* Hero Section */}
      <section className="bg-secondary py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">Honoring Lisa Furrow</h1>
          <p className="text-xl mb-8 text-muted-foreground max-w-2xl mx-auto">
            A collection of devotional writings sharing faith, hope, and encouragement from Lisa&apos;s journey.
          </p>
          <Link
            href="/about"
            className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-bold hover:bg-primary/90 transition-colors inline-block"
          >
            Learn More About Lisa
          </Link>
        </div>
      </section>

      {/* Featured Writings */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4">Featured Writings</h2>
          <p className="text-muted-foreground mb-12 max-w-xl mx-auto">
            Discover Lisa&apos;s reflections on faith, grace, and finding hope through life&apos;s challenges.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {featuredPosts.map((post) => (
              <article
                key={post.slug}
                className="group bg-card border border-border p-6 rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-left"
              >
                {/* Categories */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {post.categories.slice(0, 2).map((category) => (
                    <span
                      key={category}
                      className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium"
                    >
                      {category}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="text-xs text-muted-foreground">
                    {post.readingTime} min read
                  </span>
                  <Link
                    href={`/posts/${post.slug}`}
                    className="text-primary text-sm font-medium hover:underline"
                  >
                    Read more →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <Link
            href="/posts"
            className="inline-flex items-center justify-center px-8 py-3 rounded-full border-2 border-primary text-primary font-bold hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            View All Writings
          </Link>
        </div>
      </section>

      {/* Organizations CTA */}
      <section className="bg-secondary py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4">Continue Her Legacy</h2>
          <p className="text-xl mb-8 text-muted-foreground max-w-2xl mx-auto">
            Lisa was passionate about supporting organizations that make a difference. Join us in continuing her mission of love and service.
          </p>
          <Link
            href="/organizations"
            className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-bold hover:bg-primary/90 transition-colors inline-block"
          >
            See Organizations
          </Link>
        </div>
      </section>
    </main>
  );
}
