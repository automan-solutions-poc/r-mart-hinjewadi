/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, Package, Utensils, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export const WhyChooseUs = () => {
  const features = [
    { icon: <Sparkles />, title: "Affordable Pricing", desc: "Get the best deals and discounts on all your daily grocery needs." },
    { icon: <Package />, title: "Wide Variety", desc: "From snacks to spice packs, we stock everything your kitchen requires." },
    { icon: <Utensils />, title: "Quality Products", desc: "We handpick our dry fruits and spices to ensure premium quality." },
    { icon: <MapPin />, title: "Convenient Location", desc: "Easily accessible in Hinjawadi Phase 1, right on Maan Road." },
  ];

  return (
    <section className="bg-slate-900 text-white overflow-hidden relative">
      <div className="section-padding grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-sm font-bold text-accent uppercase tracking-[0.2em] mb-4">Why R Mart?</h2>
          <h3 className="text-4xl font-bold mb-8">The Best Shopping Experience <br /><span className="text-accent">In Hinjawadi</span></h3>
          
          <div className="space-y-8">
            {features.map((f, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-6"
              >
                <div className="bg-white/10 p-4 rounded-2xl text-accent h-fit">
                  {React.cloneElement(f.icon as React.ReactElement, { className: "w-6 h-6" })}
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">{f.title}</h4>
                  <p className="text-slate-400 leading-relaxed">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="relative">
          <div className="relative z-10 rounded-[2rem] overflow-hidden border-4 border-white/10">
            <img 
              src="https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&q=80&w=800" 
              alt="Grocery selection" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/20 rounded-full blur-[100px] -z-10" />
        </div>
      </div>
    </section>
  );
};
