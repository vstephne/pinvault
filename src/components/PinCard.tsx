'use client';
import Image from 'next/image';
import { useState } from 'react';
import { Heart, ExternalLink, Star, ShoppingCart } from 'lucide-react';
import type { Product } from '@/lib/products';

interface PinCardProps {
  product: Product;
  locked?: boolean;
}

export default function PinCard({ product, locked = false }: PinCardProps) {
  const [saved, setSaved] = useState(false);
  const [hovered, setHovered] = useState(false);

  const sourceColor = product.source === 'amazon' ? 'bg-[#FF9900]' : 'bg-[#0071DC]';
  const sourceLabel = product.source === 'amazon' ? 'Amazon' : 'Walmart';

  return (
    <div
      className="relative rounded-2xl overflow-hidden cursor-pointer group break-inside-avoid mb-4 bg-white shadow-sm hover:shadow-lg transition-all duration-300"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative w-full overflow-hidden" style={{ height: product.height }}>
        <Image
          src={product.image}
          alt={product.title}
          fill
          className={`object-cover transition-transform duration-500 ${
            hovered ? 'scale-105' : 'scale-100'
          } ${locked ? 'blur-sm' : ''}`}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />

        {/* Hover overlay */}
        {!locked && hovered && (
          <div className="absolute inset-0 bg-black/20 animate-fade-in" />
        )}

        {/* Lock overlay */}
        {locked && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/30">
            <div className="bg-white/90 rounded-2xl px-4 py-3 text-center">
              <p className="text-xs font-semibold text-gray-700">Connect {sourceLabel}</p>
              <p className="text-xs text-gray-500">to unlock products</p>
            </div>
          </div>
        )}

        {/* Save button */}
        {!locked && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSaved(!saved);
            }}
            className={`absolute top-3 right-3 p-2.5 rounded-full font-bold text-sm transition-all duration-200 shadow-md ${
              saved
                ? 'bg-pin-red text-white scale-110'
                : hovered
                ? 'bg-pin-red text-white opacity-100'
                : 'bg-pin-red text-white opacity-0 group-hover:opacity-100'
            }`}
          >
            <Heart className={`w-4 h-4 ${saved ? 'fill-white' : ''}`} />
          </button>
        )}

        {/* Source badge */}
        <div className={`absolute top-3 left-3 ${sourceColor} text-white text-xs font-bold px-2 py-1 rounded-full`}>
          {sourceLabel}
        </div>
      </div>

      {/* Card info */}
      <div className="p-3">
        <p className="text-sm font-semibold text-gray-900 line-clamp-2 leading-snug mb-1">
          {product.title}
        </p>

        <div className="flex items-center justify-between mt-2">
          <div>
            <span className="text-base font-bold text-gray-900">{product.price}</span>
            <div className="flex items-center gap-1 mt-0.5">
              <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
              <span className="text-xs text-gray-500">
                {product.rating} ({product.reviews.toLocaleString()})
              </span>
            </div>
          </div>

          {!locked && (
            <button className="flex items-center gap-1 text-xs font-semibold text-gray-500 hover:text-gray-800 transition-colors">
              <ShoppingCart className="w-3.5 h-3.5" />
              Buy
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
