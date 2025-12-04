import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-12">
        {/* Memorial Message */}
        <div className="text-center mb-8">
          <p className="font-serif text-2xl text-foreground mb-2">
            In Loving Memory of Lisa Furrow
          </p>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Her words of faith continue to inspire and encourage all who read them.
            May her legacy of hope and love live on through these writings.
          </p>
        </div>

        {/* Divider */}
        <div className="divider-ornament mb-8" />

        {/* Navigation */}
        <nav className="flex flex-wrap justify-center gap-6 mb-8" aria-label="Footer navigation">
          <Link
            href="/"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            About Lisa
          </Link>
          <Link
            href="/posts"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            Writings
          </Link>
          <Link
            href="/organizations"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            Organizations
          </Link>
          <Link
            href="/favorites"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            Saved Writings
          </Link>
          <Link
            href="/give"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            Give
          </Link>
        </nav>

        {/* Copyright */}
        <p className="text-center text-sm text-muted-foreground">
          &copy; {currentYear} Lisa Furrow Memorial. Created with love by her family.
        </p>
      </div>
    </footer>
  );
}
