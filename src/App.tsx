/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, ShoppingBag, Sparkles, TrendingUp, ShieldCheck, Zap, Loader2, Info, ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { ComparisonView } from './components/ComparisonView';
import { ChatAssistant } from './components/ChatAssistant';
import { searchAndCompare } from './services/geminiService';
import { ComparisonResult } from './types';
import { motion } from 'motion/react';
import { GLSLHills } from '@/components/ui/glsl-hills';

export default function App() {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<ComparisonResult[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    console.log("Search initiated for:", query);
    if (!query.trim() || isLoading) return;

    setIsLoading(true);
    setHasSearched(true);
    console.log("Setting loading state and hasSearched");
    try {
      const data = await searchAndCompare(query);
      console.log("Search results received:", data);
      setResults(data);
    } catch (error) {
      console.error("Search error in handleSearch:", error);
    } finally {
      setIsLoading(false);
      console.log("Search finished, isLoading set to false");
    }
  };

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background selection:bg-blue-500/30">
        {/* Header */}
        <header className="sticky top-0 z-50 w-full glass-header">
          <div className="container mx-auto px-4 h-20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold tracking-tight text-white uppercase italic">Smart<span className="text-blue-500">Price</span></h1>
            </div>

            <nav className="hidden md:flex items-center gap-4">
              <Sheet>
                <SheetTrigger render={<button className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white cursor-pointer transition-all glass-pill px-4 py-2 border-white/5 outline-none appearance-none bg-transparent" />}>
                  <TrendingUp className="w-3.5 h-3.5" />
                  PRICE TRENDS
                </SheetTrigger>
                <SheetContent side="right" className="glass-card border-none text-white w-[400px]">
                  <SheetHeader>
                    <SheetTitle className="text-white text-2xl font-bold">Price Prediction Engine</SheetTitle>
                    <SheetDescription render={<div className="text-slate-400 text-sm mt-4" />}>
                      <div>
                        Our ML models analyze historical platform data to predict if a price is likely to drop or rise in the next 7 days.
                        <div className="mt-8 space-y-6">
                          <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                            <h4 className="text-blue-400 font-bold mb-2">Buy Now Confidence</h4>
                            <p className="text-xs">Based on current stock levels and upcoming sales events, we calculate a score from 0-100%.</p>
                          </div>
                          <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                            <h4 className="text-emerald-400 font-bold mb-2">Historical Lows</h4>
                            <p className="text-xs">We keep track of the absolute lowest a product has ever been across all matched platforms.</p>
                          </div>
                        </div>
                      </div>
                    </SheetDescription>
                  </SheetHeader>
                </SheetContent>
              </Sheet>

              <Sheet>
                <SheetTrigger render={<button className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white cursor-pointer transition-all px-4 py-2 outline-none appearance-none bg-transparent" />}>
                  <ShieldCheck className="w-3.5 h-3.5" />
                  FAKE DETECTION
                </SheetTrigger>
                <SheetContent side="right" className="glass-card border-none text-white w-[400px]">
                  <SheetHeader>
                    <SheetTitle className="text-white text-2xl font-bold">Fake Discount Shield</SheetTitle>
                    <SheetDescription render={<div className="text-slate-400 text-sm mt-4" />}>
                      <div>
                        Retailers often inflate the "Original Price" (MRP) right before a sale to make deep discounts look more appealing.
                        <div className="mt-8 space-y-6">
                          <div className="p-4 bg-red-500/10 rounded-xl border border-red-500/20">
                            <h4 className="text-red-400 font-bold mb-2">Detection Logic</h4>
                            <p className="text-xs">We flag products where the price history shows a sharp spike in the 'original' value within 14 days of a price drop.</p>
                          </div>
                        </div>
                      </div>
                    </SheetDescription>
                  </SheetHeader>
                </SheetContent>
              </Sheet>

              <Sheet>
                <SheetTrigger render={<button className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white cursor-pointer transition-all px-4 py-2 outline-none appearance-none bg-transparent" />}>
                  <Info className="w-3.5 h-3.5" />
                  HOW IT WORKS
                </SheetTrigger>
                <SheetContent side="left" className="glass-card border-none text-white w-[400px]">
                  <SheetHeader>
                    <SheetTitle className="text-white text-2xl font-bold">Intelligent Aggregation</SheetTitle>
                    <SheetDescription render={<div className="text-slate-400 text-sm mt-4" />}>
                      <div>
                        SmartPrice uses semantic embeddings to bridge the gap between different product titles on different shops.
                        <div className="mt-8 space-y-4">
                          <li className="flex items-start gap-2">
                            <ArrowRight className="w-4 h-4 text-blue-500 mt-1" />
                            <span>Real-time crawler scans major Indian platforms.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="w-4 h-4 text-blue-500 mt-1" />
                            <span>Gemini AI clusters identical SKU items.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ArrowRight className="w-4 h-4 text-blue-500 mt-1" />
                            <span>Final score calculated on Price + Delivery + Seller reputation.</span>
                          </li>
                        </div>
                      </div>
                    </SheetDescription>
                  </SheetHeader>
                </SheetContent>
              </Sheet>
            </nav>

            <div className="flex items-center gap-4">
              <Button variant="outline" className="hidden sm:inline-flex border-white/10 bg-white/5 hover:bg-white/10 text-white text-xs font-bold rounded-full px-6">SIGN IN</Button>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8 max-w-6xl relative">
          {/* Hero / Search Section */}
          <section className={`relative transition-all duration-1000 ease-in-out ${hasSearched ? 'mb-12' : 'mt-24 mb-32'}`}>
            {!hasSearched && (
              <div className="absolute inset-x-0 -top-40 -bottom-20 opacity-40 pointer-events-none overflow-hidden h-[600px]">
                <GLSLHills speed={0.2} cameraZ={100} />
                <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
              </div>
            )}
            
            <div className="relative z-20">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-black mb-6 uppercase tracking-[0.2em]"
                >
                  <Sparkles className="w-3 h-3" />
                  AI SHOPPING INTELLIGENCE
                </motion.div>
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-5xl md:text-7xl font-black tracking-tighter mb-6 text-white uppercase italic leading-[0.9]"
                >
                  Find the <br /><span className="text-blue-500 text-glow">Real Price.</span>
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-slate-500 text-lg font-medium"
                >
                  Bypass fake discounts. Track every platform instantly.
                </motion.p>
              </div>

              <motion.form 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                onSubmit={handleSearch}
                className="relative max-w-2xl mx-auto z-30"
              >
                <Input 
                  placeholder="Ex: iPhone 15 Pro, M3 MacBook Air, Sony WH-1000XM5..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  autoFocus
                  className="h-16 pl-14 pr-40 text-lg rounded-[24px] glass-input border-white/20 focus:ring-blue-500/20 relative z-10"
                />
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-500 z-20 pointer-events-none" />
                <Button 
                  type="submit" 
                  className="absolute right-2 top-2 bottom-2 px-8 rounded-full gap-2 font-black bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30 border-none uppercase text-xs z-20"
                  disabled={isLoading}
                >
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4 fill-current" />}
                  Analyze
                </Button>
              </motion.form>

              <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Scanning platforms:</p>
                <div className="flex items-center gap-6 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
                  <span className="font-bold tracking-tighter text-xl">amazon</span>
                  <span className="font-bold tracking-tighter text-xl">flipkart</span>
                  <span className="font-bold tracking-tighter text-xl">reliancedigital</span>
                  <span className="font-bold tracking-tighter text-xl">croma</span>
                </div>
              </div>
            </div>
          </section>

          {/* Results Area */}
          <div className="relative">
            {isLoading && (
              <div className="flex flex-col items-center justify-center py-20 space-y-4">
                <motion.div 
                  className="w-16 h-1 bg-muted rounded-full overflow-hidden"
                >
                  <motion.div 
                    className="h-full bg-primary"
                    animate={{ 
                      x: [-40, 64],
                      width: [20, 40, 20]
                    }}
                    transition={{ 
                      repeat: Infinity, 
                      duration: 1.5,
                      ease: "easeInOut"
                    }}
                  />
                </motion.div>
                <p className="text-sm font-medium animate-pulse">Our AI is fetching & matching products across the web...</p>
              </div>
            )}

            {!isLoading && hasSearched && results.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="animate-in fade-in slide-in-from-bottom-4 duration-1000"
              >
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    Comparison Results
                    <Badge variant="secondary">{results.length} Identical Clusters Found</Badge>
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">Sort by:</span>
                    <Button variant="outline" size="sm" className="h-8 text-xs">Best Value</Button>
                  </div>
                </div>
                <ComparisonView results={results} />
              </motion.div>
            )}

            {!isLoading && hasSearched && results.length === 0 && (
              <div className="text-center py-20">
                <p className="text-muted-foreground">No matching products found. Try a more specific search.</p>
              </div>
            )}
          </div>
        </main>

        {/* Global Chat Component */}
        <ChatAssistant />
      </div>
    </TooltipProvider>
  );
}
