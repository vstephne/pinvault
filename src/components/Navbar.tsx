'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Plus, Vault } from 'lucide-react';

interface NavbarProps {
  connectedCount?: number;
}

export default function Navbar({ connectedCount = 0 }: NavbarProps) {
  const path = usePathname();

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          <div className="w-9 h-9 bg-pin-red rounded-full flex items-center justify-center">
            <span className="text-white font-black text-lg leading-none">P</span>
          </div>
          <span className="font-black text-pin-dark text-xl hidden sm:block">PinVault</span>
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-1 mx-2">
          <Link
            href="/"
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
              path === '/' ? 'bg-pin-dark text-white' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Home
          </Link>
          <Link
            href="/feed"
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
              path === '/feed' ? 'bg-pin-dark text-white' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            My Pins
          </Link>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-lg">
          <div className="flex items-center bg-pin-light rounded-full px-4 py-2.5 gap-2">
            <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search products to pin…"
              className="bg-transparent text-sm flex-1 outline-none text-gray-700 placeholder-gray-400"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Link
            href="/connect"
            className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-pin-light text-sm font-semibold text-gray-700 hover:bg-gray-200 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:block">Connect</span>
          </Link>

          <Link
            href="/vault"
            className="relative flex items-center gap-1.5 px-3 py-2 rounded-full bg-pin-light text-sm font-semibold text-gray-700 hover:bg-gray-200 transition-colors"
          >
            <Vault className="w-4 h-4" />
            <span className="hidden sm:block">Vault</span>
            {connectedCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                {connectedCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
