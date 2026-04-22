/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AlertTriangle, BarChart3, ChevronDown, ChevronUp, History, Info, Sparkles, Bot } from 'lucide-react';
import { useState } from 'react';
import { ComparisonResult } from '../types';
import { ProductCard } from './ProductCard';
import { PriceChart } from './PriceChart';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'motion/react';

interface ComparisonViewProps {
  results: ComparisonResult[];
}

export function ComparisonView({ results }: ComparisonViewProps) {
  const [expandedId, setExpandedId] = useState<string | null>(results[0]?.clusterId || null);

  return (
    <div className="space-y-6">
      {results.map((result) => (
        <Card key={result.clusterId} className="overflow-hidden border-white/10 shadow-2xl glass-card">
          <CardHeader 
            className="cursor-pointer hover:bg-white/5 transition-colors p-6"
            onClick={() => setExpandedId(expandedId === result.clusterId ? null : result.clusterId)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20 shadow-inner">
                  <BarChart3 className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <CardTitle className="text-2xl font-bold text-white tracking-tight">{result.displayName}</CardTitle>
                    <Badge variant="outline" className="h-5 px-1.5 bg-blue-500/10 text-blue-400 border-blue-500/20 text-[9px] font-bold uppercase">Comparing Now</Badge>
                  </div>
                  <p className="text-sm text-slate-400 mt-1">{result.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex flex-col items-end">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Market Score</span>
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span className="text-xl font-black text-white">{result.aiAnalysis.valueScore}<span className="text-sm text-slate-500 font-normal">/100</span></span>
                  </div>
                </div>
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-slate-400">
                  {expandedId === result.clusterId ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
                </div>
              </div>
            </div>
          </CardHeader>
          
          <AnimatePresence>
            {expandedId === result.clusterId && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <CardContent className="pt-0 border-t border-white/5 bg-white/[0.02]">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-8">
                    {/* Offers Column */}
                    <div className="space-y-6 lg:col-span-2">
                       <h3 className="text-[11px] font-black tracking-widest text-slate-500 uppercase mb-4 flex items-center gap-2">
                         <div className="w-2 h-2 rounded-full bg-blue-500 shadow-lg shadow-blue-500/40" />
                         Marketplace Comparison
                       </h3>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {result.variants.map((v) => (
                          <ProductCard 
                            key={v.id} 
                            product={v} 
                            isBest={v.price === Math.min(...result.variants.map(p => p.price))}
                          />
                        ))}
                       </div>
                    </div>

                    {/* AI Insights Column */}
                    <div className="space-y-6">
                      <div className="bg-blue-500/5 p-6 rounded-2xl border border-blue-500/10 backdrop-blur-xl">
                        <h3 className="text-[11px] font-black tracking-widest text-blue-400 uppercase mb-4 flex items-center gap-2">
                          <Bot className="w-4 h-4" />
                          AI Intelligence
                        </h3>
                        
                        <div className="space-y-5">
                          <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                            <p className="text-sm text-blue-100 italic leading-relaxed">
                              "{result.aiAnalysis.bestChoiceReason}"
                            </p>
                          </div>

                          {result.aiAnalysis.fakeDiscountWarning && (
                            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-200">
                              <div className="flex items-center gap-2 mb-2">
                                <AlertTriangle className="w-4 h-4 text-red-400" />
                                <span className="text-xs font-bold uppercase tracking-wider">Warning</span>
                              </div>
                              <p className="text-[11px] leading-relaxed">Fake Discount Detected: Amazon inflated MRP recently to simulate a deep sale.</p>
                            </div>
                          )}

                          <Separator className="bg-white/5" />

                          <div>
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">Target Specs</p>
                            <div className="flex flex-wrap gap-2">
                              {result.aiAnalysis.valuableFeatures.map((f, i) => (
                                <Badge key={i} variant="outline" className="rounded-md border-white/10 bg-white/5 text-[10px] font-medium text-slate-300">
                                  {f}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                        <h2 className="text-[11px] font-black tracking-widest text-slate-500 uppercase mb-6 flex items-center gap-2">
                          <History className="w-4 h-4" />
                          Price History (90d)
                        </h2>
                        <PriceChart data={result.priceHistory} currency={result.variants[0]?.currency || '$'} />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      ))}
    </div>
  );
}
