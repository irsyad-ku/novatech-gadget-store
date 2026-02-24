'use client';

import { useFavorite } from '@/context/FavoriteContext';
import { useCallback } from 'react';
import toast from 'react-hot-toast';

export default function FavoriteButton({ product }) {
  const { toggleFavorite, isFavorite } = useFavorite();
  const favorited = isFavorite(product.id);

  const handleToggle = useCallback(() => {
    toggleFavorite(product);
    if (favorited) {
      toast.error('Removed from favorites');
    } else {
      toast.success('Added to favorites');
    }
  }, [toggleFavorite, product, favorited]);

  return (
    <button
      onClick={handleToggle}
      className={`w-full py-5 rounded-3xl font-black text-xl border-2 transition-all duration-300 flex items-center justify-center gap-3 active:scale-95 ${
        favorited 
          ? 'bg-red-50 border-red-100 text-red-600 shadow-xl shadow-red-50' 
          : 'bg-white border-slate-200 text-slate-400 hover:border-slate-300 hover:text-red-500 hover:bg-red-50 shadow-lg shadow-slate-50'
      }`}
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill={favorited ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
      {favorited ? 'Favorited' : 'Favorite'}
    </button>
  );
}
