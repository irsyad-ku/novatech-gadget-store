import { getAllCategories } from '@/lib/api';
import CategoryList from '@/components/CategoryList';
import BackButton from "@/components/BackButton"; // Import BackButton

export default async function CategoriesPage() {
  const categories = await getAllCategories();

  return (
    <div className="max-w-7xl mx-auto px-6 pt-24"> {/* Updated padding and max-width */}
      <BackButton /> {/* Added BackButton */}

      <div className="mb-16 text-center">
        <h1 className="text-4xl md:text-6xl font-black text-slate-800 mb-6">Device Categories</h1>
        <p className="text-gray-500 font-medium max-w-xl mx-auto text-lg">
          Browse our curated collection of gadgets by category to find exactly what you&apos;re looking for.
        </p>
        <div className="h-1.5 w-40 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 rounded-full mx-auto mt-8"></div>
      </div>

      <CategoryList categories={categories} />
    </div>
  );
}
