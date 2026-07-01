import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import { landingPins } from '@/lib/products';
import { getSession } from '@/lib/session';
import Navbar from '@/components/Navbar';

export default async function LandingPage() {
  const session = await getSession();
  const connectedCount = [session.amazon, session.walmart].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-white">
      <Navbar connectedCount={connectedCount} />

      {/* Hero */}
      <section className="relative max-w-7xl mx-auto px-4 pt-16 pb-12 text-center">
        <div className="inline-flex items-center gap-2 bg-pin-light text-pin-dark text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          Connect Amazon & Walmart · Save products as pins
        </div>

        <h1 className="text-5xl sm:text-6xl font-black text-gray-900 leading-tight mb-5">
          Your shopping boards,<br />
          <span className="text-pin-red">beautifully organised</span>
        </h1>

        <p className="text-xl text-gray-500 max-w-xl mx-auto mb-8">
          Connect your Amazon and Walmart accounts via OAuth. Browse products, save the ones
          you love, and build visual boards — all in one place.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/connect"
            className="flex items-center gap-2 bg-pin-red text-white px-7 py-3.5 rounded-full font-bold text-base hover:bg-red-700 transition-colors shadow-lg shadow-red-200"
          >
            Connect your accounts
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/feed"
            className="flex items-center gap-2 bg-pin-light text-gray-700 px-7 py-3.5 rounded-full font-bold text-base hover:bg-gray-200 transition-colors"
          >
            Browse pins
          </Link>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          {[
            { icon: ShieldCheck, label: 'Tokens encrypted in vault' },
            { icon: Zap, label: 'OAuth 2.0 · Amazon LWA' },
            { icon: Sparkles, label: 'Pinterest-style masonry boards' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-1.5 text-xs text-gray-500 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
              <Icon className="w-3.5 h-3.5" />
              {label}
            </div>
          ))}
        </div>
      </section>

      {/* Masonry preview grid */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="masonry">
          {landingPins.map((product) => (
            <div key={product.id} className="break-inside-avoid mb-4 rounded-2xl overflow-hidden group relative cursor-pointer">
              <div className="relative w-full" style={{ height: product.height }}>
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className={`absolute top-2 left-2 text-white text-xs font-bold px-2 py-0.5 rounded-full ${product.source === 'amazon' ? 'bg-[#FF9900]' : 'bg-[#0071DC]'}`}>
                  {product.source === 'amazon' ? 'Amazon' : 'Walmart'}
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <p className="text-white text-sm font-semibold line-clamp-2">{product.title}</p>
                  <p className="text-white/80 text-sm font-bold">{product.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA overlay */}
        <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm mb-4">
            Connect your accounts to see personalised products and start pinning
          </p>
          <Link
            href="/connect"
            className="inline-flex items-center gap-2 bg-pin-red text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-red-700 transition-colors"
          >
            Get started · it&apos;s free
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
