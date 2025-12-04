import { getAllPosts, getUsedCategories, getPostCountByCategory } from '@/lib/posts';
import { PostsClient } from '@/components/blog/PostsClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Lisa's Writings | Lisa Furrow Memorial",
  description: "A collection of devotional writings and reflections by Lisa Furrow.",
};

export default function PostsPage() {
  const posts = getAllPosts();
  const categories = getUsedCategories();
  const categoryCounts = getPostCountByCategory();

  return (
    <main className="container mx-auto px-4 py-12">
      {/* Page Header */}
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Lisa&apos;s Writings
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          A collection of {posts.length} devotional reflections sharing faith, hope, and encouragement.
        </p>
      </header>

      {/* Client-side filtering, search, and pagination */}
      <PostsClient
        posts={posts}
        categories={categories}
        categoryCounts={categoryCounts}
      />
    </main>
  );
}
