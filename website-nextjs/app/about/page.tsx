import Link from 'next/link';

export default function About() {
  return (
    <main>
      <section className="bg-gray-200 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">About Lisa Furrow</h1>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="prose lg:prose-xl">
              <p>
                Lisa Furrow was a beloved wife, mother, and friend who touched the lives of many with her kindness, generosity, and unwavering faith. She had a passion for writing and sharing her thoughts on life, faith, and the world around her. This website is a collection of her writings, a place to remember her and be inspired by her words.
              </p>
              <p>
                Lisa was also a strong supporter of Hands of Hope Tucson, an organization that provides resources and support to families in need. To learn more about their work and how you can get involved, please visit their website:
              </p>
              <Link href="https://www.handsofhopetucson.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                Hands of Hope Tucson
              </Link>
            </div>
            <div>
              <img src="/path/to/your/image.jpg" alt="Lisa Furrow" className="rounded-lg shadow-lg" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}