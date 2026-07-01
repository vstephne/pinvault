import { getSession } from '@/lib/session';
import Navbar from '@/components/Navbar';
import Link from 'next/link';
import { ShieldCheck, Clock, KeyRound, Unplug, Plug } from 'lucide-react';
import { Suspense } from 'react';

function TokenCard({
  provider,
  account,
}: {
  provider: string;
  account: { name: string; email?: string; connectedAt: number; expiresAt: number; scopes: string[]; accessToken: string };
}) {
  const isExpired = account.expiresAt < Date.now();
  const redacted = `${account.accessToken.slice(0, 8)}${'•'.repeat(20)}`;

  const providerColor =
    provider === 'amazon' ? 'border-[#FF9900] bg-[#FFF8EE]' : 'border-[#0071DC] bg-[#EEF6FF]';
  const badgeColor =
    provider === 'amazon' ? 'bg-[#FF9900] text-white' : 'bg-[#0071DC] text-white';

  return (
    <div className={`rounded-2xl border-2 p-6 ${providerColor}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full uppercase ${badgeColor}`}>
            {provider}
          </span>
          <div>
            <p className="font-bold text-gray-900">{account.name}</p>
            {account.email && <p className="text-xs text-gray-500">{account.email}</p>}
          </div>
        </div>
        <form action={`/api/disconnect/${provider}`} method="post">
          <button
            type="submit"
            className="flex items-center gap-1 text-xs text-red-400 hover:text-red-600 transition-colors font-medium"
          >
            <Unplug className="w-3.5 h-3.5" />
            Revoke
          </button>
        </form>
      </div>

      {/* Token display */}
      <div className="bg-white/70 rounded-xl p-3 mb-4 font-mono text-xs text-gray-600 flex items-center gap-2">
        <KeyRound className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
        {redacted}
      </div>

      {/* Meta */}
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="flex items-center gap-1.5 text-gray-500">
          <Clock className="w-3.5 h-3.5" />
          Connected {new Date(account.connectedAt).toLocaleDateString()}
        </div>
        <div className={`flex items-center gap-1.5 font-medium ${isExpired ? 'text-red-500' : 'text-green-600'}`}>
          <span className={`w-2 h-2 rounded-full ${isExpired ? 'bg-red-400' : 'bg-green-400'}`} />
          {isExpired ? 'Expired' : `Expires ${new Date(account.expiresAt).toLocaleTimeString()}`}
        </div>
      </div>

      {/* Scopes */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {account.scopes.map((s) => (
          <span key={s} className="text-xs bg-white/80 text-gray-600 px-2 py-0.5 rounded-full border border-gray-100">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

export default async function VaultPage() {
  const session = await getSession();
  const connectedCount = [session.amazon, session.walmart].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar connectedCount={connectedCount} />

      <main className="max-w-2xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-2xl font-black text-gray-900">Token Vault</h1>
        </div>
        <p className="text-sm text-gray-500 mb-8">
          OAuth access tokens from connected providers are stored here, encrypted
          inside an HTTP-only cookie using AES-256-GCM (via iron-session).
          They are never exposed to browser JavaScript.
        </p>

        {/* Security callout */}
        <div className="bg-gray-900 text-white rounded-2xl p-5 mb-8 text-sm">
          <p className="font-bold mb-1 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-green-400" />
            How tokens are protected
          </p>
          <ul className="space-y-1 text-gray-300 text-xs mt-2">
            <li>• Encrypted with AES-256-GCM before writing to cookie</li>
            <li>• <code>HttpOnly</code> — inaccessible to any JavaScript</li>
            <li>• <code>SameSite=Lax</code> — CSRF-resistant</li>
            <li>• OAuth CSRF state token verified on every callback</li>
            <li>• Revoke at any time — removes token from vault immediately</li>
          </ul>
        </div>

        {/* Connected tokens */}
        {connectedCount === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
            <p className="text-4xl mb-3">🔐</p>
            <h3 className="font-bold text-gray-900 text-lg mb-2">Vault is empty</h3>
            <p className="text-sm text-gray-500 mb-5">
              Connect a store via OAuth to see its token appear here.
            </p>
            <Link
              href="/connect"
              className="inline-flex items-center gap-2 bg-pin-red text-white px-5 py-2.5 rounded-full font-bold text-sm hover:bg-red-700 transition-colors"
            >
              <Plug className="w-4 h-4" />
              Connect accounts
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {session.amazon && (
              <TokenCard provider="amazon" account={session.amazon} />
            )}
            {session.walmart && (
              <TokenCard provider="walmart" account={session.walmart} />
            )}
          </div>
        )}

        <div className="mt-8 flex justify-center">
          <Link href="/feed" className="text-sm text-pin-red font-semibold hover:underline">
            Go to My Pins →
          </Link>
        </div>
      </main>
    </div>
  );
}
