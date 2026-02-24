import ProductCard from './ProductCard';
import { ALLOWED_CATEGORIES } from '@/lib/constants';

async function getFeaturedProducts() {
  // Using SSG with revalidation for better performance
  const res = await fetch('https://dummyjson.com/products?limit=0', {
    next: { revalidate: 3600 }, // Revalidate every hour
  });
  if (!res.ok) {
    // This will activate the closest `error.js` Error Boundary
    throw new Error('Failed to fetch featured products');
  }
  const data = await res.json();
  const filteredProducts = data.products.filter(product =>
    ALLOWED_CATEGORIES.includes(product.category)
  );
  return filteredProducts.slice(0, 12);
}

export default async function FeaturedProductsSSR() {
  const products = await getFeaturedProducts();

  return (
    <section>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800">Featured Products</h2>
        <p className="text-gray-500">Explore our most popular gadgets</p>
      </div>

      <div className="flex gap-6 pb-4 -mx-4 px-4 overflow-x-auto">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
