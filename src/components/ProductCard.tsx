/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ExternalLink, Star, Truck } from 'lucide-react';
import { Product } from '../types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  product: Product;
  isBest?: boolean;
}

export function ProductCard({ product, isBest }: ProductCardProps) {
  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Card className={`relative overflow-hidden transition-all hover:bg-white/10 ${isBest ? 'border-blue-500 bg-white/10 shadow-2xl shadow-blue-500/10' : 'bg-white/5 border-white/10'}`}>
      {isBest && (
        <div className="absolute top-0 right-0">
          <Badge className="rounded-none rounded-bl-lg bg-gradient-to-tr from-blue-600 to-cyan-400 text-white border-none text-[10px] uppercase font-bold tracking-wide">Best Value</Badge>
        </div>
      )}
      
      <CardContent className="p-4">
        <div className="flex gap-4">
          <div className="w-24 h-24 flex-shrink-0 bg-white/10 rounded-xl overflow-hidden p-2 flex items-center justify-center border border-white/5">
            <img 
              src={product.imageUrl} 
              alt={product.name} 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://placehold.co/400x400/1e293b/f8fafc?text=Product";
              }}
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{product.platform}</p>
                <h4 className="text-sm font-bold line-clamp-1 mt-0.5 text-white">{product.name}</h4>
              </div>
            </div>

            <div className="mt-2 flex items-baseline gap-2">
              <span className={`text-lg font-mono font-bold ${isBest ? 'text-emerald-400' : 'text-white'}`}>
                {product.currency}{product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-slate-500 line-through font-mono">
                  {product.currency}{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>

            <div className="mt-2 flex items-center gap-3 text-[11px] text-slate-400">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/40" />
                <span>{product.rating} Rating</span>
              </div>
              <div className="flex items-center gap-1">
                <Truck className="w-3 h-3" />
                <span>{product.deliveryDays}d</span>
              </div>
            </div>

            <div className="mt-3">
              <Button 
                size="sm" 
                variant="ghost" 
                className="w-full h-8 text-[11px] gap-1.5 bg-white/5 hover:bg-white/10 text-white border border-white/10" 
                render={
                  <a href={product.productUrl} target="_blank" rel="noopener noreferrer">
                    View Offer
                    <ExternalLink className="w-3 h-3" />
                  </a>
                }
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
