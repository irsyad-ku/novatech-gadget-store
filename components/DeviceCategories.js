import Link from 'next/link';
import { Smartphone, Laptop, Tablet, Headphones } from 'lucide-react';

const categories = [
  { name: 'smartphones', icon: <Smartphone size={48} className="text-blue-500" /> },
  { name: 'laptops', icon: <Laptop size={48} className="text-blue-500" /> },
  { name: 'tablets', icon: <Tablet size={48} className="text-blue-500" /> },
  { name: 'mobile-accessories', icon: <Headphones size={48} className="text-blue-500" /> },
];

export default function DeviceCategories() {
  return (
    <section className="max-w-7xl mx-auto px-4">
      
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-gray-800">
          Device Categories
        </h2>

        <p className="text-gray-500 max-w-2xl mx-auto">
          Browse our curated collection of gadgets by category to find exactly what you&apos;re looking for.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((category) => (
          <Link
            href={`/products?category=${category.name}`}
            key={category.name}
          >
            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:scale-105 transition-all p-6 flex flex-col items-center text-center cursor-pointer">

              {category.icon}

              <h3 className="mt-4 font-bold capitalize">
                {category.name.replace('-', ' ')}
              </h3>

            </div>
          </Link>
        ))}
      </div>

    </section>
  );
}