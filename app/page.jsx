import Link from 'next/link'; // Keep Link for CTA buttons
import FeaturedProductsSSR from '@/components/FeaturedProductsSSR';
import DeviceCategories from '@/components/DeviceCategories';
import WhyShop from '@/components/WhyShop';

export default function HomePage() {
  return (
    <div>
      {/* SECTION 1 — Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center text-center py-20 md:py-28 bg-gradient-to-br from-cyan-50 via-white to-purple-50 overflow-visible">
        {/* Blurred Circles */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-300 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-blue-400 rounded-full blur-3xl opacity-20"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          {/* Badge */}
          <div className="inline-block mb-4 px-4 py-1 bg-cyan-100 text-cyan-700 rounded-full text-sm font-medium">
            🚀 Trusted Gadget Store in Indonesia
          </div>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight md:leading-tight pb-2 bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
            NovaTech Gadget Store
          </h1>
          <p className="text-gray-600 text-lg md:text-xl mt-4 max-w-3xl mx-auto">
            Smart Devices for Smart People. Discover the latest smartphones, laptops, tablets, and accessories designed for performance and style.
          </p>

          {/* CTA Buttons */}
          <div className="mt-6 flex gap-4 justify-center">
            <Link href="/products" className="px-6 py-3 bg-cyan-500 text-white rounded-xl shadow hover:bg-cyan-600 transition">
              Browse Products
            </Link>

            <Link href="/categories" className="px-6 py-3 bg-white border border-gray-300 rounded-xl hover:shadow transition">
              View Categories
            </Link>
          </div>

          {/* Animated Divider */}
          <div className="mt-10 w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full"></div>
        </div>
      </section>

      <div className="space-y-20 md:space-y-28 py-20">
        {/* SECTION 2 — Featured Products */}
        <div className="max-w-7xl mx-auto px-6 w-full">
          <FeaturedProductsSSR />
        </div>

        {/* SECTION 3 — Device Categories */}
        <div className="max-w-7xl mx-auto px-6 w-full">
          <DeviceCategories />
        </div>

        {/* SECTION 4 — Why Shop With Us */}
        <div className="max-w-7xl mx-auto px-6 w-full">
          <WhyShop />
        </div>
      </div>
    </div>
  );
}
