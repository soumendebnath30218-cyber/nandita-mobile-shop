import { motion } from 'framer-motion';
import {
  MapPin,
  Clock,
  PhoneCall,
  MessageCircle,
  Navigation,
  Star,
} from 'lucide-react';
import { shopConfig, getWhatsAppUrl } from '../config/shopConfig';

export default function StoreLocationFooter() {
  return (
    <>
      {/* Testimonials */}
      <section className="py-12 sm:py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-7 sm:mb-12">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0071e3]">
              Local Reputation Since {shopConfig.establishedYear}
            </span>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-[#0f172a]">
              Loved by Nabadwip Buyers.
            </h2>
          </div>

          <div className="flex md:grid md:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-2">
            {shopConfig.testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="w-[82vw] sm:w-auto shrink-0 snap-center p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-[#f8fafc] border border-slate-200/70 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-3">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    &ldquo;{t.comment}&rdquo;
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-200/70">
                  <p className="font-display font-bold text-sm text-[#0f172a]">
                    {t.name}
                  </p>
                  <p className="text-xs text-[#64748b]">
                    {t.area} • {t.device}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Store & Google Map */}
      <section id="location" className="py-12 sm:py-24 bg-[#f0f7ff]/70 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Store Card */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-7 sm:p-9 border border-[#0071e3]/15 shadow-sm flex flex-col justify-between">
              <div>
                <span className="inline-flex px-3 py-1 rounded-full bg-[#eff6ff] text-[#0071e3] text-[11px] font-bold uppercase tracking-wider">
                  Visit Our Showroom
                </span>
                <h2 className="mt-3 font-display text-3xl font-extrabold text-[#0f172a]">
                  {shopConfig.shopName}
                </h2>
                <p className="mt-1 text-xs text-[#64748b] font-semibold">
                  {shopConfig.legalName} • Established {shopConfig.establishedYear}
                </p>

                <div className="mt-7 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#eff6ff] text-[#0071e3] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#64748b] uppercase">
                        Address
                      </p>
                      <p className="text-sm font-medium text-[#0f172a] mt-0.5 leading-relaxed">
                        {shopConfig.fullAddress}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#eff6ff] text-[#0071e3] flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#64748b] uppercase">
                        Opening Hours
                      </p>
                      <p className="text-sm font-medium text-[#0f172a] mt-0.5">
                        {shopConfig.hours}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#eff6ff] text-[#0071e3] flex items-center justify-center shrink-0">
                      <PhoneCall className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#64748b] uppercase">
                        Phone & WhatsApp
                      </p>
                      <a
                        href={`tel:${shopConfig.phoneDisplay.replace(/\s+/g, '')}`}
                        className="text-sm font-bold text-[#0071e3] hover:underline mt-0.5 block"
                      >
                        {shopConfig.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href={shopConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#0071e3] hover:bg-[#0062cc] text-white text-xs font-semibold transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  Google Directions
                </a>
                <a
                  href={getWhatsAppUrl(
                    `Hello ${shopConfig.shopName}! I'm planning to visit your Poramatala Road store today.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Store
                </a>
              </div>
            </div>

            {/* Embedded Map */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-2.5 border border-slate-200/80 shadow-sm min-h-[360px]">
              <iframe
                title={`${shopConfig.shopName} Location Map`}
                src={shopConfig.googleMapsEmbedUrl}
                className="w-full h-full min-h-[340px] rounded-2xl border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bright Branded Footer */}
      <footer className="bg-white border-t border-slate-200/70 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#0071e3] to-[#2563eb] text-white flex items-center justify-center font-display font-extrabold text-xs">
              {shopConfig.monogram}
            </div>
            <div>
              <span className="font-display font-bold text-sm text-[#0f172a] block">
                {shopConfig.shopName}
              </span>
              <span className="text-[11px] text-[#64748b]">
                {shopConfig.shortLocation} • Est. {shopConfig.establishedYear}
              </span>
            </div>
          </div>
          <p className="text-xs text-[#64748b] text-center">
            © {new Date().getFullYear()} {shopConfig.shopName} ({shopConfig.legalName}). All prices & stock subject to in-store confirmation.
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Quick Action */}
      <a
        href={getWhatsAppUrl(
          `Hello ${shopConfig.shopName}! I'd like to inquire about a smartphone.`
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center gap-2 p-3.5 sm:px-4 sm:py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold text-xs sm:text-sm shadow-xl hover:scale-105 active:scale-95 transition-all"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">Chat on WhatsApp</span>
      </a>
    </>
  );
}
