
import Link from 'next/link';
import fs from 'fs';
import path from 'path';

async function getPosts() {
  const postsDirectory = path.join(process.cwd(), 'public/posts');
  const filenames = fs.readdirSync(postsDirectory);

  const posts = filenames.map((filename) => {
    const filePath = path.join(postsDirectory, filename);
    const fileContents = fs.readFileSync(filePath, 'utf8');
    return {
      filename,
      content: fileContents,
    };
  });

  return posts;
}

export default async function Blog() {
  const posts = await getPosts();

  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-5xl font-bold mb-8">Media</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <div key={post.filename} className="border p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-4">{post.filename.replace('.txt', '')}</h2>
            <p className="text-left">{post.content.substring(0, 200)}...</p>
            <Link href={`/post/${post.filename.replace('.txt', '')}`} className="text-primary hover:underline mt-4 inline-block">
              Read More
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
