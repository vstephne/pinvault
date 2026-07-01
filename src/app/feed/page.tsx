import { getSession } from '@/lib/session';
import { amazonProducts, walmartProducts, Product } from '@/lib/products';
import Navbar from '@/components/Navbar';
import PinCard from '@/components/PinCard';
import Link from 'next/link';
import { Plug } from 'lucide-react';

export default async function FeedPage() {
  const session = await getSession();

  const hasAmazon = !!session.amazon;
  const hasWalmart = !!session.walmart;
  const connectedCount = [hasAmazon, hasWalmart].filter(Boolean).length;

  // Show unlocked products for connected stores; locked for the rest
  const pins: (Product & { locked: boolean })[] = [
    ...amazonProducts.map((p) => ({ ...p, locked: !hasAmazon })),
    ...walmartProducts.map((p) => ({ ...p, locked: !hasWalmart })),
  ].sort(() => Math.random() - 0.5);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar connectedCount={connectedCount} />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-black text-gray-900">My Pins</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              {connectedCount === 0
                ? 'Connect a store to unlock products'
                : `${pins.filter((p) => !p.locked).length} products available from ${connectedCount} connected store${connectedCount > 1 ? 's' : ''}`}
            </p>
          </div>

          {connectedCount < 2 && (
            <Link
              href="/connect"
              className="flex items-center gap-2 bg-pin-red text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-red-700 transition-colors"
            >
              <Plug className="w-4 h-4" />
              Connect stores
            </Link>
          )}
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-6">
          {['All', 'Amazon', 'Walmart'].map((tab) => (
            <button
              key={tab}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                tab === 'All'
                  ? 'bg-pin-dark text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="masonry">
          {pins.map((product) => (
            <PinCard key={product.id} product={product} locked={product.locked} />
          ))}
        </div>

        {/* Connect nudge */}
        {connectedCount === 0 && (
          <div className="mt-12 text-center py-16 bg-white rounded-2xl border border-gray-100">
            <p className="text-4xl mb-4">🔌</p>
            <h3 className="font-bold text-gray-900 text-xl mb-2">No stores connected yet</h3>
            <p className="text-gray-500 text-sm mb-6 max-w-xs mx-auto">
              Connect your Amazon or Walmart account via OAuth to unlock products and start pinning.
            </p>
            <Link
              href="/connect"
              className="inline-flex items-center gap-2 bg-pin-red text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-red-700 transition-colors"
            >
              Connect accounts
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
