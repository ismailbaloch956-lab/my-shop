import Image from "next/image";

export default function Product({ name, src, detail, category, price }) {
  return (
    <div className="group relative rounded-2xl border border-gray-100 bg-white overflow-hidden hover:border-indigo-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="relative overflow-hidden">
        <Image
          src={src}
          alt={name}
          width={400}
          height={300}
          className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-500"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {category && (
          <span className="absolute top-3 left-3 inline-block text-xs font-semibold bg-white/90 backdrop-blur-sm text-indigo-700 px-3 py-1 rounded-full shadow-sm">
            {category}
          </span>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
            {name}
          </h3>
          {price && (
            <span className="text-indigo-600 font-bold text-lg">
              ${price}
            </span>
          )}
        </div>
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
          {detail}
        </p>
      </div>
    </div>
  );
}
