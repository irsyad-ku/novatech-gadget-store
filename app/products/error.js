'use client';

import { useEffect } from 'react';

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-32 text-center">
      <div className="bg-red-50 border border-red-100 p-12 rounded-[2rem] max-w-2xl mx-auto">
        <div className="text-6xl mb-6">⚠️</div>
        <h2 className="text-3xl font-black text-red-800 mb-4">Something went wrong!</h2>
        <p className="text-red-600 font-medium mb-8">
          We encountered an error while fetching the gadgets. Please check your connection and try again.
        </p>
        <button
          onClick={() => reset()}
          className="bg-red-600 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-red-200 hover:bg-red-700 transition-colors"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
