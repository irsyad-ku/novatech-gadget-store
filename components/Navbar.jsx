'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useFavorite } from '@/context/FavoriteContext';
import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const { cartCount } = useCart();
  const { favorites } = useFavorite();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  
  const favCount = favorites.length;

  const handleSearch = useCallback((e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  }, [searchQuery, router]);

  const navLinks = [
    { name: 'Products', href: '/products' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <Link href="/" className="group">
              <span className="text-3xl font-black bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 bg-clip-text text-transparent group-hover:opacity-80 transition-opacity">
                NovaTech
              </span>
            </Link>
          </div>
          
          {/* Desktop Search Bar */}
          <div className="hidden md:flex flex-grow max-w-md mx-8 items-center">
            <form onSubmit={handleSearch} className="w-full relative">
              <input 
                type="text" 
                placeholder="Search gadgets..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-100/50 focus:bg-white border-transparent focus:border-blue-200 border rounded-xl px-4 py-2.5 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500/10 transition-all font-medium text-slate-700"
              />
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </form>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name}
                href={link.href} 
                className="text-slate-600 hover:text-blue-600 font-bold transition-all duration-300 relative group text-sm"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
            
            <div className="flex items-center space-x-3 border-l border-slate-200 pl-6">
              <Link href="/favorites" className="relative p-2 text-pink-500 hover:bg-pink-50 rounded-xl transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.5 3c1.372 0 2.62.518 3.562 1.375C11.938 3.518 13.186 3 14.5 3c2.786 0 5.25 2.322 5.25 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
                </svg>
                {favCount > 0 && (
                  <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center bg-red-500 text-white text-[8px] font-black rounded-full ring-2 ring-white">
                    {favCount}
                  </span>
                )}
              </Link>

              <Link href="/cart" className="relative p-2 text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center bg-blue-600 text-white text-[8px] font-black rounded-full ring-2 ring-white">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Mobile Buttons */}
          <div className="md:hidden flex items-center space-x-4">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 focus:outline-none transition-colors"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-500 overflow-hidden ${
        isOpen ? 'max-h-[500px] border-t border-slate-100 bg-white' : 'max-h-0'
      }`}>
        <div className="px-4 pt-4 pb-8 space-y-4">
          <form onSubmit={handleSearch} className="relative">
            <input 
              type="text" 
              placeholder="Search gadgets..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-100 border-none rounded-xl px-4 py-3 pl-10 focus:ring-2 focus:ring-blue-500/20 outline-none font-medium"
            />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </form>

          <div className="grid grid-cols-3 gap-2">
            {navLinks.map((link) => (
              <Link 
                key={link.name}
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center py-3 text-xs font-bold text-slate-700 bg-slate-50 rounded-xl"
              >
                {link.name}
              </Link>
            ))}
          </div>
          
          <div className="grid grid-cols-2 gap-4 pt-2">
            <Link 
              href="/favorites" 
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 py-4 bg-pink-50 text-pink-600 rounded-2xl font-bold text-sm"
            >
              Favorites ({favCount})
            </Link>
            <Link 
              href="/cart" 
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 py-4 bg-blue-50 text-blue-600 rounded-2xl font-bold text-sm"
            >
              Cart ({cartCount})
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
