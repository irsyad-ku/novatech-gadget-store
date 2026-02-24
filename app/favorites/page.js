'use client';

import { useFavorite } from '@/context/FavoriteContext';
import ProductList from '@/components/ProductList';
import Link from 'next/link';
import BackButton from "@/components/BackButton"; // Import BackButton

export default function FavoritesPage() {
  const { favorites, clearFavorites } = useFavorite();

  return (
    <div className="max-w-7xl mx-auto px-6 pt-24"> {/* Updated padding and max-width for the main container */}
      <BackButton /> {/* Added BackButton */}
      <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-10">
        <div className="relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-50 text-pink-600 text-xs font-black uppercase tracking-widest mb-6">
             Your Personal Collection
          </div>
          <h1 className="text-5xl lg:text-7xl font-black text-slate-900 leading-none">
            Saved <span className="text-gradient">Gadgets</span>
          </h1>
          <div className="h-2 w-40 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full mt-8"></div>
        </div>

        {favorites.length > 0 && (
          <button 
            onClick={clearFavorites}
            className="group flex items-center gap-3 px-8 py-4 bg-white border-2 border-slate-100 text-slate-400 font-black rounded-3xl hover:border-red-100 hover:text-red-500 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-red-50"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:rotate-12 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Clear Collection
          </button>
        )}
      </div>

      {favorites.length === 0 ? (
        <div className="relative p-12 md:p-24 bg-white rounded-[4rem] shadow-2xl shadow-blue-100 border border-slate-50 max-w-4xl mx-auto text-center overflow-hidden">
          {/* Decorative backgrounds */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-blue-50 rounded-full blur-[100px] -z-10 opacity-50"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-pink-50 rounded-full blur-[100px] -z-10 opacity-50"></div>

          <div className="text-9xl mb-12 animate-float inline-block">💖</div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">No favorites yet</h2>
          <p className="text-slate-500 font-medium mb-12 text-xl max-w-xl mx-auto leading-relaxed">
            Your collection is waiting for its first masterpiece. Explore our gadgets and save what inspires you.
          </p>
          <Link 
            href="/products" 
            className="inline-flex items-center gap-3 bg-slate-900 text-white px-12 py-6 rounded-[2rem] font-black text-xl shadow-2xl shadow-slate-200 hover:bg-blue-600 hover:shadow-blue-200 hover:scale-105 active:scale-95 transition-all duration-300"
          >
            Browse Gadgets
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      ) : (
        <ProductList products={favorites} />
      )}
    </div>
  );
}
