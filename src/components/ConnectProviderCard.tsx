'use client';
import Link from 'next/link';
import { CheckCircle2, ChevronRight, Unplug } from 'lucide-react';
import { useState } from 'react';

interface ConnectProviderCardProps {
  provider: 'amazon' | 'walmart';
  connected: boolean;
  accountName?: string;
  connectedAt?: number;
  scopes?: string[];
  onDisconnect?: () => void;
}

const META = {
  amazon: {
    name: 'Amazon',
    logo: '🛒',
    bg: 'bg-[#FF9900]',
    border: 'border-[#FF9900]',
    text: 'text-[#FF9900]',
    description: 'Connect your Amazon account to pin and tag products from your wishlists and browsing history.',
    scopes: ['Your Amazon profile', 'Product catalog access', 'Wishlist products'],
    href: '/api/oauth/amazon/start',
  },
  walmart: {
    name: 'Walmart',
    logo: '🏪',
    bg: 'bg-[#0071DC]',
    border: 'border-[#0071DC]',
    text: 'text-[#0071DC]',
    description: 'Connect your Walmart account to save and pin products, track orders, and share deals.',
    scopes: ['Your Walmart profile', 'Wish list access', 'Order history'],
    href: '/api/oauth/walmart/start',
  },
};

export default function ConnectProviderCard({
  provider,
  connected,
  accountName,
  connectedAt,
  scopes,
  onDisconnect,
}: ConnectProviderCardProps) {
  const meta = META[provider];
  const [disconnecting, setDisconnecting] = useState(false);

  async function handleDisconnect() {
    setDisconnecting(true);
    await fetch(`/api/disconnect/${provider}`, { method: 'POST' });
    onDisconnect?.();
    setDisconnecting(false);
  }

  return (
    <div
      className={`rounded-2xl border-2 p-6 transition-all ${
        connected ? `${meta.border} bg-white` : 'border-gray-100 bg-white hover:border-gray-200'
      } shadow-sm`}
    >
      {/* Header */}
      <div className="flex items-center gap-4 mb-4">
        <div className={`w-14 h-14 ${meta.bg} rounded-2xl flex items-center justify-center text-2xl shadow-md`}>
          {meta.logo}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-gray-900 text-lg">{meta.name}</h3>
            {connected && (
              <CheckCircle2 className="w-5 h-5 text-green-500" />
            )}
          </div>
          {connected && accountName ? (
            <p className="text-sm text-gray-500">
              {accountName}
              {connectedAt && (
                <span className="text-xs text-gray-400 ml-2">
                  · Connected {new Date(connectedAt).toLocaleDateString()}
                </span>
              )}
            </p>
          ) : (
            <p className="text-sm text-gray-400">Not connected</p>
          )}
        </div>
      </div>

      <p className="text-sm text-gray-600 mb-4">{meta.description}</p>

      {/* Permissions */}
      <div className="mb-5">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
          {connected ? 'Granted access' : 'Will request access to'}
        </p>
        <ul className="space-y-1.5">
          {(connected ? scopes ?? meta.scopes : meta.scopes).map((s) => (
            <li key={s} className="flex items-center gap-2 text-sm text-gray-600">
              <ChevronRight className={`w-3.5 h-3.5 ${meta.text} flex-shrink-0`} />
              {s}
            </li>
          ))}
        </ul>
      </div>

      {/* Action */}
      {connected ? (
        <button
          onClick={handleDisconnect}
          disabled={disconnecting}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-red-100 text-red-500 font-semibold text-sm hover:bg-red-50 transition-colors disabled:opacity-50"
        >
          <Unplug className="w-4 h-4" />
          {disconnecting ? 'Disconnecting…' : 'Disconnect'}
        </button>
      ) : (
        <Link
          href={meta.href}
          className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl ${meta.bg} text-white font-bold text-sm hover:opacity-90 transition-opacity shadow-md`}
        >
          Connect {meta.name}
          <ChevronRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
}
