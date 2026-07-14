import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import api from '../../lib/api';

export default function ProductDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/products/${id}/`);
        setProduct(data);
        setError('');
      } catch (err) {
        setError('Product not found.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="max-w-4xl mx-auto px-4 py-10 text-gray-500">Loading…</div>;
  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10">
        <p className="text-red-600">{error}</p>
        <Link href="/products" className="text-brand-600 hover:underline">
          &larr; Back to products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <Link href="/products" className="text-brand-600 hover:underline text-sm">
        &larr; Back to products
      </Link>

      <div className="mt-4 grid sm:grid-cols-2 gap-8 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
          {product.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              No image
            </div>
          )}
        </div>

        <div className="flex flex-col">
          {product.category_name && (
            <span className="text-xs font-medium text-brand-600 mb-1">{product.category_name}</span>
          )}
          <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
          <p className="text-3xl font-bold text-gray-900 mt-3">${Number(product.price).toFixed(2)}</p>

          <span
            className={`mt-3 inline-block w-fit text-xs px-2 py-1 rounded-full ${
              product.stock > 0 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
            }`}
          >
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </span>

          <p className="text-gray-600 mt-4 leading-relaxed">{product.description}</p>

          <button
            disabled={product.stock === 0}
            className="mt-auto bg-brand-600 hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium py-2.5 rounded-lg transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
