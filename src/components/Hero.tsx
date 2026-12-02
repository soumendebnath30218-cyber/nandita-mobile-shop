import { motion } from 'framer-motion';
import {
  ArrowRight,
  MessageCircle,
  Star,
  ShieldCheck,
  PhoneCall,
  Award,
  MapPin,
} from 'lucide-react';
import { shopConfig, getWhatsAppUrl } from '../config/shopConfig';

export default function Hero() {
  return (
    <section className="relative pt-24 sm:pt-32 pb-16 sm:pb-24 overflow-hidden bg-gradient-to-b from-[#eef6ff] via-[#f8fbff] to-white">
      {/* Bright luminous sky-blue glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[980px] h-[520px] rounded-full bg-gradient-to-b from-[#60a5fa]/20 via-[#bae6fd]/20 to-transparent blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#0071e3]/20 shadow-xs text-xs font-semibold text-[#0071e3] mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {shopConfig.heroBadge}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-[#0f172a] leading-[1.09]"
            >
              {shopConfig.heroTitleStart}{' '}
              <span className="bg-gradient-to-r from-[#0071e3] to-[#0284c7] bg-clip-text text-transparent">
                {shopConfig.heroTitleHighlight}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-5 text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              {shopConfig.heroSubtitle}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5"
            >
              <a
                href="#catalog"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#0071e3] hover:bg-[#0062cc] text-white text-sm font-semibold shadow-[0_8px_24px_rgba(0,113,227,0.3)] transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Explore Smartphones
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={getWhatsAppUrl(
                  `Hello ${shopConfig.shopName}! I'm visiting your website and want to check today's best phone offers.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-[#f0fdf4] text-[#0f172a] border border-emerald-500/30 text-sm font-semibold shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                Ask Price on WhatsApp
              </a>
            </motion.div>

            {/* Quick Trust & Call Line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs text-[#475569]"
            >
              <a
                href={`tel:${shopConfig.phoneDisplay.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 hover:text-[#0071e3] transition-colors font-semibold text-[#0f172a]"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#0071e3]" />
                {shopConfig.phoneDisplay}
              </a>
              <span className="text-slate-300">|</span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                100% GST Invoice & Brand Warranty
              </span>
            </motion.div>
          </div>

          {/* Right Branded Store Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden bg-white p-3 shadow-[0_24px_60px_rgba(15,23,42,0.08)] border border-[#0071e3]/10">
              {/* Top Storefront Branding Strip */}
              <div className="flex items-center justify-between px-3 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-[#eff6ff] text-[#0071e3] text-[11px] font-bold">
                    {shopConfig.shopName}
                  </span>
                  <span className="text-[11px] text-[#64748b] font-medium hidden sm:inline">
                    {shopConfig.legalName}
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  Open 10 AM – 10 PM
                </span>
              </div>

              <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-[#f8fafc]">
                <img
                  src={shopConfig.heroImage}
                  alt={`${shopConfig.shopName} Showroom`}
                  className="w-full h-full object-cover"
                />
                {/* Bright glass footer bar over image */}
                <div className="absolute bottom-3 left-3 right-3 bg-white/92 backdrop-blur-md rounded-2xl px-4 py-3 flex items-center justify-between gap-3 shadow-sm border border-white">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-xl bg-[#eff6ff] text-[#0071e3] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-bold text-xs sm:text-sm text-[#0f172a] truncate">
                        {shopConfig.shopName}
                      </p>
                      <p className="text-[11px] text-[#64748b] truncate">
                        {shopConfig.shortLocation}
                      </p>
                    </div>
                  </div>
                  <a
                    href="#location"
                    className="shrink-0 px-3.5 py-1.5 rounded-full bg-[#0071e3] hover:bg-[#0062cc] text-white text-xs font-semibold transition-colors"
                  >
                    Visit Store
                  </a>
                </div>
              </div>
            </div>

            {/* Floating Legacy & Rating Pill */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex items-center gap-3 absolute -bottom-5 -left-4 bg-white px-4 py-3 rounded-2xl shadow-[0_14px_34px_rgba(0,113,227,0.12)] border border-[#0071e3]/15"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500">
                <Star className="w-5 h-5 fill-amber-400" />
              </div>
              <div>
                <p className="font-display font-bold text-sm text-[#0f172a]">
                  {shopConfig.rating} ★ Rated Store
                </p>
                <p className="text-[11px] text-[#64748b]">
                  Trusted in Nabadwip Since {shopConfig.establishedYear}
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Authorized Brands Trust Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 bg-white rounded-2xl p-4 sm:p-5 border border-[#0071e3]/10 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0071e3] shrink-0">
            <Award className="w-4 h-4" />
            Available Top Brands
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {shopConfig.authorizedBrands.map((brand) => (
              <span
                key={brand}
                className="px-3.5 py-1.5 rounded-full bg-[#f8fafc] border border-slate-200/80 text-xs font-bold text-[#334155]"
              >
                {brand}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {shopConfig.stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl p-5 border border-slate-200/70 shadow-xs text-center hover:border-[#0071e3]/30 transition-colors"
            >
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#0071e3]">
                {stat.value}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#475569] font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
