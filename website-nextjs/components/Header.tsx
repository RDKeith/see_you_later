
import Link from 'next/link';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-secondary z-50">
      <div className="container mx-auto px-4 py-2 flex justify-between items-center">
        <div className="text-lg font-bold text-primary">
          <Link href="/">Lisa Furrow</Link>
        </div>
        <nav>
          <ul className="flex space-x-4">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/about">About Lisa</Link>
            </li>
            <li>
              <Link href="/organizations">Organizations</Link>
            </li>
            <li>
              <Link href="/media">Media</Link>
            </li>
            <li>
              <Link href="/give">Give</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
