import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Wrench,
  RefreshCw,
  CreditCard,
  CheckCircle2,
  MessageCircle,
  Calculator,
  Headphones,
  ShieldCheck,
  BadgePercent,
  Smartphone,
} from 'lucide-react';
import { shopConfig, getWhatsAppUrl } from '../config/shopConfig';

const serviceIcons: Record<string, typeof Wrench> = {
  repair: Wrench,
  exchange: RefreshCw,
  emi: CreditCard,
};

const whyIcons = [ShieldCheck, BadgePercent, Smartphone];

export default function ServicesSection() {
  const [phonePrice, setPhonePrice] = useState(50000);
  const [downPayment, setDownPayment] = useState(5000);
  const [months, setMonths] = useState(9);

  const loanAmount = Math.max(0, phonePrice - downPayment);
  const monthlyEmi = Math.round(loanAmount / months);

  return (
    <>
      {/* Why Nabadwip Chooses Nandita Mobile Shop */}
      <section id="why-us" className="py-10 sm:py-16 bg-gradient-to-b from-[#f0f7ff] to-[#f8fbff]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-10">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0071e3]">
              The {shopConfig.shortName} Promise
            </span>
            <h2 className="mt-1.5 font-display text-2xl sm:text-4xl font-extrabold text-[#0f172a]">
              Why Nabadwip Trusts {shopConfig.shopName}.
            </h2>
          </div>

          <div className="flex md:grid md:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-2">
            {shopConfig.whyChooseUs.map((item, idx) => {
              const Icon = whyIcons[idx] ?? ShieldCheck;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="w-[82vw] sm:w-auto shrink-0 snap-center bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-[#0071e3]/10 shadow-xs"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#eff6ff] text-[#0071e3] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0f172a]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#64748b] leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services + EMI + Accessories */}
      <section id="services" className="py-12 sm:py-24 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-8 sm:mb-14"
          >
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0071e3]">
              Complete Mobile Care
            </span>
            <h2 className="mt-1.5 font-display text-2xl sm:text-4xl font-extrabold text-[#0f172a]">
              Sales, Exchange, EMI & Express Repair.
            </h2>
            <p className="mt-2 sm:mt-3 text-xs sm:text-base text-[#64748b]">
              Everything you need for your smartphone—handled personally by our experienced team at {shopConfig.shortLocation}.
            </p>
          </motion.div>

          {/* 3 Service Cards (Swipeable on mobile) */}
          <div className="flex md:grid md:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-2">
            {shopConfig.services.map((service, idx) => {
              const Icon = serviceIcons[service.id] ?? Wrench;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="w-[84vw] sm:w-auto shrink-0 snap-center bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-xs flex flex-col justify-between hover:border-[#0071e3]/30 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-[#eff6ff] text-[#0071e3] flex items-center justify-center">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[#eff6ff] text-[#0071e3] text-[11px] font-bold">
                        {service.badge}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#0f172a]">
                      {service.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#0071e3] mt-0.5">
                      {service.subtitle}
                    </p>
                    <p className="mt-3 text-sm text-[#64748b] leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {service.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-xs text-[#334155]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={getWhatsAppUrl(service.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-[#eff6ff] hover:bg-[#0071e3] text-[#0071e3] hover:text-white text-xs font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Inquire via WhatsApp
                  </a>
                </motion.div>
              );
            })}
          </div>

          {/* Interactive EMI Calculator + Accessories Showcase */}
          <div id="emi" className="mt-12 grid lg:grid-cols-12 gap-6">
            {/* Interactive EMI Estimator */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-6 bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/80 shadow-xs"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-9 h-9 rounded-xl bg-[#eff6ff] text-[#0071e3] flex items-center justify-center">
                  <Calculator className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#0f172a]">
                    Instant EMI Estimator
                  </h3>
                  <p className="text-xs text-[#64748b]">
                    Plan your monthly budget before visiting {shopConfig.shortName}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span className="text-[#64748b]">Smartphone Price</span>
                    <span className="text-[#0f172a]">₹{phonePrice.toLocaleString('en-IN')}</span>
                  </div>
                  <input
                    type="range"
                    min={10000}
                    max={150000}
                    step={2000}
                    value={phonePrice}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setPhonePrice(val);
                      if (downPayment > val * 0.5) setDownPayment(Math.round(val * 0.2));
                    }}
                    className="w-full accent-[#0071e3] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span className="text-[#64748b]">Down Payment</span>
                    <span className="text-[#0f172a]">₹{downPayment.toLocaleString('en-IN')}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={Math.round(phonePrice * 0.5)}
                    step={1000}
                    value={downPayment}
                    onChange={(e) => setDownPayment(Number(e.target.value))}
                    className="w-full accent-[#0071e3] cursor-pointer"
                  />
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#64748b] mb-2">
                    Tenure (Months)
                  </p>
                  <div className="grid grid-cols-4 gap-2">
                    {[3, 6, 9, 12].map((m) => (
                      <button
                        key={m}
                        onClick={() => setMonths(m)}
                        className={`py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          months === m
                            ? 'bg-[#0071e3] text-white border-[#0071e3]'
                            : 'bg-[#f8fafc] text-[#0f172a] border-slate-200 hover:border-[#0071e3]/40'
                        }`}
                      >
                        {m} Mo
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Result */}
              <div className="mt-6 p-5 rounded-2xl bg-[#eff6ff] border border-[#0071e3]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#0071e3] font-semibold">
                    Estimated No-Cost EMI
                  </p>
                  <p className="font-display text-3xl font-extrabold text-[#0f172a]">
                    ₹{monthlyEmi.toLocaleString('en-IN')}
                    <span className="text-sm font-medium text-[#64748b]">/month</span>
                  </p>
                </div>
                <a
                  href={getWhatsAppUrl(
                    `Hello ${shopConfig.shopName}! I checked an EMI plan for a ₹${phonePrice.toLocaleString('en-IN')} phone with ₹${downPayment.toLocaleString('en-IN')} down payment for ${months} months (~₹${monthlyEmi.toLocaleString('en-IN')}/mo). Please share required documents.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#0071e3] hover:bg-[#0062cc] text-white text-xs font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Check Eligibility
                </a>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {shopConfig.emiPartners.map((partner) => (
                  <span
                    key={partner}
                    className="px-2.5 py-1 rounded-md bg-[#f8fafc] border border-slate-200/70 text-[11px] font-medium text-[#475569]"
                  >
                    {partner}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Genuine Accessories Banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-6 bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-xs flex flex-col"
            >
              <div className="relative h-60 sm:h-64 bg-[#f8fafc] overflow-hidden">
                <img
                  src="/images/accessories-flatlay.jpg"
                  alt="Original Smartphone Accessories"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-xs font-bold text-[#0071e3] shadow-xs">
                  100% Genuine Accessories
                </span>
              </div>
              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0071e3]">
                    <Headphones className="w-4 h-4" />
                    Cases, Audio, Chargers & Smartwatches
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#0f172a]">
                    Gear Built to Protect & Power.
                  </h3>
                  <p className="mt-2 text-sm text-[#64748b] leading-relaxed">
                    Original Apple & Samsung adapters, MagSafe cases, TWS earbuds, smartwatches, and edge-to-edge UV tempered glass installed cleanly at {shopConfig.shopName}.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="#catalog"
                    className="px-5 py-2.5 rounded-full bg-[#0071e3] text-white text-xs font-semibold hover:bg-[#0062cc] transition-colors"
                  >
                    Browse Accessories
                  </a>
                  <a
                    href={getWhatsAppUrl(
                      `Hello ${shopConfig.shopName}! Do you have original chargers/covers/earbuds in stock?`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-full bg-[#eff6ff] text-[#0071e3] text-xs font-semibold hover:bg-[#dbeafe] transition-colors"
                  >
                    Ask Price on WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
