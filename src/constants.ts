/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Review } from './types';

export const CATEGORIES = ['All', 'Snacks', 'Dry Fruits', 'Beverages', 'Grocery Essentials', 'Spice Packs'];

export const PRODUCTS: Product[] = [
  { id: 1, name: 'Premium Cashews', category: 'Dry Fruits', image: 'https://picsum.photos/seed/cashews/400/400' },
  { id: 2, name: 'Masala Chai Mix', category: 'Spice Packs', image: 'https://picsum.photos/seed/spices/400/400' },
  { id: 3, name: 'Potato Chips', category: 'Snacks', image: 'https://picsum.photos/seed/chips/400/400' },
  { id: 4, name: 'Fresh Fruit Juice', category: 'Beverages', image: 'https://picsum.photos/seed/juice/400/400' },
  { id: 5, name: 'Basmati Rice', category: 'Grocery Essentials', image: 'https://picsum.photos/seed/rice/400/400' },
  { id: 6, name: 'Almonds (Badam)', category: 'Dry Fruits', image: 'https://picsum.photos/seed/almonds/400/400' },
  { id: 7, name: 'Turmeric Powder', category: 'Spice Packs', image: 'https://picsum.photos/seed/turmeric/400/400' },
  { id: 8, name: 'Cold Pressed Oil', category: 'Grocery Essentials', image: 'https://picsum.photos/seed/oil/400/400' },
];

export const REVIEWS: Review[] = [
  { id: 1, name: "Rahul Sharma", rating: 5, text: "All goods are available at a good discount prices. Very friendly staff.", date: "2 months ago" },
  { id: 2, name: "Priya Patil", rating: 4, text: "Better product and good quality best service. My go-to place in Hinjawadi.", date: "1 month ago" },
  { id: 3, name: "Aniket Deshmukh", rating: 5, text: "Good place to get home essentials. They have a wide variety of snacks.", date: "3 weeks ago" },
];

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Products', href: '#products' },
  { name: 'Reviews', href: '#reviews' },
  { name: 'Contact', href: '#contact' },
];
