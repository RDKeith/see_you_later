import Link from 'next/link';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';

interface PostListProps {
  posts: string[];
}

export default function PostList({ posts }: PostListProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {posts.map(post => (
        <Link key={post} href={`/post/${post}`}>
          <Card>
            <CardHeader>
              <CardTitle>{post.replace('.txt', '')}</CardTitle>
            </CardHeader>
          </Card>
        </Link>
      ))}
    </div>
  );
}
