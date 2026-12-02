import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Menu, X, MapPin, PhoneCall } from 'lucide-react';
import { shopConfig, getWhatsAppUrl } from '../config/shopConfig';

const navLinks = [
  { label: 'Smartphones', href: '#catalog' },
  { label: 'Why Nandita', href: '#why-us' },
  { label: 'Services & Repair', href: '#services' },
  { label: 'EMI Calculator', href: '#emi' },
  { label: 'Visit Store', href: '#location' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl border-b border-[#0071e3]/10 shadow-[0_4px_24px_rgba(0,113,227,0.06)]'
          : 'bg-white/65 backdrop-blur-md border-b border-black/[0.04]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Custom Nandita Mobile Shop Brand Mark */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-2xl bg-gradient-to-br from-[#0071e3] to-[#2563eb] text-white flex items-center justify-center shadow-[0_6px_16px_rgba(0,113,227,0.28)] group-hover:scale-105 transition-transform">
              <span className="font-display font-extrabold text-sm tracking-tight">
                {shopConfig.monogram}
              </span>
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-white" />
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-2">
                <span className="font-display font-extrabold text-base sm:text-lg text-[#0f172a]">
                  {shopConfig.shopName}
                </span>
                <span className="hidden lg:inline-flex px-2 py-0.5 rounded-full bg-[#eff6ff] text-[#0071e3] text-[10px] font-bold border border-[#0071e3]/15">
                  Est. {shopConfig.establishedYear}
                </span>
              </div>
              <span className="text-[11px] text-[#64748b] flex items-center gap-1 font-medium">
                <MapPin className="w-3 h-3 text-[#0071e3]" />
                {shopConfig.shortLocation}
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#334155] hover:text-[#0071e3] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <a
              href={`tel:${shopConfig.phoneDisplay.replace(/\s+/g, '')}`}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#0f172a] text-xs font-semibold transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#0071e3]" />
              Call
            </a>

            <a
              href={getWhatsAppUrl(
                `Hello ${shopConfig.shopName}! I would like to inquire about a smartphone.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0071e3] hover:bg-[#0062cc] text-white text-xs sm:text-sm font-semibold shadow-[0_4px_14px_rgba(0,113,227,0.3)] transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">WhatsApp Store</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-full hover:bg-[#f1f5f9] text-[#0f172a] transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-b border-black/[0.06] overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1.5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#0f172a] hover:bg-[#eff6ff] hover:text-[#0071e3]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
