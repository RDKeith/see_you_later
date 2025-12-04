
import Link from 'next/link';

const GivePage = () => {
  return (
    <main className="container mx-auto px-4 py-20 text-center">
      <h1 className="text-5xl font-bold mb-4">Give</h1>
      <p className="text-xl mb-12">
        Your generous giving allows us to continue our mission.
      </p>
      <div className="max-w-md mx-auto">
        <div className="border p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Online Giving</h2>
          <p className="mb-4">Click the button below to give online.</p>
          <Link href="#" className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-primary/80">
            Give Now
          </Link>
        </div>
      </div>
    </main>
  );
};

export default GivePage;
