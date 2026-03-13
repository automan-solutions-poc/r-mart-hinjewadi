/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin, Clock, Phone } from 'lucide-react';
import { motion } from 'motion/react';

export const StoreInfo = () => {
  return (
    <section className="section-padding">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-4">Visit Us</h2>
          <h3 className="text-4xl font-bold mb-8">Store <span className="text-primary">Information</span></h3>
          
          <div className="space-y-6">
            <div className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="bg-primary/10 p-3 rounded-xl h-fit">
                <MapPin className="text-primary w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Our Location</h4>
                <p className="text-slate-600">Shop no 7 8 9 Sai Krishna Complex, Maan Rd, Opp. PDC Bank, Phase 1, Hinjawadi, Maharashtra 411057</p>
              </div>
            </div>
            
            <div className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="bg-primary/10 p-3 rounded-xl h-fit">
                <Clock className="text-primary w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Opening Hours</h4>
                <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-slate-600">
                  <span>Mon - Sun:</span>
                  <span className="font-bold text-slate-800">8:00 AM - 10:30 PM</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="bg-primary/10 p-3 rounded-xl h-fit">
                <Phone className="text-primary w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Contact Details</h4>
                <p className="text-slate-600 mb-2">+91 88500 04877</p>
                <a href="tel:+918850004877" className="text-primary font-bold hover:underline">Call Store Now</a>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="h-[500px] rounded-3xl overflow-hidden shadow-xl border border-slate-200"
        >
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.2612989429306!2d73.7363063751926!3d18.58479368252033!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bb0000000001%3A0x9f9f9f9f9f9f9f9f!2sR%20Mart%20Stores!5e0!3m2!1sen!2sin!4v1710320000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="R Mart Stores Location"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
};
