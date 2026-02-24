'use client';

import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import Image from 'next/image';
import { formatPrice } from '@/lib/formatPrice'; // Import formatPrice
import BackButton from "@/components/BackButton"; // Import BackButton

export default function CartPage() {
  const { cart, removeFromCart, clearCart, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <div className="relative p-12 md:p-24 bg-white rounded-[4rem] shadow-2xl shadow-blue-100 border border-slate-50 max-w-4xl mx-auto overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-50 rounded-full blur-[100px] -z-10 opacity-50"></div>
          <div className="text-9xl mb-12 animate-float inline-block">🛒</div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Your cart is empty</h2>
          <p className="text-slate-500 font-medium mb-12 text-xl max-w-xl mx-auto leading-relaxed">
            Looks like you haven&apos;t added any amazing gadgets to your cart yet. Let&apos;s change that!
          </p>
          <Link 
            href="/products" 
            className="inline-flex items-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-12 py-6 rounded-[2rem] font-black text-xl shadow-2xl shadow-blue-200 hover:scale-105 active:scale-95 transition-all duration-300"
          >
            Start Shopping
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 pt-24">
      <BackButton /> {/* Added BackButton */}
      <div className="mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-xs font-black uppercase tracking-widest mb-6">
           Checkout Securely
        </div>
        <h1 className="text-5xl lg:text-7xl font-black text-slate-900 leading-none">
          Shopping <span className="text-gradient">Cart</span>
        </h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-16 items-start">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-8">
          {cart.map((item) => (
            <div key={item.id} className="group glass-card p-8 rounded-[2.5rem] flex flex-col sm:flex-row items-center gap-8 hover:shadow-2xl transition-all duration-500">
              <div className="relative w-40 h-40 rounded-[2rem] overflow-hidden bg-white border border-slate-100 flex-shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                <Image src={item.thumbnail} alt={item.title} fill className="object-contain p-4" />
              </div>
              
              <div className="flex-grow text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-3 mb-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-blue-500 bg-blue-50 px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>
                <h3 className="text-2xl font-black text-slate-800 mb-2">{item.title}</h3>
                <div className="flex items-center justify-center sm:justify-start gap-6">
                  <div className="flex items-center bg-slate-100 px-4 py-2 rounded-2xl">
                    <span className="text-slate-400 text-xs font-black uppercase tracking-widest mr-3">Qty</span>
                    <span className="text-slate-900 font-black">{item.quantity}</span>
                  </div>
                  <div className="text-3xl font-black text-blue-600">{formatPrice(item.price)}</div>
                </div>
              </div>

              <button 
                onClick={() => removeFromCart(item.id)}
                className="p-5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-[1.5rem] transition-all duration-300 active:scale-90"
                title="Remove Item"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          ))}

          <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-10">
             <button 
               onClick={clearCart}
               className="text-slate-400 font-bold hover:text-red-500 transition-colors flex items-center gap-2 border-b-2 border-transparent hover:border-red-100 pb-1"
             >
               Clear Entire Cart
             </button>
             <Link href="/products" className="group flex items-center gap-3 bg-white border border-slate-200 px-8 py-4 rounded-2xl font-bold text-slate-700 hover:bg-slate-50 transition-all">
               Continue Shopping 
               <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
             </Link>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl sticky top-32 overflow-hidden">
             {/* Gradient Background Decoration */}
             <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 blur-[60px]"></div>
            
            <h2 className="text-3xl font-black mb-10 tracking-tight">Order Summary</h2>
            
            <div className="space-y-6 mb-10">
              <div className="flex justify-between text-slate-400 font-bold">
                <span className="uppercase tracking-widest text-xs">Subtotal</span>
                <span className="text-xl text-white font-black">{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between text-slate-400 font-bold">
                <span className="uppercase tracking-widest text-xs">Shipping</span>
                <span className="text-blue-400 font-black">FREE</span>
              </div>
              <div className="pt-6 border-t border-slate-800 flex justify-between items-end">
                <div className="flex flex-col">
                   <span className="uppercase tracking-[0.2em] text-[10px] font-black text-blue-500 mb-1">Total Amount</span>
                                         <span className="text-5xl font-black text-white leading-none">{formatPrice(cartTotal)}</span>                </div>
              </div>
            </div>

            <button className="w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 text-white py-6 rounded-[2rem] font-black text-2xl shadow-xl shadow-blue-500/20 hover:scale-[1.02] active:scale-95 transition-all duration-300 mb-8">
              Pay Now
            </button>
            
            <div className="flex flex-col items-center gap-4 py-6 px-4 bg-white/5 rounded-[2rem] border border-white/5">
               <div className="flex items-center gap-3 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                 </svg>
                 Encrypted Transaction
               </div>
               <div className="flex gap-4 opacity-50 grayscale hover:grayscale-0 transition-all">
                  <div className="w-10 h-6 bg-white/20 rounded"></div>
                  <div className="w-10 h-6 bg-white/20 rounded"></div>
                  <div className="w-10 h-6 bg-white/20 rounded"></div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
