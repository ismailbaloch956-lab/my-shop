import Image from "next/image";

export default function Product({ name, src, detail, category, price }) {
  const imageSrc = src?.includes("photo-1507473885765-e6ed057ab6fe")
    ? "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=400&q=80"
    : src;

  return (
    <div className="group relative rounded-3xl border border-gray-100 bg-white overflow-hidden hover:border-indigo-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 hover-lift">
      <div className="relative overflow-hidden aspect-[4/3] bg-gray-50">
        <Image
          src={imageSrc}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-4 left-4 z-10 flex gap-2">
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/90 backdrop-blur-sm text-indigo-700 shadow-sm border border-white/50">
            {category}
          </span>
          <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
        </div>
        <button className="absolute bottom-4 right-4 z-10 p-3 bg-white/90 backdrop-blur-md rounded-full text-indigo-600 shadow-lg opacity-0 group-hover:opacity-100 hover:scale-110 transition-all duration-300 border border-white/50">
          🛒
        </button>
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors leading-tight">
              {name}
            </h3>
            <p className="text-gray-500 text-sm mt-1 line-clamp-2">
              {detail}
            </p>
          </div>
          <span className="text-2xl font-bold text-indigo-600">
            ${price}
          </span>
        </div>
        <div className="mt-4 flex items-center gap-2 text-xs font-medium text-gray-400">
          <span className="flex items-center gap-1">⭐ 4.8</span>
          <span className="w-px h-3 bg-gray-300" />
          <span>In Stock</span>
        </div>
      </div>
    </div>
  );
}
