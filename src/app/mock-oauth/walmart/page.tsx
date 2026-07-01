'use client';
import { useSearchParams, useRouter } from 'next/navigation';
import { useState, Suspense } from 'react';
import { ShoppingCart, Shield, ChevronRight, X } from 'lucide-react';

const SCOPE_LABELS: Record<string, string> = {
  profile: 'Your name and email address',
  wishlist: 'View your Walmart Wish Lists',
  orders: 'View your order history',
};

function WalmartConsentContent() {
  const params = useSearchParams();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const appName = params.get('app_name') ?? 'PinVault';
  const scopes = (params.get('scope') ?? 'profile').split(' ');
  const redirectUri = params.get('redirect_uri') ?? '';
  const state = params.get('state') ?? '';

  function allow() {
    setLoading(true);
    const mockCode = `walmart_mock_${Math.random().toString(36).slice(2)}`;
    const url = new URL(redirectUri);
    url.searchParams.set('code', mockCode);
    url.searchParams.set('state', state);
    router.push(url.toString());
  }

  function deny() {
    const url = new URL(redirectUri);
    url.searchParams.set('error', 'access_denied');
    url.searchParams.set('state', state);
    router.push(url.toString());
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      {/* Walmart-styled consent dialog */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Walmart header */}
        <div className="bg-[#0071DC] px-6 py-5 flex items-center gap-3">
          <div className="bg-[#FFC220] rounded-full p-2">
            <ShoppingCart className="w-6 h-6 text-[#0071DC]" />
          </div>
          <div>
            <p className="text-white text-xs font-medium opacity-80">Walmart</p>
            <p className="text-white font-bold text-lg leading-tight">Account Access</p>
          </div>
        </div>

        <div className="px-6 py-6">
          {/* App requesting access */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 bg-pin-red rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-white font-black text-xl">P</span>
            </div>
            <div>
              <p className="text-sm text-gray-500">Requesting access</p>
              <p className="font-bold text-gray-900 text-lg">{appName}</p>
              <p className="text-xs text-gray-400">pinvault.vercel.app</p>
            </div>
          </div>

          <p className="text-sm text-gray-600 mb-5">
            <strong>{appName}</strong> wants to connect to your Walmart account to let you
            pin and save your favourite Walmart products to your boards.
          </p>

          {/* Permissions */}
          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Permissions requested
            </p>
            <ul className="space-y-2">
              {scopes.map((s) => (
                <li key={s} className="flex items-center gap-2 text-sm text-gray-700">
                  <ChevronRight className="w-4 h-4 text-[#0071DC] flex-shrink-0" />
                  {SCOPE_LABELS[s] ?? s}
                </li>
              ))}
            </ul>
          </div>

          {/* Security note */}
          <div className="flex items-start gap-2 mb-7 text-xs text-gray-400">
            <Shield className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>
              Walmart will never share your password. You can revoke this access at
              any time from your Walmart account settings.
            </span>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={deny}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-gray-200 text-gray-600 font-semibold text-sm hover:bg-gray-50 transition-colors"
            >
              <X className="w-4 h-4" />
              Deny
            </button>
            <button
              onClick={allow}
              disabled={loading}
              className="flex-1 px-4 py-3 rounded-xl bg-[#0071DC] text-white font-bold text-sm hover:bg-[#0061BD] transition-colors disabled:opacity-60"
            >
              {loading ? 'Connecting…' : 'Allow Access'}
            </button>
          </div>
        </div>

        <div className="bg-[#F2F8FD] px-6 py-3 text-center">
          <p className="text-xs text-gray-400">
            Demo OAuth consent screen · In production this would be hosted by Walmart
          </p>
        </div>
      </div>
    </div>
  );
}

export default function WalmartOAuthPage() {
  return (
    <Suspense>
      <WalmartConsentContent />
    </Suspense>
  );
}
