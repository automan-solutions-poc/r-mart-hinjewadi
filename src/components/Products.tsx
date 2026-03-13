/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CATEGORIES, PRODUCTS } from '../constants';

export const Products = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <section id="products" className="section-padding">
      <div className="text-center mb-16">
        <h2 className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-4">Our Inventory</h2>
        <h3 className="text-4xl font-bold mb-6">Explore Our <span className="text-primary">Featured Products</span></h3>
        
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                activeCategory === cat 
                ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-2 md:grid-cols-4 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <motion.div
              layout
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="product-card group"
            >
              <div className="relative aspect-square overflow-hidden rounded-t-2xl">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-[10px] font-bold text-primary uppercase tracking-wider">
                  {product.category}
                </div>
              </div>
              <div className="p-4">
                <h4 className="font-bold text-slate-800 mb-1 group-hover:text-primary transition-colors">{product.name}</h4>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs font-bold text-slate-400">In Stock</span>
                  <button className="p-2 bg-primary-light text-primary rounded-lg hover:bg-primary hover:text-white transition-colors">
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <div className="mt-16 text-center">
        <p className="text-slate-500 mb-6">And many more household essentials available in-store!</p>
        <a href="#contact" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all">
          Inquire about specific items <ArrowRight className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
};
