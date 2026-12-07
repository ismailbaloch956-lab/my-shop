import Image from "next/image";

export default function Product({ name, src, detail, category, price }) {
  return (
    <div className="group relative rounded-xl border bg-white overflow-hidden hover:border-indigo-300 transition-colors shadow-sm">
      <Image
        src={src}
        alt={name}
        width={400}
        height={300}
        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        priority
      />
      <div className="p-4">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
          {price && <span className="text-indigo-600 font-bold">${price}</span>}
        </div>
        {category && (
          <span className="inline-block text-xs font-medium bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full mb-2">
            {category}
          </span>
        )}
        <p className="text-gray-600 text-sm">{detail}</p>
      </div>
    </div>
  );
}
