/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number | null;
  currency: string;
  platform: 'Amazon' | 'Flipkart' | 'Croma' | 'Reliance' | 'Other';
  rating: number;
  reviewsCount: number;
  imageUrl: string;
  productUrl: string;
  deliveryDays: number;
  isBestValue?: boolean;
}

export interface ComparisonResult {
  clusterId: string;
  displayName: string;
  description: string;
  variants: Product[];
  priceHistory: PricePoint[];
  aiAnalysis: {
    bestChoiceReason: string;
    fakeDiscountWarning: boolean;
    valuableFeatures: string[];
    valueScore: number; // 1-100
  };
}

export interface PricePoint {
  date: string;
  price: number;
}
