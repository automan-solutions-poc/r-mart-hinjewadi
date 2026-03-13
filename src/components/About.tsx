/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export const About = () => {
  return (
    <section id="about" className="bg-primary-light/30">
      <div className="section-padding grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-2 md:order-1"
        >
          <h2 className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-4">Our Story</h2>
          <h3 className="text-4xl font-bold mb-6 leading-tight">Serving Hinjawadi with <span className="text-primary">Love & Quality</span></h3>
          <p className="text-slate-600 mb-6 leading-relaxed">
            R Mart Stores started with a simple vision: to provide the Hinjawadi community with a reliable place for all their daily essentials. Located in the heart of Phase 1, we've become a trusted name for families and professionals alike.
          </p>
          <p className="text-slate-600 mb-8 leading-relaxed">
            We specialize in sourcing high-quality dry fruits, authentic spice packs, and a vast range of snacks and beverages. Our commitment to affordable pricing and friendly service is what sets us apart.
          </p>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <div className="bg-white p-2 rounded-lg shadow-sm">
                <CheckCircle2 className="text-primary w-5 h-5" />
              </div>
              <div>
                <p className="font-bold">Friendly Owners</p>
                <p className="text-sm text-slate-500">Personalized service</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-white p-2 rounded-lg shadow-sm">
                <CheckCircle2 className="text-primary w-5 h-5" />
              </div>
              <div>
                <p className="font-bold">Best Prices</p>
                <p className="text-sm text-slate-500">Daily discounts</p>
              </div>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-1 md:order-2 grid grid-cols-2 gap-4"
        >
          <div className="space-y-4">
            <img src="https://picsum.photos/seed/store1/400/500" alt="Store Interior" className="rounded-3xl shadow-lg w-full" referrerPolicy="no-referrer" />
            <div className="bg-accent p-6 rounded-3xl text-white">
              <p className="text-4xl font-bold mb-1">4.2</p>
              <p className="text-sm font-medium opacity-90">Average Customer Rating</p>
            </div>
          </div>
          <div className="space-y-4 pt-8">
            <div className="bg-primary p-6 rounded-3xl text-white">
              <p className="text-4xl font-bold mb-1">92+</p>
              <p className="text-sm font-medium opacity-90">Happy Reviews</p>
            </div>
            <img src="https://picsum.photos/seed/store2/400/500" alt="Products" className="rounded-3xl shadow-lg w-full" referrerPolicy="no-referrer" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
