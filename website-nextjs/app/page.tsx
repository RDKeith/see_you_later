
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

  // Shuffle the posts and return a selection
  const shuffled = posts.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 3);
}

export default async function Home() {
  const posts = await getPosts();

  return (
    <main className="text-center">
      <section className="bg-gray-200 py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">Honoring Lisa Furrow</h1>
          <p className="text-xl mb-8">A collection of writings and organizations she supported.</p>
          <Link href="/about" className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-primary/80">
            Learn More
          </Link>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-8">Recent Writings</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {posts.map((post) => (
              <div key={post.filename} className="border p-6 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold mb-4">{post.filename.replace('.txt', '')}</h3>
                <p className="text-left">{post.content.substring(0, 200)}...</p>
                <Link href={`/post/${post.filename.replace('.txt', '')}`} className="text-primary hover:underline mt-4 inline-block">
                  Read More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-200 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-8">Get Involved</h2>
          <p className="text-xl mb-8">Lisa was passionate about supporting these organizations. Join us in continuing her legacy.</p>
          <Link href="/organizations" className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-primary/80">
            See Organizations
          </Link>
        </div>
      </section>
    </main>
  );
}
