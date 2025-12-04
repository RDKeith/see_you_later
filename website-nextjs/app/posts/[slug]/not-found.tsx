import Link from 'next/link';

export default function PostNotFound() {
  return (
    <main className="container mx-auto px-4 py-20 text-center">
      <h1 className="text-4xl font-bold mb-4">Writing Not Found</h1>
      <p className="text-muted-foreground mb-8 max-w-md mx-auto">
        We couldn&apos;t find the writing you&apos;re looking for. It may have been moved or doesn&apos;t exist.
      </p>
      <Link
        href="/posts"
        className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
      >
        Browse All Writings
      </Link>
    </main>
  );
}
