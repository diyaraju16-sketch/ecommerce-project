import Link from 'next/link';

export default function ProductCard({ product }) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition overflow-hidden flex flex-col"
    >
      <div className="aspect-square bg-gray-100 overflow-hidden">
        {product.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
            No image
          </div>
        )}
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-semibold text-gray-900 line-clamp-1">{product.name}</h3>
        {product.category_name && (
          <span className="text-xs text-brand-600 font-medium">{product.category_name}</span>
        )}
        <p className="text-sm text-gray-500 mt-1 line-clamp-2 flex-1">{product.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-bold text-gray-900">${Number(product.price).toFixed(2)}</span>
          <span
            className={`text-xs px-2 py-1 rounded-full ${
              product.stock > 0 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
            }`}
          >
            {product.stock > 0 ? 'In stock' : 'Out of stock'}
          </span>
        </div>
      </div>
    </Link>
  );
}
