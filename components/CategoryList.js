import Link from 'next/link';

const categoryIcons = {
  smartphones: '📱',
  laptops: '💻',
  tablets: '📟',
  'mobile-accessories': '🎧',
};

const categoryGradients = {
  smartphones: 'from-cyan-400 to-blue-500',
  laptops: 'from-blue-500 to-indigo-600',
  tablets: 'from-indigo-500 to-purple-600',
  'mobile-accessories': 'from-purple-500 to-pink-600',
};

export default function CategoryList({ categories }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {categories.map((category) => (
        <Link 
          key={category} 
          href={`/categories/${category}`}
          className="group relative h-80 overflow-hidden rounded-[2.5rem] transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-200"
        >
          {/* Gradient Background */}
          <div className={`absolute inset-0 bg-gradient-to-br ${categoryGradients[category] || 'from-slate-400 to-slate-600'} transition-transform duration-700 group-hover:scale-110`}></div>
          
          {/* Animated Circles */}
          <div className="absolute top-[-10%] right-[-10%] w-32 h-32 bg-white/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
          
          {/* Content */}
          <div className="relative h-full p-10 flex flex-col items-center justify-center text-center z-10">
            <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-[2rem] flex items-center justify-center text-5xl mb-8 border border-white/30 transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">
               {categoryIcons[category] || '📦'}
            </div>
            
            <h3 className="text-2xl font-black text-white capitalize mb-3 tracking-tight">
              {category.replace('-', ' ')}
            </h3>
            
            <div className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full border border-white/20 text-white text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
              Explore Collection
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
