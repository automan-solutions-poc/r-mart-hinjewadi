/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Star, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { REVIEWS } from '../constants';

export const Reviews = () => {
  return (
    <section id="reviews" className="section-padding bg-slate-50">
      <div className="text-center mb-16">
        <h2 className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-4">Testimonials</h2>
        <h3 className="text-4xl font-bold mb-4">What Our <span className="text-primary">Customers Say</span></h3>
        <div className="flex items-center justify-center gap-2 text-accent">
          <Star className="fill-current w-5 h-5" />
          <span className="font-bold text-slate-800">4.2 / 5.0</span>
          <span className="text-slate-400 font-medium">(92 Google Reviews)</span>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {REVIEWS.map((review, i) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative"
          >
            <div className="flex gap-1 text-accent mb-4">
              {[...Array(review.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-slate-600 italic mb-6 leading-relaxed">"{review.text}"</p>
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800">{review.name}</span>
              <span className="text-xs text-slate-400 font-medium">{review.date}</span>
            </div>
            <div className="absolute -top-4 -left-4 bg-primary text-white p-3 rounded-2xl shadow-lg">
              <MessageCircle className="w-5 h-5" />
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-12 text-center">
        <a 
          href="https://www.google.com/maps/place/R+Mart+Stores/@18.5912,73.7389,17z/data=!4m8!3m7!1s0x3bc2bb978d655555:0x9f9f9f9f9f9f9f9f!8m2!3d18.5912!4d73.7389!9m1!1b1!16s%2Fg%2F11f_6_6_6_6" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-slate-500 hover:text-primary font-medium transition-colors"
        >
          View all reviews on Google Maps
        </a>
      </div>
    </section>
  );
};
