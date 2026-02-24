'use client';

import { useCart } from '@/context/CartContext';
import { useState, useCallback } from 'react';
import toast from 'react-hot-toast';

export default function AddToCartButton({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = useCallback(() => {
    addToCart(product);
    setAdded(true);
    toast.success('Added to cart!');
    setTimeout(() => setAdded(false), 2000);
  }, [addToCart, product]);

  return (
    <button
      onClick={handleAdd}
      className={`relative w-full py-5 rounded-3xl font-black text-xl shadow-2xl transition-all duration-300 flex items-center justify-center gap-3 active:scale-95 overflow-hidden ${
        added 
          ? 'bg-green-500 text-white shadow-green-200' 
          : 'bg-slate-900 text-white shadow-slate-300 hover:bg-blue-600 hover:shadow-blue-200'
      }`}
    >
      <div className={`absolute inset-0 bg-white/20 transition-transform duration-1000 ${added ? 'translate-x-0' : '-translate-x-full'}`}></div>
      
      <span className="relative z-10 flex items-center gap-3">
        {added ? (
          <>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
            Added!
          </>
        ) : (
          <>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            Add to Cart
          </>
        )}
      </span>
    </button>
  );
}
