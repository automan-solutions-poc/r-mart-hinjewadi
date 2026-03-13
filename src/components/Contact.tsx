/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Instagram, Facebook, MessageCircle, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export const Contact = () => {
  const [formState, setFormState] = useState({ name: '', phone: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formState);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
    setFormState({ name: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className="bg-primary-light/50">
      <div className="section-padding grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-4">Get In Touch</h2>
          <h3 className="text-4xl font-bold mb-6">Have a Question? <br /><span className="text-primary">Send Us a Message</span></h3>
          <p className="text-slate-600 mb-8">
            Want to check the availability of a product or have a bulk order inquiry? Fill out the form and our team will get back to you as soon as possible.
          </p>
          
          <div className="flex gap-4">
            <a href="https://instagram.com" className="p-4 bg-white rounded-2xl shadow-sm text-pink-600 hover:scale-110 transition-transform"><Instagram /></a>
            <a href="https://facebook.com" className="p-4 bg-white rounded-2xl shadow-sm text-blue-600 hover:scale-110 transition-transform"><Facebook /></a>
            <a href="https://wa.me/918850004877" className="p-4 bg-white rounded-2xl shadow-sm text-green-600 hover:scale-110 transition-transform"><MessageCircle /></a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl shadow-primary/5 border border-slate-100"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
              <input 
                type="text" 
                required
                value={formState.name}
                onChange={e => setFormState({...formState, name: e.target.value})}
                placeholder="John Doe" 
                className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
              <input 
                type="tel" 
                required
                value={formState.phone}
                onChange={e => setFormState({...formState, phone: e.target.value})}
                placeholder="+91 98765 43210" 
                className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Your Message</label>
              <textarea 
                rows={4} 
                required
                value={formState.message}
                onChange={e => setFormState({...formState, message: e.target.value})}
                placeholder="How can we help you?" 
                className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all resize-none"
              ></textarea>
            </div>
            <button 
              type="submit"
              className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-lg hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-2"
            >
              {isSubmitted ? 'Message Sent!' : 'Send Message'}
              {!isSubmitted && <ChevronRight className="w-5 h-5" />}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};
