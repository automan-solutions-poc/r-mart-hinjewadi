/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export interface Product {
  id: number;
  name: string;
  category: string;
  image: string;
  price?: string;
}

export interface Review {
  id: number;
  name: string;
  rating: number;
  text: string;
  date: string;
}

export interface NavLink {
  name: string;
  href: string;
}

export interface Feature {
  icon: React.ReactNode;
  title: string;
  desc: string;
}
