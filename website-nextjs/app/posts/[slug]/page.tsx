import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllPostSlugs, getPostBySlug } from '@/lib/posts';
import { FavoriteButton } from '@/components/blog/FavoriteButton';
import type { Metadata } from 'next';

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

// Generate static params for all posts
export async function generateStaticParams() {
  const slugs = getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

// Generate metadata for each post
export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: `${post.title} | Lisa Furrow`,
    description: post.excerpt,
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Split content into paragraphs for better formatting
  const paragraphs = post.content
    .split(/\n\n+/)
    .filter((p) => p.trim().length > 0);

  return (
    <main className="container mx-auto px-4 py-12">
      {/* Back Navigation */}
      <nav className="mb-8">
        <Link
          href="/posts"
          className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors"
        >
          <svg
            className="w-4 h-4 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Writings
        </Link>
      </nav>

      {/* Article */}
      <article className="max-w-3xl mx-auto">
        {/* Header */}
        <header className="mb-8 text-center">
          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            {post.categories.map((category) => (
              <span
                key={category}
                className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium"
              >
                {category}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {post.title}
          </h1>

          {/* Reading time */}
          <p className="text-muted-foreground">
            {post.readingTime} min read · {post.wordCount} words
          </p>
        </header>

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          {paragraphs.map((paragraph, index) => (
            <p key={index} className="mb-6 leading-relaxed text-foreground">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/posts"
              className="text-primary hover:underline font-medium"
            >
              ← View All Writings
            </Link>
            <FavoriteButton slug={post.slug} showLabel />
          </div>
        </footer>
      </article>
    </main>
  );
}
