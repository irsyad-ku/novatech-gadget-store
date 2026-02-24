export default function ProductSkeleton() {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 p-6 space-y-6">
      <div className="aspect-square bg-slate-100 rounded-2xl animate-pulse"></div>
      <div className="space-y-3">
        <div className="h-6 w-3/4 bg-slate-100 rounded-lg animate-pulse"></div>
        <div className="h-4 w-full bg-slate-100 rounded-lg animate-pulse"></div>
        <div className="h-4 w-1/2 bg-slate-100 rounded-lg animate-pulse"></div>
      </div>
      <div className="flex justify-between items-center pt-4">
        <div className="h-10 w-24 bg-slate-100 rounded-xl animate-pulse"></div>
        <div className="h-12 w-12 bg-slate-100 rounded-xl animate-pulse"></div>
      </div>
    </div>
  );
}
