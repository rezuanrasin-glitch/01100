import React, { useState, useEffect } from "react";
import { X, Trash2, Plus, Minus, Ticket, Gift, Sparkles } from "lucide-react";
import { CartItem } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (cartId: string, quantity: number) => void;
  onRemoveItem: (cartId: string) => void;
  onStartCheckout: (subtotal: number, discount: number, packagingCost: number) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onStartCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const [couponCode, setCouponCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState("");
  const [packagingChoice, setPackagingChoice] = useState<'signature' | 'velvet' | 'minimalist'>('signature');

  // Total Calculations
  const itemsSubtotal = cartItems.reduce((acc, item) => {
    // Determine product price (customization surcharges already added in adjustedPrice)
    const price = item.product.price + (
      item.selectedMaterial === "Platinum" ? 350 :
      item.selectedMaterial === "White Gold" ? 50 :
      item.selectedMaterial === "Sterling Silver" ? -150 : 0
    );
    return acc + (price * item.quantity);
  }, 0);

  const discountAmount = itemsSubtotal * (discountPercent / 100);
  const packagingCost = packagingChoice === 'velvet' ? 25 : 0;
  const grandTotal = itemsSubtotal - discountAmount + packagingCost;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError("");
    setCouponSuccess("");
    
    const formatted = couponCode.trim().toUpperCase();
    if (formatted === "LOVE10") {
      setDiscountPercent(10);
      setCouponSuccess("Luxury coupon Applied: 10% Off Your Entire Purchase!");
    } else if (formatted === "ATELIER20") {
      setDiscountPercent(20);
      setCouponSuccess("Exclusive Artisan discount: 20% Off Celebrated!");
    } else {
      setCouponError("Invalid or expired luxury code.");
    }
  };

  return (
    <div id="cart-drawer-overlay" className="fixed inset-0 z-50 flex justify-end bg-neutral-950/50 backdrop-blur-xs">
      {/* Drawer Panel */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "tween", duration: 0.35 }}
        className="w-full max-w-md bg-white h-screen shadow-2xl flex flex-col justify-between border-l border-gold-200/20 text-left"
      >
        {/* Drawer Header Navbar */}
        <div className="p-5 border-b border-neutral-100 flex items-center justify-between bg-luxury-cream">
          <div className="flex items-center space-x-2">
            <h2 className="font-brand text-base font-semibold tracking-[0.2em] text-neutral-900 uppercase">
              Your Atelier Bag
            </h2>
            <span className="bg-neutral-900 text-gold-100 text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center font-sans mt-0.5">
              {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          </div>

          <button
            onClick={onClose}
            className="text-neutral-400 hover:text-neutral-900 border border-neutral-100 p-1.5 focus:outline-none cursor-pointer"
            aria-label="Close drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {cartItems.length === 0 ? (
            <div className="h-4/5 flex flex-col items-center justify-center space-y-4 text-center">
              <span className="text-shimmer p-4 rounded-full bg-gold-50/50 border border-gold-200/50 inline-block">
                <Sparkles className="w-8 h-8 text-gold-400" />
              </span>
              <h3 className="font-brand text-sm font-semibold tracking-wider text-neutral-800 uppercase">Your Bag is Empty</h3>
              <p className="font-serif text-xs text-neutral-400 italic max-w-[240px]">
                Browse our classic collections or consult the AI Concierge to curate your perfect edit.
              </p>
              <button
                onClick={onClose}
                className="bg-neutral-900 text-gold-100 font-brand tracking-[0.2em] uppercase text-[10px] py-3 px-8 cursor-pointer mt-4"
              >
                Explore Jewelry
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Items List */}
              {cartItems.map((item) => {
                const itemPrice = item.product.price + (
                  item.selectedMaterial === "Platinum" ? 350 :
                  item.selectedMaterial === "White Gold" ? 50 :
                  item.selectedMaterial === "Sterling Silver" ? -150 : 0
                );
                return (
                  <div
                    key={item.cartId}
                    className="flex bg-neutral-50/60 p-3 border border-neutral-100 items-start space-x-3 text-xs"
                  >
                    {/* Item Thumbnail */}
                    <div className="w-[70px] aspect-square bg-gray-100 border border-neutral-200 shrink-0 overflow-hidden">
                      <img src={item.product.image} alt={item.product.title} className="w-full h-full object-cover" />
                    </div>

                    {/* Metadata specs */}
                    <div className="flex-1 self-stretch flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between font-brand font-semibold text-neutral-900 tracking-wide text-[13px]">
                          <h4 className="line-clamp-1">{item.product.title}</h4>
                          <span className="font-sans font-bold text-xs text-gold-600 pl-2">
                            ${(itemPrice * item.quantity).toLocaleString()}
                          </span>
                        </div>
                        
                        {/* Custom Spec tags */}
                        <div className="mt-1 flex flex-wrap gap-1 items-center text-[10px] text-neutral-500 tracking-wide">
                          <span className="bg-white border border-neutral-250 px-1.5 py-0.5 rounded-sm">
                            {item.selectedMaterial}
                          </span>
                          <span className="bg-white border border-neutral-250 px-1.5 py-0.5 rounded-sm">
                            Size {item.selectedSize}
                          </span>
                        </div>

                        {/* Engraving notice */}
                        {item.customEngraving && (
                          <div className="mt-1 bg-amber-50/60 p-1 px-2 border border-amber-200/40 text-[9px] text-gold-700 italic max-w-fit">
                            Engraved: &ldquo;{item.customEngraving}&rdquo;
                          </div>
                        )}
                      </div>

                      {/* Quantity adjuster and Delete */}
                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="flex items-center border border-neutral-200 bg-white">
                          <button
                            onClick={() => onUpdateQuantity(item.cartId, Math.max(1, item.quantity - 1))}
                            className="p-1 px-[7px] text-neutral-500 hover:text-neutral-900 cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 font-mono text-[11px] font-bold text-neutral-805">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.cartId, item.quantity + 1)}
                            className="p-1 px-[7px] text-neutral-500 hover:text-neutral-900 cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => onRemoveItem(item.cartId)}
                          className="text-neutral-400 hover:text-rose-500 transition-colors p-1 cursor-pointer"
                          aria-label="Delete item from bag"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Box presentation Upgrade Section */}
              <div className="mt-6 border-t border-dotted border-neutral-200 pt-5 space-y-3">
                <h4 className="text-[10px] font-brand font-bold tracking-[0.15em] text-neutral-900 uppercase flex items-center">
                  <Gift className="w-3.5 h-3.5 mr-1.5 text-gold-550" />
                  <span>Atelier Custom Packaging Upgrade</span>
                </h4>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setPackagingChoice('signature')}
                    className={`p-2 border text-[10px] uppercase font-brand tracking-wider text-center transition-all ${
                      packagingChoice === 'signature'
                        ? "bg-stone-50 border-gold-400 text-gold-600 font-semibold"
                        : "bg-white border-neutral-200 text-neutral-550"
                    }`}
                  >
                    Signature Box
                    <span className="block text-[8px] opacity-60 font-sans mt-0.5">Complimentary</span>
                  </button>

                  <button
                    onClick={() => setPackagingChoice('velvet')}
                    className={`p-2 border text-[10px] uppercase font-brand tracking-wider text-center transition-all ${
                      packagingChoice === 'velvet'
                        ? "bg-amber-50 border-gold-500 text-gold-700 font-semibold"
                        : "bg-white border-neutral-200 text-neutral-550"
                    }`}
                  >
                    Bespoke Velvet
                    <span className="block text-[8px] font-sans font-bold text-gold-600 mt-0.5 animate-pulse">+$25</span>
                  </button>

                  <button
                    onClick={() => setPackagingChoice('minimalist')}
                    className={`p-2 border text-[10px] uppercase font-brand tracking-wider text-center transition-all ${
                      packagingChoice === 'minimalist'
                        ? "bg-stone-50 border-gold-400 text-gold-600 font-semibold"
                        : "bg-white border-neutral-200 text-neutral-550"
                    }`}
                  >
                    Eco-Conscious
                    <span className="block text-[8px] opacity-60 font-sans mt-0.5">Recycled</span>
                  </button>
                </div>
              </div>

              {/* Luxury Promo Entry Section */}
              <form onSubmit={handleApplyCoupon} className="mt-5 border-t border-neutral-100 pt-5">
                <label className="text-[10px] font-brand font-bold tracking-[0.15em] text-neutral-805 uppercase block">
                  Have an Exclusive Code?
                </label>
                <div className="flex mt-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Enter LOVE10, ATELIER20"
                    className="flex-1 bg-neutral-50/70 border border-neutral-205 rounded-none py-2 px-3 text-xs focus:outline-none focus:border-gold-300 text-neutral-800"
                  />
                  <button
                    type="submit"
                    className="bg-neutral-900 text-gold-100 font-brand tracking-wider uppercase text-[10px] px-4 hover:bg-neutral-950 transition-colors pointer-events-auto cursor-pointer"
                  >
                    <Ticket className="w-3.5 h-3.5" />
                  </button>
                </div>
                {couponError && <p className="text-[10px] text-rose-500 mt-1.5">{couponError}</p>}
                {couponSuccess && <p className="text-[10px] text-emerald-600 mt-1.5 flex items-center font-semibold">✨ {couponSuccess}</p>}
              </form>
            </div>
          )}
        </div>

        {/* Drawer Footer Checkout Panel */}
        {cartItems.length > 0 && (
          <div className="p-5 border-t border-neutral-100 bg-luxury-cream shadow-inner space-y-4">
            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-neutral-500">
                <span>Items Subtotal:</span>
                <span className="font-medium text-neutral-800">${itemsSubtotal.toLocaleString()}</span>
              </div>
              {discountPercent > 0 && (
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>Luxury Code Discount ({discountPercent}%):</span>
                  <span>-${discountAmount.toLocaleString()}</span>
                </div>
              )}
              {packagingCost > 0 && (
                <div className="flex justify-between text-neutral-500">
                  <span>Velvet Box Box Upgrade:</span>
                  <span className="font-medium text-neutral-800">+${packagingCost.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-neutral-500 border-b border-neutral-200/50 pb-2">
                <span>Express Insured Shipping:</span>
                <span className="text-gold-600 font-semibold tracking-wider font-brand uppercase text-[10px]">Complimentary</span>
              </div>
              <div className="flex justify-between text-neutral-900 font-brand font-bold text-sm sm:text-base pt-1">
                <span>Total Assessment:</span>
                <span>${grandTotal.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={() => onStartCheckout(itemsSubtotal, discountAmount, packagingCost)}
              className="w-full bg-neutral-900 hover:bg-neutral-950 text-gold-100 font-brand tracking-[0.2em] py-4 uppercase text-xs flex items-center justify-center space-x-2 shadow-md transition-shadow cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-250 animate-pulse" />
              <span>Secure Checkout Delivery</span>
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
