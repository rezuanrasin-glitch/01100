import React from "react";
import { Sparkles, ArrowRight, ShieldCheck, Gem, Layers } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  onScrollToProducts: () => void;
  onOpenConcierge: () => void;
}

export default function Hero({ onScrollToProducts, onOpenConcierge }: HeroProps) {
  return (
    <section id="hero-section" className="relative bg-luxury-cream overflow-hidden">
      {/* Delicate floating gold glow background */}
      <div className="absolute top-1/4 right-[10%] w-[350px] h-[350px] bg-gold-200/20 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-pulse pointer-events-none" />
      <div className="absolute bottom-10 left-[5%] w-[250px] h-[250px] bg-gold-100/30 rounded-full mix-blend-multiply filter blur-2xl opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Narrative Content */}
          <div className="lg:col-span-7 space-y-8 pr-0 lg:pr-8 text-left">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm border border-gold-200 px-3 py-1.5 rounded-full"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-500" />
              <span className="text-[10px] sm:text-xs font-brand tracking-[0.2em] font-semibold text-gold-600 uppercase">
                The Gold Circle Selection
              </span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-brand text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.1] tracking-tight text-neutral-905"
            >
              True Craft,<br />
              <span className="italic font-serif font-light text-gold-550 block mt-1.5">
                Made to is Felt Weightless.
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-serif text-base sm:text-lg text-neutral-500 max-w-xl leading-relaxed font-light"
            >
              Sculpture that lives with your skin. Discover Grab What You Love's delicate 18k recycled gold ribbons, bespoke certification diamonds, and organically sculpted baroque pearls. Custom engineered to radiate.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4"
            >
              <button
                onClick={onScrollToProducts}
                className="bg-neutral-900 text-gold-100 hover:bg-neutral-950 px-8 py-3.5 text-xs font-brand tracking-[0.2em] uppercase rounded-none shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2 group cursor-pointer"
              >
                <span>Shop Catalog</span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-200 group-hover:translate-x-1.5 transition-transform" />
              </button>

              <button
                onClick={onOpenConcierge}
                className="bg-white hover:bg-gold-50/50 text-neutral-900 border border-gold-350/80 px-8 py-3.5 text-xs font-brand tracking-[0.2em] uppercase rounded-none transition-all flex items-center justify-center space-x-2 shadow-sm hover:border-gold-500 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-gold-500 animate-pulse" />
                <span className="text-neutral-850 font-semibold text-shimmer">Consult AI Stylist</span>
              </button>
            </motion.div>

            {/* Quality Badges */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="grid grid-cols-3 gap-4 pt-10 border-t border-neutral-200/80"
            >
              <div className="flex items-start space-x-2.5">
                <Gem className="w-4 h-4 text-gold-500 mt-0.5" />
                <div>
                  <h4 className="text-[10px] font-brand font-semibold tracking-[0.15em] text-neutral-800 uppercase">Conflict-Free</h4>
                  <p className="text-[10px] font-sans font-light text-neutral-400 mt-0.5">Fully traceable origins</p>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <Layers className="w-4 h-4 text-gold-500 mt-0.5" />
                <div>
                  <h4 className="text-[10px] font-brand font-semibold tracking-[0.15em] text-neutral-800 uppercase">Recycled metals</h4>
                  <p className="text-[10px] font-sans font-light text-neutral-400 mt-0.5">100% sustainable metals</p>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <ShieldCheck className="w-4 h-4 text-gold-500 mt-0.5" />
                <div>
                  <h4 className="text-[10px] font-brand font-semibold tracking-[0.15em] text-neutral-800 uppercase">Life Guarantee</h4>
                  <p className="text-[10px] font-sans font-light text-neutral-400 mt-0.5">Refurbish program included</p>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Interactive Cinematic Collage */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-[420px] aspect-[4/5] overflow-hidden"
            >
              {/* Premium Frame styling */}
              <div className="absolute inset-0 border border-gold-350/50 m-4 z-20 pointer-events-none" />
              
              {/* Core Hero Editorial Image */}
              <img 
                src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=600"
                alt="Grab What You Love jewellery artisan studio"
                className="w-full h-full object-cover grayscale-16 hover:grayscale-0 transition-all duration-700"
              />

              {/* Floating Overlay Card (Bespoke details) */}
              <div className="absolute bottom-8 right-8 bg-white/95 backdrop-blur-sm p-4 border border-gold-200/80 shadow-md z-20 max-w-[210px] text-left">
                <p className="text-[9px] font-brand tracking-[0.2em] text-gold-600 font-semibold uppercase leading-none">Artisan Core</p>
                <h3 className="font-brand text-xs font-bold text-neutral-800 mt-1.5 leading-snug">The Solitaire Ring In Atelier Calibration</h3>
                <p className="font-serif text-[11px] text-neutral-500 mt-1 leading-snug font-light italic">Every facet manually aligned to 0.05 micron accuracy.</p>
              </div>

              {/* Visual accents */}
              <span className="absolute top-6 left-6 text-gold-200 font-brand text-[8px] tracking-[0.4em] uppercase z-20">Grab What You Love // Collection</span>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
