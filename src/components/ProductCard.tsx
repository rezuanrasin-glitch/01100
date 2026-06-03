import React from "react";
import { Heart, Star, ShoppingBag, Eye } from "lucide-react";
import { JewelryProduct } from "../data";
import { motion } from "motion/react";

interface ProductCardProps {
  key?: React.Key | any;
  product: JewelryProduct;
  onQuickView: (product: JewelryProduct) => void;
  onToggleWishlist: (productId: string) => void;
  isWishlisted: boolean;
  onQuickAdd: (product: JewelryProduct, material: string) => void;
}

export default function ProductCard({
  product,
  onQuickView,
  onToggleWishlist,
  isWishlisted,
  onQuickAdd,
}: ProductCardProps) {
  // Select first material option as quick add default
  const defaultMaterial = product.materials[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="group relative flex flex-col bg-luxury-cream border border-neutral-100 hover:border-gold-200/50 transition-colors p-3.5 hover:shadow-md h-full text-left"
    >
      {/* Product Image Stage */}
      <div className="relative aspect-square overflow-hidden bg-neutral-50 border border-neutral-100/50 cursor-pointer zoom-trigger" onClick={() => onQuickView(product)}>
        
        {/* Collection Overlay Tag */}
        <span className="absolute top-2.5 left-2.5 z-10 bg-white/90 backdrop-blur-xs text-[8px] font-brand tracking-[0.2em] px-2.5 py-1 uppercase text-neutral-805 font-medium border border-gold-200/40">
          {product.collection}
        </span>

        {/* Wishlist Pin Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          className={`absolute top-2.5 right-2.5 z-10 p-2 rounded-full border shadow-sm transition-all cursor-pointer ${
            isWishlisted
              ? "bg-rose-50 border-rose-100 text-rose-500 scale-105"
              : "bg-white/90 border-neutral-200/40 text-neutral-400 hover:text-neutral-900"
          }`}
          aria-label="Toggle Wishlist"
        >
          <Heart className={`w-3.5 h-3.5 ${isWishlisted ? "fill-current" : ""}`} />
        </button>

        {/* Product Photo */}
        <img
          src={product.image}
          alt={product.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 ease-out"
        />

        {/* Elegant hover controls tray */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/40 to-transparent p-4 flex items-center justify-center space-x-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="bg-white hover:bg-gold-50 text-neutral-900 text-[10px] font-brand tracking-[0.15em] uppercase py-2 px-3.5 flex items-center space-x-1.5 shadow-sm transition-all transform translate-y-2 group-hover:translate-y-0 duration-300 pointer-events-auto cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-neutral-600" />
            <span>Customize</span>
          </button>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickAdd(product, defaultMaterial);
            }}
            className="bg-gold-500 hover:bg-gold-600 text-white text-[10px] font-brand tracking-[0.15em] uppercase py-2 px-3.5 flex items-center space-x-1.5 shadow-sm transition-all transform translate-y-2 group-hover:translate-y-0 duration-300 pointer-events-auto cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Bag It</span>
          </button>
        </div>
      </div>

      {/* Info Content Section */}
      <div className="mt-4 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-[10px] uppercase font-sans tracking-[0.2em] text-neutral-400">
            {product.category}
          </span>
          <h2 className="font-brand text-sm font-semibold tracking-wide text-neutral-800 mt-1 hover:text-gold-500 transition-colors cursor-pointer" onClick={() => onQuickView(product)}>
            {product.title}
          </h2>
          <p className="font-serif text-[11px] text-neutral-500 mt-1 leading-snug line-clamp-2 italic">
            {product.description}
          </p>
        </div>

        <div className="mt-4 pt-3.5 border-t border-neutral-100/80 flex items-center justify-between">
          <div className="text-neutral-900 font-brand font-medium tracking-wider text-sm flex items-baseline">
            <span className="text-gold-550 font-bold font-sans text-xs shrink-0 mr-0.5">$</span>
            {product.price.toLocaleString()}
          </div>

          {/* Rating details */}
          <div className="flex items-center space-x-1">
            <Star className="w-3 h-3 text-gold-500 fill-current" />
            <span className="text-[10px] font-sans font-semibold text-neutral-700">{product.rating}</span>
            <span className="text-[9px] font-sans text-neutral-400">({product.reviewsCount})</span>
          </div>
        </div>

        {/* Small material dots indicator */}
        <div className="mt-3 flex items-center space-x-1.5">
          {product.materials.map((m) => (
            <span
              key={m}
              title={m}
              className={`w-2.5 h-2.5 rounded-full border border-neutral-300 shadow-xs block ${
                m.includes("Yellow")
                  ? "bg-amber-100"
                  : m.includes("Rose")
                  ? "bg-rose-100"
                  : "bg-stone-100"
              }`}
            />
          ))}
          <span className="text-[8px] font-brand tracking-widest text-neutral-450 uppercase pl-1">
            {product.materials.length} Metals
          </span>
        </div>
      </div>
    </motion.div>
  );
}
