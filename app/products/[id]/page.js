import { getProductById } from '@/lib/api';
import Image from 'next/image';
import AddToCartButton from '@/components/AddToCartButton';
import FavoriteButton from '@/components/FavoriteButton';
import Link from 'next/link';
import { formatPrice } from '@/lib/formatPrice';
import BackButton from "@/components/BackButton";

export default async function ProductDetailPage({ params }) {
  const { id } = params;
  const product = await getProductById(id, { cache: 'no-store' });

  return (
    <div className="max-w-7xl mx-auto px-6 pt-24">
      <BackButton />

      {/* Navigation Breadcrumb */}
      <nav className="flex mb-12" aria-label="Breadcrumb">
        <ol className="flex items-center space-x-4 text-sm font-bold">
          <li>
            <Link href="/" className="text-slate-400 hover:text-blue-600 transition-colors">Home</Link>
          </li>
          <li className="flex items-center space-x-4">
            <span className="text-slate-300">/</span>
            <Link href="/products" className="text-slate-400 hover:text-blue-600 transition-colors">Products</Link>
          </li>
          <li className="flex items-center space-x-4">
            <span className="text-slate-300">/</span>
            <span className="text-blue-600">{product.title}</span>
          </li>
        </ol>
      </nav>

      <div className="grid lg:grid-cols-2 gap-20 items-start">
        {/* Left: Product Media */}
        <div className="space-y-8 sticky top-32">
          <div className="relative aspect-square rounded-[3rem] overflow-hidden bg-white shadow-2xl shadow-blue-100 border border-slate-100 group">
             {/* Decorative element inside image frame */}
             <div className="absolute top-10 left-10 w-32 h-32 bg-blue-100 rounded-full blur-[80px] opacity-30"></div>
             
             <Image
              src={product.thumbnail}
              alt={product.title}
              fill
              className="object-contain p-12 group-hover:scale-105 transition-transform duration-1000"
              priority
            />
          </div>
          
          <div className="grid grid-cols-4 gap-6">
            {product.images?.slice(0, 4).map((img, idx) => (
              <button 
                key={idx} 
                className="relative aspect-square rounded-[1.5rem] overflow-hidden bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all group"
              >
                <Image src={img} alt={`${product.title} ${idx}`} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Product Details */}
        <div className="flex flex-col">
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-xs font-black uppercase tracking-widest border border-blue-100">
              {product.category}
            </span>
            <span className="px-4 py-1.5 rounded-full bg-slate-100 text-slate-600 text-xs font-black uppercase tracking-widest border border-slate-200">
              {product.brand}
            </span>
          </div>

          <h1 className="text-5xl lg:text-6xl font-black text-slate-900 mb-6 leading-tight tracking-tight">
            {product.title}
          </h1>
          
          <div className="flex items-center gap-6 mb-10">
            <div className="flex items-center px-4 py-2 bg-yellow-50 rounded-2xl border border-yellow-100">
              <span className="text-yellow-500 text-xl mr-2">★</span>
              <span className="text-yellow-700 font-black">{product.rating}</span>
              <span className="mx-2 text-yellow-200">|</span>
              <span className="text-yellow-600 text-sm font-bold">Verified Product</span>
            </div>
            <div className={`px-4 py-2 rounded-2xl border font-bold text-sm ${
              product.stock > 0 ? 'bg-green-50 text-green-700 border-green-100' : 'bg-red-50 text-red-700 border-red-100'
            }`}>
              {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
            </div>
          </div>

          <div className="relative mb-12 p-8 rounded-[2.5rem] bg-slate-900 overflow-hidden shadow-2xl">
             {/* Gradient Background Decoration */}
             <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 blur-[60px]"></div>
             <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-500/20 blur-[60px]"></div>
             
             <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                   <div className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-1">Current Price</div>
                   <div className="text-6xl font-black text-white leading-none">
                     {formatPrice(product.price)}
                   </div>
                </div>
                <div className="flex flex-col text-left sm:text-right">
                   <div className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-1">Shipping Policy</div>
                   <div className="text-blue-400 font-black text-lg">Free Express Delivery</div>
                </div>
             </div>
          </div>

          <div className="glass-card p-10 rounded-[3rem] mb-12">
            <h3 className="text-lg font-black text-slate-900 mb-4 uppercase tracking-tighter">Product Overview</h3>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              {product.description}
            </p>
            
            <div className="grid grid-cols-2 gap-8 mt-10 pt-10 border-t border-slate-200/50">
               <div className="space-y-1">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global Ranking</div>
                  <div className="text-slate-900 font-black text-xl">Top 1% Tech</div>
               </div>
               <div className="space-y-1">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Quality Assurance</div>
                  <div className="text-slate-900 font-black text-xl">Verified Seller</div>
               </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-[2]">
              <AddToCartButton product={product} />
            </div>
            <div className="flex-1">
              <FavoriteButton product={product} />
            </div>
          </div>
          
          <div className="mt-12 p-6 rounded-3xl bg-blue-50 border border-blue-100 flex items-center justify-center gap-8">
            <div className="flex items-center gap-2 text-blue-700 font-bold text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Secure Payment
            </div>
            <div className="flex items-center gap-2 text-blue-700 font-bold text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              30-Day Returns
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
