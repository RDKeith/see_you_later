import Link from 'next/link';

const organizations = [
  {
    name: 'Hands of Hope Tucson',
    url: 'https://www.handsofhopetucson.com/',
    description: 'A non-profit organization that provides essential services to families in need in the Tucson area.',
  },
];

export default function Organizations() {
  return (
    <main>
      <section className="bg-gray-200 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Organizations Lisa Supported</h1>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {organizations.map((org) => (
              <div key={org.name} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="p-6">
                  <h2 className="text-2xl font-bold mb-4">{org.name}</h2>
                  <p className="text-gray-700 mb-4">{org.description}</p>
                  <Link href={org.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    Visit Website
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}