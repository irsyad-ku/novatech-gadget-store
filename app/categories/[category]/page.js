import { getProductsByCategory } from '@/lib/api';
import ProductList from '@/components/ProductList';
import Link from 'next/link';
import BackButton from "@/components/BackButton"; // Import BackButton

export default async function CategoryPage({ params }) {
  const { category } = params;
  const products = await getProductsByCategory(category, { cache: 'no-store' });

  return (
    <div className="max-w-7xl mx-auto px-6 pt-24"> {/* Updated padding and max-width */}
      <BackButton /> {/* Added BackButton */}

      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-black text-slate-800 mb-4 capitalize">
          {category.replace('-', ' ')}
        </h1>
        <div className="h-1.5 w-32 bg-gradient-to-r from-cyan-500 to-indigo-600 rounded-full mt-4"></div>
      </div>

      <ProductList products={products} />
    </div>
  );
}
