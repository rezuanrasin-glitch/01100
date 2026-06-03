import React, { useState, useEffect } from "react";
import { X, ShoppingBag, Heart, Star, Sparkles, Scissors } from "lucide-react";
import { JewelryProduct } from "../data";
import { motion, AnimatePresence } from "motion/react";

interface ProductQuickViewModalProps {
  product: JewelryProduct | null;
  onClose: () => void;
  onAddToCart: (
    product: JewelryProduct,
    material: string,
    size: string,
    engraving: string,
    adjustedPrice: number
  ) => void;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
}

const RING_SIZES = ["5", "6", "7", "8", "9"];
const LENGTHS = ["16 inches", "18 inches", "20 inches"];
const BRACELET_SIZES = ["6.5 inches", "7.25 inches", "8.0 inches"];

export default function ProductQuickViewModal({
  product,
  onClose,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}: ProductQuickViewModalProps) {
  if (!product) return null;

  const [selectedMaterial, setSelectedMaterial] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [customEngraving, setCustomEngraving] = useState("");
  const [adjustedPrice, setAdjustedPrice] = useState(product.price);

  useEffect(() => {
    // Reset configurations when product updates
    setSelectedMaterial(product.materials[0]);
    
    if (product.category === "Rings") {
      setSelectedSize(RING_SIZES[1]); // Default 6
    } else if (product.category === "Necklaces") {
      setSelectedSize(LENGTHS[1]); // Default 18"
    } else {
      setSelectedSize(BRACELET_SIZES[1]); // Default 7.25"
    }
    
    setCustomEngraving("");
    setAdjustedPrice(product.price);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    // Premium materials surcharge simulation
    let surcharge = 0;
    if (selectedMaterial === "Platinum") {
      surcharge = 350;
    } else if (selectedMaterial === "White Gold") {
      surcharge = 50;
    } else if (selectedMaterial === "Sterling Silver") {
      surcharge = -150;
    }
    setAdjustedPrice(product.price + surcharge);
  }, [selectedMaterial, product]);

  const handleBagAdding = () => {
    onAddToCart(product, selectedMaterial, selectedSize, customEngraving, adjustedPrice);
    onClose();
  };

  return (
    <div id="quick-view-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/60 backdrop-blur-xs overflow-y-auto">
      {/* Container Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative bg-white border border-gold-200/50 shadow-2xl w-full max-w-4xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 my-8 text-left"
      >
        {/* Close Button Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-900 border border-neutral-100 p-1.5 focus:outline-none cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Column Left: High-Precision Image Gallery */}
        <div className="md:col-span-6 flex flex-col justify-between">
          <div className="relative aspect-square overflow-hidden bg-neutral-50 border border-neutral-150">
            <img
              src={product.image}
              alt={product.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-[103%]"
            />
            {/* Custom Sizing overlay */}
            <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 text-[8px] font-brand tracking-[0.2em] uppercase text-neutral-600 border border-gold-150">
              {product.collection} Studio
            </div>
          </div>

          {/* Core Metal certification note */}
          <div className="mt-4 p-3 bg-gold-50/50 border border-gold-300/20 text-[11px] font-sans text-stone-650 flex items-start space-x-2">
            <Sparkles className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
            <span> Every configured model arrives containing our certified weight index tag and microscopic <strong>grabwhatyoulove</strong> authenticity seal laser-etched in gold.</span>
          </div>
        </div>

        {/* Column Right: Customization Matrix */}
        <div className="md:col-span-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-sans tracking-[0.25em] text-gold-600 font-semibold">
                {product.category} collection
              </span>
              <div className="flex items-center space-x-1 text-xs">
                <Star className="w-3.5 h-3.5 text-gold-500 fill-current" />
                <span className="font-semibold text-neutral-805">{product.rating}</span>
                <span className="text-neutral-400">({product.reviewsCount} reviews)</span>
              </div>
            </div>

            <h2 className="font-brand text-xl sm:text-2xl font-semibold tracking-wide text-neutral-900 mt-2">
              {product.title}
            </h2>

            {/* Dynamic Interactive Pricing calculation */}
            <div className="text-xl sm:text-2xl font-brand font-bold text-neutral-950 mt-3 flex items-baseline">
              <span className="text-gold-500 text-sm font-sans mr-0.5">$</span>
              {adjustedPrice.toLocaleString()}
              {adjustedPrice !== product.price && (
                <span className="text-xs font-sans text-neutral-400 font-normal ml-3.5 italic">
                  (Includes {selectedMaterial} calibration surcharge)
                </span>
              )}
            </div>

            <p className="font-serif text-sm text-neutral-500 italic mt-3 leading-relaxed">
              {product.description}
            </p>

            {/* 1. Metal selection choice */}
            <div className="mt-6">
              <label className="text-[10px] font-brand font-bold tracking-[0.15em] text-neutral-800 uppercase block">
                Precious Metal Selection
              </label>
              <div className="flex flex-wrap gap-2.5 mt-2.5">
                {product.materials.map((m) => (
                  <button
                    key={m}
                    onClick={() => setSelectedMaterial(m)}
                    className={`px-4 py-2 border text-xs font-brand tracking-[0.1em] cursor-pointer uppercase transition-all ${
                      selectedMaterial === m
                        ? "bg-neutral-950 text-gold-100 border-neutral-950"
                        : "bg-white text-neutral-700 hover:border-gold-300 border-neutral-200"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Sizing selector depending on type */}
            <div className="mt-5">
              <label className="text-[10px] font-brand font-bold tracking-[0.15em] text-neutral-800 uppercase block">
                {product.category === "Rings"
                  ? "Standard US Ring Size"
                  : product.category === "Necklaces"
                  ? "Bespoke Chain Length"
                  : "Continuous Bracelet Span"}
              </label>
              <div className="flex flex-wrap gap-2 mt-2">
                {(product.category === "Rings"
                  ? RING_SIZES
                  : product.category === "Necklaces"
                  ? LENGTHS
                  : BRACELET_SIZES
                ).map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-3.5 py-1.5 border text-xs font-sans tracking-wide cursor-pointer transition-all ${
                      selectedSize === sz
                        ? "bg-gold-50 text-gold-700 border-gold-400 font-semibold"
                        : "bg-white text-neutral-600 hover:border-neutral-400 border-neutral-200"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Masterpiece Engraving Simulator Option */}
            <div className="mt-5 border-t border-neutral-100 pt-5">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-brand font-bold tracking-[0.15em] text-neutral-800 uppercase flex items-center space-x-1">
                  <Scissors className="w-3.5 h-3.5 text-gold-550 mr-1 shrink-0" />
                  <span>Atelier Precious Engraving (Complimentary)</span>
                </label>
                <span className="text-[9px] text-neutral-400 uppercase font-sans">
                  {15 - customEngraving.length} chars left
                </span>
              </div>
              <input
                type="text"
                maxLength={15}
                value={customEngraving}
                onChange={(e) => setCustomEngraving(e.target.value)}
                placeholder="Forever & Always, 1996, initials..."
                className="w-full bg-neutral-50/70 border border-neutral-200 rounded-none py-2 px-3 text-xs tracking-wide focus:outline-none focus:border-gold-400 focus:bg-white mt-1.5 text-neutral-800"
              />

              {/* Dynamic simulated visual plate of engraving */}
              {customEngraving.length > 0 && (
                <div className="mt-3.5 p-3 rounded-none bg-radial from-amber-50/80 to-amber-100/50 border border-amber-200/55 text-center relative overflow-hidden flex flex-col items-center justify-center">
                  <span className="text-[7.5px] font-brand tracking-[0.25em] text-amber-900/60 uppercase">Etched Plate Preview</span>
                  <p className="font-serif text-lg tracking-[0.15em] text-gold-700 italic border-b border-dashed border-amber-300 px-4 py-1.5 min-w-[120px] max-w-full truncate">
                    &ldquo;{customEngraving}&rdquo;
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Purchase Actions block */}
          <div className="mt-8 pt-5 border-t border-neutral-100/85 grid grid-cols-12 gap-3">
            <button
              onClick={handleBagAdding}
              className="col-span-9 bg-neutral-900 hover:bg-neutral-950 text-gold-100 font-brand tracking-[0.15em] py-3.5 px-6 uppercase text-xs flex items-center justify-center space-x-2 cursor-pointer shadow-md transition-shadow active:scale-[99%]"
            >
              <ShoppingBag className="w-4 h-4 text-gold-200" />
              <span>Purchase to Bag</span>
            </button>

            <button
              onClick={() => onToggleWishlist(product.id)}
              className={`col-span-3 border p-3 flex items-center justify-center cursor-pointer transition-all ${
                isWishlisted
                  ? "bg-rose-50 border-rose-200 text-rose-500"
                  : "bg-white border-neutral-200 text-neutral-600 hover:text-neutral-950 hover:border-gold-300"
              }`}
              aria-label="Add to wishlist"
            >
              <Heart className={`w-[18px] h-[18px] ${isWishlisted ? "fill-current" : ""}`} />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
