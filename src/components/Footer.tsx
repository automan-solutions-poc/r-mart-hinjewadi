/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShoppingBag, Instagram, Facebook, MessageCircle, MapPin, Phone, Clock } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-primary p-2 rounded-lg">
                <ShoppingBag className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                R Mart <span className="text-accent">Stores</span>
              </span>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Your neighborhood supermarket in Hinjawadi Phase 1. Quality products, affordable prices, and friendly service since day one.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><MessageCircle className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">About Store</a></li>
              <li><a href="#products" className="hover:text-primary transition-colors">Featured Products</a></li>
              <li><a href="#reviews" className="hover:text-primary transition-colors">Customer Reviews</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact Us</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Product Categories</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#products" className="hover:text-primary transition-colors">Dry Fruits</a></li>
              <li><a href="#products" className="hover:text-primary transition-colors">Spice Packs</a></li>
              <li><a href="#products" className="hover:text-primary transition-colors">Snacks & Beverages</a></li>
              <li><a href="#products" className="hover:text-primary transition-colors">Grocery Essentials</a></li>
              <li><a href="#products" className="hover:text-primary transition-colors">Household Items</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>Shop no 7 8 9 Sai Krishna Complex, Maan Rd, Hinjawadi, Pune</span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+91 88500 04877</span>
              </li>
              <li className="flex gap-3">
                <Clock className="w-5 h-5 text-primary shrink-0" />
                <span>8:00 AM - 10:30 PM (Daily)</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} R Mart Stores. All rights reserved.
          </p>
          <div className="flex gap-8 text-slate-500 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
