import Link from 'next/link';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth() || {};

  return (
    <header className="bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-md sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/products" className="text-xl font-bold tracking-tight">
          Able<span className="text-brand-100">Shop</span>
        </Link>

        <nav className="flex items-center gap-4 text-sm font-medium">
          <Link href="/products" className="hover:text-brand-100 transition">Products</Link>

          {user?.is_staff && (
            <Link href="/admin" className="hover:text-brand-100 transition">Admin</Link>
          )}

          {user ? (
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline text-brand-100">Hi, {user.username}</span>
              <button
                onClick={logout}
                className="bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="bg-white text-brand-700 px-3 py-1.5 rounded-lg hover:bg-brand-50 transition"
            >
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
