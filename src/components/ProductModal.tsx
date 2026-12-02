import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  MessageCircle,
  PhoneCall,
  Cpu,
  Camera,
  BatteryCharging,
  Monitor,
  CheckCircle2,
} from 'lucide-react';
import type { Product } from '../data/products';
import { shopConfig, getWhatsAppUrl } from '../config/shopConfig';
import DeviceVisual from './DeviceVisual';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const [selectedStorage, setSelectedStorage] = useState<string>('');

  if (!product) return null;

  const activeStorage =
    selectedStorage && product.storageOptions?.includes(selectedStorage)
      ? selectedStorage
      : product.storageOptions?.[0] ?? '';

  const whatsappMessage = `Hello ${shopConfig.shopName}! I'm interested in *${product.name}*${
    activeStorage ? ` (${activeStorage})` : ''
  } listed at ₹${product.price.toLocaleString('en-IN')}. Is it available today?`;

  return (
    <AnimatePresence>
      <motion.div
        key="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-slate-900/35 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      >
        <motion.div
          key="modal-card"
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden my-auto"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-[#f1f5f9] hover:bg-[#e2e8f0] flex items-center justify-center text-[#0f172a] transition-colors cursor-pointer"
            aria-label="Close details"
          >
            <X className="w-4.5 h-4.5" />
          </button>

          <div className="grid md:grid-cols-12">
            {/* Left Bright Visual */}
            <div className="md:col-span-5 bg-[#f8fafc] p-5 flex flex-col items-center justify-center min-h-[280px] border-b md:border-b-0 md:border-r border-slate-100">
              <div className="w-full h-64">
                <DeviceVisual product={product} size="lg" />
              </div>
              <p className="mt-3 text-[11px] font-semibold text-[#64748b]">
                Available at {shopConfig.shopName}
              </p>
            </div>

            {/* Right Info */}
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#eff6ff] text-[#0071e3] text-[11px] font-bold">
                    {product.brand}
                  </span>
                  {product.condition && (
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                      {product.condition}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-2xl font-bold text-[#0f172a]">
                  {product.name}
                </h3>

                <div className="mt-3 flex items-baseline gap-3">
                  <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#0f172a]">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-[#94a3b8] line-through">
                      ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>
                {product.emiPerMonth && (
                  <p className="text-xs text-[#0071e3] font-semibold mt-1">
                    EMI starts at ₹{product.emiPerMonth.toLocaleString('en-IN')}/mo • Zero Down Payment*
                  </p>
                )}

                {/* Storage Selector */}
                {product.storageOptions && product.storageOptions.length > 0 && (
                  <div className="mt-5">
                    <p className="text-xs font-bold text-[#64748b] uppercase tracking-wider mb-2">
                      Select Variant
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.storageOptions.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => setSelectedStorage(opt)}
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                            activeStorage === opt
                              ? 'bg-[#0071e3] text-white border-[#0071e3]'
                              : 'bg-white text-[#0f172a] border-slate-200 hover:border-[#0071e3]/50'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Specs Grid */}
                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  <div className="p-2.5 rounded-xl bg-[#f8fafc] border border-slate-100">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#64748b]">
                      <Monitor className="w-3.5 h-3.5 text-[#0071e3]" /> Display
                    </div>
                    <p className="text-xs font-semibold text-[#0f172a] mt-0.5">
                      {product.specs.display}
                    </p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#f8fafc] border border-slate-100">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#64748b]">
                      <Cpu className="w-3.5 h-3.5 text-[#0071e3]" /> Processor
                    </div>
                    <p className="text-xs font-semibold text-[#0f172a] mt-0.5">
                      {product.specs.processor}
                    </p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#f8fafc] border border-slate-100">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#64748b]">
                      <Camera className="w-3.5 h-3.5 text-[#0071e3]" /> Camera
                    </div>
                    <p className="text-xs font-semibold text-[#0f172a] mt-0.5">
                      {product.specs.camera}
                    </p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#f8fafc] border border-slate-100">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#64748b]">
                      <BatteryCharging className="w-3.5 h-3.5 text-[#0071e3]" /> Battery
                    </div>
                    <p className="text-xs font-semibold text-[#0f172a] mt-0.5">
                      {product.specs.battery}
                    </p>
                  </div>
                </div>

                {/* Highlights */}
                <ul className="mt-4 space-y-1.5">
                  {product.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs text-[#334155]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
                <a
                  href={getWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-semibold shadow-sm transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  Inquire on WhatsApp
                </a>
                <a
                  href={`tel:${shopConfig.phoneDisplay.replace(/\s+/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#eff6ff] hover:bg-[#dbeafe] text-[#0071e3] text-sm font-semibold transition-colors"
                >
                  <PhoneCall className="w-4 h-4" />
                  Call Store
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
