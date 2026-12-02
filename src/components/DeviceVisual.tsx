import { Sparkles } from 'lucide-react';
import type { Product } from '../data/products';

interface DeviceVisualProps {
  product: Product;
  size?: 'sm' | 'lg';
}

export default function DeviceVisual({ product, size = 'sm' }: DeviceVisualProps) {
  const imageSrc = product.isAccessory
    ? '/images/accessories-flatlay.jpg'
    : product.brand === 'Apple'
      ? '/images/iphone-studio.jpg'
      : '/images/android-studio.jpg';

  const isLarge = size === 'lg';

  return (
    <div className="relative flex items-center justify-center w-full h-full select-none overflow-hidden rounded-2xl bg-white">
      {/* Subtle luminous radial highlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#f0f7ff]/60 via-white/30 to-white"
      />

      <img
        src={imageSrc}
        alt={product.name}
        className={`relative z-10 w-full h-full object-cover transition-transform duration-500 ${
          isLarge ? 'scale-105' : 'group-hover:scale-105'
        }`}
      />

      {/* Finish & Brand Pill at Bottom */}
      <div className="absolute bottom-2.5 left-2.5 right-2.5 z-20 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-md text-[10px] font-semibold text-[#0f172a] shadow-xs border border-slate-200/70">
          <span
            className="w-2.5 h-2.5 rounded-full border border-black/15"
            style={{ backgroundColor: product.colorHex }}
          />
          {product.colorName}
        </span>

        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#eff6ff]/95 backdrop-blur-md text-[10px] font-bold text-[#0071e3] border border-[#0071e3]/15">
          <Sparkles className="w-2.5 h-2.5" />
          {product.brand}
        </span>
      </div>
    </div>
  );
}
