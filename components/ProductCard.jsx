'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useFavorite } from '@/context/FavoriteContext';
import { useCart } from '@/context/CartContext';
import toast from 'react-hot-toast';
import { formatPrice } from '@/lib/formatPrice';

const ProductCard = React.memo(({ product }) => {
  const { toggleFavorite, isFavorite } = useFavorite();
  const { addToCart } = useCart();
  const favorited = isFavorite(product.id);

  const handleToggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(product);
    if (favorited) {
      toast.error('Removed from favorites');
    } else {
      toast.success('Added to favorites');
    }
  };
  
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast.success('Added to cart!');
  };

  return (
    <Link href={`/products/${product.id}`} className="block group">
      <div className="bg-white rounded-2xl shadow-md group-hover:shadow-xl transition-all duration-300 cursor-pointer group-hover:scale-105">
          <div className="relative h-48 overflow-hidden bg-slate-50 rounded-t-2xl">
              <Image
                  src={product.thumbnail}
                  alt={product.title}
                  fill
                  className="object-contain p-4 group-hover:scale-110 transition-transform duration-500 ease-in-out"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  loading="lazy"
              />
              <button 
                  onClick={handleToggleFavorite}
                  className={`absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-sm transition-all duration-300 transform active:scale-90 ${
                  favorited 
                      ? 'bg-red-500/80 text-white' 
                      : 'bg-black/20 text-white hover:bg-red-500/80'
                  }`}
              >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill={favorited ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
              </button>
          </div>
        
        <div className="p-4">
          <h3 className="text-base font-bold text-slate-800 mb-1 truncate group-hover:text-blue-600 transition-colors">
            {product.title}
          </h3>
          
          <div className="flex items-center justify-between">
            <span className="text-lg font-black text-blue-600">
                {formatPrice(product.price)}
            </span>
            
            <button 
              onClick={handleAddToCart}
              className="p-2 bg-slate-100 text-slate-600 rounded-full hover:bg-blue-600 hover:text-white active:scale-95 transition-all duration-300"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;
