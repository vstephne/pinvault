'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import Navbar from '@/components/Navbar';
import ConnectProviderCard from '@/components/ConnectProviderCard';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

interface VaultData {
  amazon: { name: string; email?: string; connectedAt: number; scopes: string[] } | null;
  walmart: { name: string; email?: string; connectedAt: number; scopes: string[] } | null;
}

const ERROR_MESSAGES: Record<string, string> = {
  amazon_denied: 'Amazon access was denied. You can try again whenever you\'re ready.',
  walmart_denied: 'Walmart access was denied.',
  invalid_state: 'The OAuth state was invalid (possible CSRF). Please try again.',
  no_code: 'No authorization code returned from the provider.',
  amazon_failed: 'Failed to complete Amazon connection. Check your credentials in .env.local.',
  walmart_failed: 'Failed to complete Walmart connection.',
};

function ConnectContent() {
  const params = useSearchParams();
  const [vault, setVault] = useState<VaultData | null>(null);
  const error = params.get('error');
  const connected = params.get('connected');

  useEffect(() => {
    fetch('/api/vault').then((r) => r.json()).then(setVault);
  }, []);

  const connectedCount = vault
    ? [vault.amazon, vault.walmart].filter(Boolean).length
    : 0;

  function refresh() {
    fetch('/api/vault').then((r) => r.json()).then(setVault);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar connectedCount={connectedCount} />

      <main className="max-w-3xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-black text-gray-900 mb-2">Connect your accounts</h1>
          <p className="text-gray-500">
            Authorise PinVault to access your Amazon and Walmart accounts via OAuth.
            Your tokens are stored in an encrypted session vault — never plaintext.
          </p>
        </div>

        {/* Error banner */}
        {error && (
          <div className="flex items-start gap-3 bg-red-50 border border-red-100 rounded-xl p-4 mb-6 animate-fade-in">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-700">{ERROR_MESSAGES[error] ?? error}</p>
          </div>
        )}

        {/* Success banner */}
        {connected && (
          <div className="flex items-center gap-3 bg-green-50 border border-green-100 rounded-xl p-4 mb-6 animate-fade-in">
            <CheckCircle2 className="w-5 h-5 text-green-500" />
            <p className="text-sm text-green-700">
              <strong className="capitalize">{connected}</strong> connected successfully! Token saved to your vault.
            </p>
          </div>
        )}

        {/* Provider cards */}
        <div className="grid sm:grid-cols-2 gap-4">
          <ConnectProviderCard
            provider="amazon"
            connected={!!vault?.amazon}
            accountName={vault?.amazon?.name}
            connectedAt={vault?.amazon?.connectedAt}
            scopes={vault?.amazon?.scopes}
            onDisconnect={refresh}
          />
          <ConnectProviderCard
            provider="walmart"
            connected={!!vault?.walmart}
            accountName={vault?.walmart?.name}
            connectedAt={vault?.walmart?.connectedAt}
            scopes={vault?.walmart?.scopes}
            onDisconnect={refresh}
          />
        </div>

        {/* How it works */}
        <div className="mt-10 bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="font-bold text-gray-900 mb-4">How the OAuth flow works</h2>
          <ol className="space-y-3">
            {[
              ['Click "Connect"', 'PinVault generates a CSRF state token and redirects you to the provider\'s auth page.'],
              ['Approve on their site', 'You log in on Amazon or Walmart\'s real domain and grant PinVault the listed permissions.'],
              ['Redirect back', 'The provider sends an authorization code to PinVault\'s callback URL.'],
              ['Token exchange', 'PinVault\'s server exchanges the code for an access token — client secret stays server-side.'],
              ['Vault storage', 'The access token is encrypted and stored in your HTTP-only session cookie (the vault). Never exposed to JS.'],
            ].map(([title, desc], i) => (
              <li key={i} className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-pin-red text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold text-gray-800">{title}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </main>
    </div>
  );
}

export default function ConnectPage() {
  return (
    <Suspense>
      <ConnectContent />
    </Suspense>
  );
}
