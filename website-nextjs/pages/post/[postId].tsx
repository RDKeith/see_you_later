import { GetStaticPaths, GetStaticProps } from 'next';
import fs from 'fs';
import path from 'path';
import Link from 'next/link';

interface PostProps {
  post: {
    title: string;
    content: string;
  };
}

export default function Post({ post }: PostProps) {
  return (
    <div className="container mx-auto px-4 py-20">
      <Link href="/" className="text-blue-500 hover:underline mb-8 inline-block">
        &larr; Back to Home
      </Link>
      <h1 className="text-5xl font-bold mb-8">{post.title}</h1>
      <div className="prose lg:prose-xl">
        <p>{post.content}</p>
      </div>
    </div>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const postsDirectory = path.join(process.cwd(), 'public/posts');
  const filenames = fs.readdirSync(postsDirectory);

  const paths = filenames.map(filename => ({
    params: { postId: filename.replace('.txt', '') },
  }));

  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps = async context => {
  const { postId } = context.params;
  const filePath = path.join(process.cwd(), 'public/posts', `${postId}.txt`);
  const content = fs.readFileSync(filePath, 'utf8');
  const title = (postId as string).replace('.txt', '');

  return {
    props: {
      post: {
        title,
        content,
      },
    },
  };
};
