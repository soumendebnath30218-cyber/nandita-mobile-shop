import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MessageCircle, Eye, Sparkles } from 'lucide-react';
import { products } from '../data/products';
import type { Product, ProductCategory, BrandName } from '../data/products';
import { shopConfig, getWhatsAppUrl } from '../config/shopConfig';
import DeviceVisual from './DeviceVisual';

interface ProductCatalogProps {
  onSelectProduct: (product: Product) => void;
}

const categoryTabs: { id: 'all' | ProductCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'new', label: 'New Phones' },
  { id: 'used', label: 'Pre-Owned' },
  { id: 'accessories', label: 'Accessories' },
];

const brandFilters: ('All' | BrandName)[] = [
  'All',
  'Apple',
  'Samsung',
  'OnePlus',
  'Vivo',
  'Xiaomi',
  'Accessories',
];

export default function ProductCatalog({ onSelectProduct }: ProductCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | ProductCategory>('all');
  const [activeBrand, setActiveBrand] = useState<'All' | BrandName>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCategory = activeCategory === 'all' || p.category === activeCategory;
      const matchBrand = activeBrand === 'All' || p.brand === activeBrand;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.specs.processor.toLowerCase().includes(q) ||
        p.specs.camera.toLowerCase().includes(q);
      return matchCategory && matchBrand && matchSearch;
    });
  }, [activeCategory, activeBrand, searchQuery]);

  return (
    <section id="catalog" className="py-12 sm:py-24 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-10"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0071e3]">
              <Sparkles className="w-3.5 h-3.5" />
              {shopConfig.shortName} Live Catalog
            </span>
            <h2 className="mt-1.5 font-display text-2xl sm:text-4xl font-extrabold text-[#0f172a]">
              Find Your Next Smartphone.
            </h2>
            <p className="mt-1.5 text-xs sm:text-base text-[#64748b] max-w-xl">
              Tap any phone to view full specs or inquire directly on WhatsApp for today&apos;s best store price.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#94a3b8] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search iPhone, Samsung, 5G..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#f8fafc] border border-slate-200 focus:border-[#0071e3] focus:bg-white text-xs sm:text-sm text-[#0f172a] placeholder:text-[#94a3b8] outline-none transition-all"
            />
          </div>
        </motion.div>

        {/* Category Tabs (Single-row horizontal scroll on mobile) */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-3 sm:mb-5">
          {categoryTabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`relative shrink-0 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  isActive ? 'text-white' : 'text-[#475569] hover:text-[#0f172a] bg-[#f1f5f9]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeCategoryPill"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                    className="absolute inset-0 rounded-full bg-[#0071e3] shadow-sm -z-0"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Brand Filter Pills */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-3 mb-6 sm:mb-8 no-scrollbar">
          {brandFilters.map((brand) => (
            <button
              key={brand}
              onClick={() => setActiveBrand(brand)}
              className={`shrink-0 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-semibold border transition-all cursor-pointer ${
                activeBrand === brand
                  ? 'border-[#0071e3] bg-[#eff6ff] text-[#0071e3]'
                  : 'border-slate-200 bg-white text-[#64748b] hover:border-[#0071e3]/40'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>

        {/* 2-Column Mobile App Grid -> 3-Column Desktop Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-14 bg-[#f8fafc] rounded-3xl border border-slate-200/70">
            <p className="font-display text-base sm:text-lg font-semibold text-[#0f172a]">
              No matching devices found
            </p>
            <p className="text-xs sm:text-sm text-[#64748b] mt-1">
              Try clearing your search or ask {shopConfig.shopName} directly on WhatsApp!
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setActiveBrand('All');
                setSearchQuery('');
              }}
              className="mt-4 px-5 py-2 rounded-full bg-[#0071e3] text-white text-xs font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => {
                const whatsappMsg = `Hello ${shopConfig.shopName}! I'd like to know today's best price and availability for *${product.name}* (₹${product.price.toLocaleString('en-IN')}).`;

                return (
                  <motion.div
                    layout
                    key={product.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                    className="group bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 overflow-hidden shadow-[0_4px_16px_rgba(15,23,42,0.04)] hover:shadow-[0_20px_44px_rgba(0,113,227,0.1)] hover:border-[#0071e3]/25 transition-all duration-300 flex flex-col"
                  >
                    {/* Compact Mobile Visual Stage */}
                    <div
                      onClick={() => onSelectProduct(product)}
                      className="relative h-36 sm:h-60 bg-[#f8fafc] p-2 sm:p-3 cursor-pointer overflow-hidden border-b border-slate-100"
                    >
                      {product.badge && (
                        <span className="absolute top-2 left-2 sm:top-4 sm:left-4 z-30 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-white/95 backdrop-blur-md text-[9px] sm:text-[11px] font-bold text-[#0f172a] shadow-xs border border-slate-200/70">
                          {product.badge}
                        </span>
                      )}
                      {product.category === 'used' && (
                        <span className="hidden sm:inline-block absolute top-4 right-4 z-30 px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-bold shadow-xs">
                          Certified
                        </span>
                      )}

                      <DeviceVisual product={product} size="sm" />
                    </div>

                    {/* Details */}
                    <div className="p-3 sm:p-6 flex-1 flex flex-col justify-between bg-white">
                      <div>
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#0071e3]">
                            {product.brand}
                          </span>
                          <span className="text-[9px] sm:text-[11px] text-emerald-600 font-semibold">
                            {product.inStock ? '• In Stock' : 'On Order'}
                          </span>
                        </div>

                        <h3
                          onClick={() => onSelectProduct(product)}
                          className="mt-0.5 sm:mt-1 font-display text-xs sm:text-lg font-bold text-[#0f172a] group-hover:text-[#0071e3] transition-colors cursor-pointer line-clamp-2 leading-snug"
                        >
                          {product.name}
                        </h3>

                        <p className="hidden sm:block mt-1 text-xs text-[#64748b]">
                          {product.specs.display} • {product.specs.processor}
                        </p>

                        <div className="mt-2 sm:mt-4 flex flex-wrap items-baseline gap-1.5 sm:gap-2.5">
                          <span className="font-display text-base sm:text-2xl font-extrabold text-[#0f172a]">
                            ₹{product.price.toLocaleString('en-IN')}
                          </span>
                          {product.originalPrice && (
                            <span className="text-[10px] sm:text-xs text-[#94a3b8] line-through">
                              ₹{product.originalPrice.toLocaleString('en-IN')}
                            </span>
                          )}
                        </div>

                        {product.emiPerMonth ? (
                          <p className="text-[10px] sm:text-[11px] text-[#0071e3] font-semibold mt-0.5">
                            EMI ₹{product.emiPerMonth.toLocaleString('en-IN')}/mo
                          </p>
                        ) : (
                          <p className="text-[10px] sm:text-[11px] text-[#64748b] mt-0.5 truncate">
                            {product.condition}
                          </p>
                        )}
                      </div>

                      {/* Responsive Actions */}
                      <div className="mt-3 sm:mt-5 pt-2.5 sm:pt-4 border-t border-slate-100 flex items-center gap-1.5 sm:gap-2">
                        <button
                          onClick={() => onSelectProduct(product)}
                          aria-label={`View specs for ${product.name}`}
                          className="inline-flex items-center justify-center gap-1 px-2.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#0f172a] text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer shrink-0"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#0071e3]" />
                          <span className="hidden sm:inline">Specs</span>
                        </button>
                        <a
                          href={getWhatsAppUrl(whatsappMsg)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-[#0071e3] hover:bg-[#0062cc] text-white text-[11px] sm:text-xs font-semibold shadow-xs transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                          <span className="sm:hidden">WhatsApp</span>
                          <span className="hidden sm:inline">Ask on WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
