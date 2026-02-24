import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollToTop from "@/components/ScrollToTop"; // Added ScrollToTop import
import { CartProvider } from '@/context/CartContext';
import { FavoriteProvider } from '@/context/FavoriteContext';
import { Toaster } from 'react-hot-toast';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'NovaTech Gadget Store',
  description: 'Modern gadget store for smart people',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        <CartProvider>
          <FavoriteProvider>
            <Navbar />
            <main className="min-h-screen">
              {children}
            </main>
            <Footer />
          </FavoriteProvider>
        </CartProvider>
        <ScrollToTop /> {/* Added ScrollToTop component */}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
