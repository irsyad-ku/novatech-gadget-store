import LoadingSpinner from '@/components/LoadingSpinner';

export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 text-center">
      <h2 className="text-2xl font-bold text-gray-700 mb-8 animate-pulse">Loading amazing gadgets...</h2>
      <LoadingSpinner />
    </div>
  );
}
