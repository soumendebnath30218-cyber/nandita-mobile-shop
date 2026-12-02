import { useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCatalog from './components/ProductCatalog';
import ServicesSection from './components/ServicesSection';
import StoreLocationFooter from './components/StoreLocationFooter';
import ProductModal from './components/ProductModal';
import type { Product } from './data/products';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const { scrollYProgress } = useScroll();

  return (
    <div className="min-h-screen bg-white text-[#0f172a]">
      {/* Subtle Apple-Blue Scroll Progress Bar */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0071e3] to-[#38bdf8] origin-left z-[60]"
      />
      <Navbar />
      <main>
        <Hero />
        <ProductCatalog onSelectProduct={setSelectedProduct} />
        <ServicesSection />
      </main>
      <StoreLocationFooter />
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
