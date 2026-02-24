import { Suspense } from 'react';
import AllProductsCSR from '@/components/AllProductsCSR';
import LoadingSpinner from '@/components/LoadingSpinner';
import BackButton from "@/components/BackButton"; // Import BackButton

export const dynamic = 'force-dynamic';

export default function ProductsPage({ searchParams }) {
  const query = searchParams.search || '';
  const category = searchParams.category || '';

  const getTitle = () => {
    if (query && category) return `Results for "${query}" in ${category}`;
    if (query) return `Search Results for "${query}"`;
    if (category) return `Products in ${category}`;
    return 'Our Gadget Collection';
  };

  return (
    <div className="max-w-7xl mx-auto px-6 pt-24"> {/* Updated padding and max-width */}
      <BackButton /> {/* Added BackButton */}

      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-black text-slate-800 mb-4 capitalize">
          {getTitle()}
        </h1>
        <div className="h-1.5 w-32 bg-gradient-to-r from-cyan-500 to-indigo-600 rounded-full mt-6"></div>
      </div>

      <Suspense fallback={<LoadingSpinner />}>
        <AllProductsCSR />
      </Suspense>
    </div>
  );
}
