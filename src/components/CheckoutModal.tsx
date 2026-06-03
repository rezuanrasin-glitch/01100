import React, { useState, useEffect } from "react";
import { X, CheckCircle, Gift, Truck, Printer, CreditCard, ShoppingBag, Sparkles } from "lucide-react";
import { CheckoutFormData } from "../types";
import { CartItem } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  subtotal: number;
  discount: number;
  packagingCost: number;
  onClearCart: () => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  subtotal,
  discount,
  packagingCost,
  onClearCart,
}: CheckoutModalProps) {
  if (!isOpen) return null;

  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Shipping Form, 2: Payment, 3: Completed Invoice
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");

  const [formData, setFormData] = useState<CheckoutFormData>({
    fullName: "",
    email: "",
    address: "",
    city: "",
    zipCode: "",
    packagingType: "signature",
    giftMessage: "",
  });

  useEffect(() => {
    // Populate defaults based on values
    setFormData((prev) => ({
      ...prev,
      packagingType: packagingCost > 0 ? "velvet" : "signature",
    }));
  }, [packagingCost]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    }
  };

  const handleCompleteOrder = () => {
    setLoading(true);
    // Simulate high-fidelity network transaction
    setTimeout(() => {
      setLoading(false);
      // Generate custom Order IDs matching luxury standard
      const randomId = "GWYL-7" + Math.floor(100000 + Math.random() * 900000);
      setOrderId(randomId);

      // Add exactly 3 business days for Express worldwide shipping
      const date = new Date();
      date.setDate(date.getDate() + 3);
      const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      setDeliveryDate(date.toLocaleDateString('en-US', options));
      
      setStep(3);
    }, 2000);
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  const grandTotal = subtotal - discount + packagingCost;

  return (
    <div id="checkout-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/70 backdrop-blur-xs overflow-y-auto">
      {/* Checkout Window Container */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 30 }}
        className="relative bg-white border border-gold-200/50 shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 flex flex-col text-left"
      >
        {/* Header Close Panel */}
        <button
          onClick={() => {
            if (step === 3) onClearCart();
            onClose();
          }}
          className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-900 border border-neutral-100 p-1.5 focus:outline-none cursor-pointer"
          aria-label="Close checkout"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Dynamic Stepper Bar (Hidden in receipt screen) */}
        {step < 3 && (
          <div className="flex items-center space-x-1.5 text-[9px] font-brand tracking-[0.25em] text-neutral-400 uppercase pb-6 border-b border-neutral-100 mb-6">
            <span className={step === 1 ? "text-neutral-950 font-bold" : "text-emerald-600"}>01 DELIVERY</span>
            <span>&bull;</span>
            <span className={step === 2 ? "text-neutral-950 font-bold" : ""}>02 SECURE VALUATION</span>
            <span>&bull;</span>
            <span className="opacity-40">03 GUARANTEE</span>
          </div>
        )}

        <AnimatePresence mode="wait">
          {loading ? (
            /* Immersive Loading Screen */
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-16 flex flex-col items-center justify-center text-center space-y-4"
            >
              <div className="relative flex items-center justify-center">
                <span className="animate-ping absolute inline-flex h-12 w-12 rounded-full bg-gold-200/40 opacity-75"></span>
                <span className="relative rounded-full bg-gold-50 p-4 border border-gold-305">
                  <Sparkles className="w-8 h-8 text-gold-500 animate-pulse" />
                </span>
              </div>
              <h3 className="font-brand text-sm font-semibold tracking-widest text-neutral-850 uppercase">Securing Your Craft Selection</h3>
              <p className="font-serif text-xs text-neutral-400 italic max-w-xs">
                Authorizing safe bank node handshake & packaging allocation certificates...
              </p>
            </motion.div>
          ) : step === 1 ? (
            /* Shipping Details Form */
            <motion.form key="step1" onSubmit={handleNextStep} className="space-y-5">
              <h3 className="font-brand text-base font-semibold tracking-wider text-neutral-900 uppercase">
                Artisan Shipment Entry
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-brand font-bold tracking-widest text-neutral-500 uppercase block">FullName</label>
                  <input
                    type="text"
                    required
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Evelyn Sinclair"
                    className="w-full bg-neutral-50/70 border border-neutral-200 py-2 px-3 text-xs focus:outline-none focus:border-gold-300 text-neutral-805"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-brand font-bold tracking-widest text-neutral-500 uppercase block">Email address</label>
                  <input
                    type="email"
                    required
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="evelyn@sinclair.com"
                    className="w-full bg-neutral-50/70 border border-neutral-200 py-2 px-3 text-xs focus:outline-none focus:border-gold-300 text-neutral-805"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-brand font-bold tracking-widest text-neutral-500 uppercase block">Secure Street Address</label>
                <input
                  type="text"
                  required
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="742 Evergreen Terrace"
                  className="w-full bg-neutral-50/70 border border-neutral-200 py-2 px-3 text-xs focus:outline-none focus:border-gold-300 text-neutral-805"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-brand font-bold tracking-widest text-neutral-500 uppercase block">City</label>
                  <input
                    type="text"
                    required
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="Springfield"
                    className="w-full bg-neutral-50/70 border border-neutral-200 py-2 px-3 text-xs focus:outline-none focus:border-gold-300 text-neutral-805"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-brand font-bold tracking-widest text-neutral-500 uppercase block">Zip / Postal Code</label>
                  <input
                    type="text"
                    required
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    placeholder="90210"
                    className="w-full bg-neutral-50/70 border border-neutral-200 py-2 px-3 text-xs focus:outline-none focus:border-gold-300 text-neutral-805"
                  />
                </div>
              </div>

              {/* Gift message input choice */}
              <div className="space-y-1 pt-2 border-t border-dotted border-neutral-200">
                <label className="text-[9px] font-brand font-bold tracking-widest text-neutral-500 uppercase block flex items-center">
                  <Gift className="w-3.5 h-3.5 mr-1 text-gold-550" />
                  <span>Complimentary Calligraphy card message (Optional)</span>
                </label>
                <textarea
                  name="giftMessage"
                  value={formData.giftMessage}
                  onChange={handleInputChange}
                  placeholder="Your words handwritten in black ink on woven cotton cards..."
                  className="w-full bg-neutral-50/70 border border-neutral-200 py-2 px-3 text-xs focus:outline-none focus:border-gold-300 text-neutral-805 h-16 resize-none"
                  maxLength={100}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-neutral-900 text-gold-100 font-brand tracking-[0.2em] py-3.5 uppercase text-xs hover:bg-neutral-950 cursor-pointer"
              >
                Proceed to Secure Valuation
              </button>
            </motion.form>
          ) : step === 2 ? (
            /* Secure Payment Step */
            <motion.div key="step2" className="space-y-5">
              <h3 className="font-brand text-base font-semibold tracking-wider text-neutral-900 uppercase">
                Secure Valuation Settlement
              </h3>

              {/* Order total card breakdown */}
              <div className="bg-neutral-50 p-4 border border-neutral-200 text-xs text-neutral-700 space-y-2">
                <div className="font-brand font-bold text-[10px] tracking-wider text-neutral-900 uppercase">Settlement specs</div>
                <div className="flex justify-between">
                  <span>Atelier Subtotal:</span>
                  <span className="font-medium text-neutral-900">${subtotal.toLocaleString()}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Discount Deductions:</span>
                    <span>-${discount.toLocaleString()}</span>
                  </div>
                )}
                {packagingCost > 0 && (
                  <div className="flex justify-between">
                    <span>Box Certificate Packaging:</span>
                    <span className="font-medium text-neutral-900">+${packagingCost}</span>
                  </div>
                )}
                <div className="flex justify-between text-neutral-900 font-bold border-t border-neutral-200/80 pt-2 text-sm">
                  <span>Final Amount Charged:</span>
                  <span>${grandTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Simulated Card input block */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-brand font-bold tracking-widest text-neutral-500 uppercase block">Card Number</label>
                  <div className="relative">
                    <input
                      type="text"
                      disabled
                      placeholder="•••• •••• •••• 2026 (Secured - Demo Simulation)"
                      className="w-full bg-neutral-100 border border-neutral-200 py-2.5 pl-9 pr-3 text-xs focus:outline-none text-neutral-500 cursor-not-allowed"
                    />
                    <CreditCard className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-brand font-bold tracking-widest text-neutral-500 uppercase block">Valid Thru</label>
                    <input
                      type="text"
                      disabled
                      placeholder="12/29"
                      className="w-full bg-neutral-100 border border-neutral-200 py-2 px-3 text-xs focus:outline-none text-neutral-500 cursor-not-allowed"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-brand font-bold tracking-widest text-neutral-500 uppercase block">CVV</label>
                    <input
                      type="text"
                      disabled
                      placeholder="•••"
                      className="w-full bg-neutral-100 border border-neutral-200 py-2 px-3 text-xs focus:outline-none text-neutral-500 cursor-not-allowed"
                    />
                  </div>
                </div>
              </div>

              {/* Risk details */}
              <div className="p-3 bg-emerald-50 text-emerald-800 text-[10px] sm:text-xs font-sans tracking-wide">
                This is a secure high-end simulation. No real money or payment coordinates are requested. Click complete below to safely complete your demo order.
              </div>

              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="border border-neutral-205 text-neutral-600 hover:text-neutral-900 hover:border-neutral-400 py-3.5 px-4 font-brand tracking-wider text-[10px] uppercase cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleCompleteOrder}
                  className="flex-1 bg-gold-500 hover:bg-gold-600 text-white font-brand tracking-[0.2em] py-3.5 uppercase text-xs flex items-center justify-center space-x-2 shadow-md cursor-pointer"
                >
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Confirm Secured purchase</span>
                </button>
              </div>
            </motion.div>
          ) : (
            /* Immersive Reciept Invoice (Step 3) */
            <motion.div key="step3" className="space-y-6 printable-receipt">
              <div className="text-center py-4 border-b border-neutral-100">
                <div className="inline-flex p-3 bg-emerald-50 rounded-full border border-emerald-250 text-emerald-600 mb-3 animate-bounce">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="font-brand text-lg font-bold tracking-widest text-neutral-900 uppercase">
                  Legacy Purchase Confirmed
                </h3>
                <p className="font-serif text-xs text-neutral-400 italic mt-1.5">
                  Your certified jewelry has been reserved and sent to preparation.
                </p>
              </div>

              {/* Order reference and date columns */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-[9px] font-brand tracking-wider text-neutral-400 uppercase">Settlement Order Ref</span>
                  <p className="font-mono font-bold text-neutral-805 text-sm mt-0.5">{orderId}</p>
                </div>
                <div className="text-right">
                  <span className="text-[9px] font-brand tracking-wider text-neutral-400 uppercase">Insured Deliver Timeline</span>
                  <p className="font-sans font-bold text-neutral-805 text-xs mt-0.5">{deliveryDate}</p>
                </div>
              </div>

              {/* Customer information details */}
              <div className="bg-neutral-50 p-4 border border-neutral-150 rounded-none text-xs space-y-1.5">
                <div className="font-brand font-bold text-[9px] tracking-widest text-neutral-400 uppercase mb-1">Shipping Destination</div>
                <div><strong>Recipient</strong>: {formData.fullName}</div>
                <div><strong>Delivery Address</strong>: {formData.address}, {formData.city}, {formData.zipCode}</div>
                <div><strong>Contact Email</strong>: {formData.email}</div>
                
                {formData.giftMessage && (
                  <div className="mt-3 p-2 bg-amber-50/60 border border-amber-200/40 italic text-gold-800 text-[11px] leading-relaxed">
                    <strong>Calligraphy Engraved Card:</strong> &ldquo;{formData.giftMessage}&rdquo;
                  </div>
                )}
              </div>

              {/* Item listings in Receipt */}
              <div className="space-y-2 border-t border-neutral-100 pt-4">
                <span className="text-[9px] font-brand tracking-widest text-neutral-400 uppercase block">Allocated Jewelries</span>
                {cartItems.map((item) => {
                  const pPrice = item.product.price + (
                    item.selectedMaterial === "Platinum" ? 350 :
                    item.selectedMaterial === "White Gold" ? 50 :
                    item.selectedMaterial === "Sterling Silver" ? -150 : 0
                  );
                  return (
                    <div key={item.cartId} className="flex justify-between items-center text-xs text-stone-750 font-serif italic py-1.5 border-b border-dashed border-neutral-100">
                      <div>
                        <strong className="font-sans font-medium text-neutral-900 not-italic">{item.product.title}</strong>
                        <span className="block font-sans text-[10px] text-neutral-400 not-italic mt-0.5">
                          {item.selectedMaterial} / Sizing {item.selectedSize} {item.quantity > 1 && `(x${item.quantity})`}
                        </span>
                      </div>
                      <span className="font-sans font-bold text-neutral-800">${(pPrice * item.quantity).toLocaleString()}</span>
                    </div>
                  );
                })}
              </div>

              {/* Payment ledger */}
              <div className="text-xs space-y-1 border-t border-neutral-100 pt-4 max-w-sm ml-auto">
                <div className="flex justify-between text-neutral-500">
                  <span>Atelier Subtotal:</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Discount Deductions:</span>
                    <span>-${discount.toLocaleString()}</span>
                  </div>
                )}
                {packagingCost > 0 && (
                  <div className="flex justify-between text-neutral-500">
                    <span>Velvet Box Box Upgrade:</span>
                    <span>+${packagingCost}</span>
                  </div>
                )}
                <div className="flex justify-between text-neutral-900 font-brand font-bold text-[13px] border-t border-neutral-200 pt-1.5">
                  <span>Settled Total:</span>
                  <span>${grandTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Footer controls printer */}
              <div className="flex space-x-3 pt-4 border-t border-neutral-105 no-print">
                <button
                  onClick={handlePrintReceipt}
                  className="flex-1 bg-white hover:bg-neutral-50 text-neutral-800 border border-neutral-250 py-3 text-xs font-brand tracking-widest uppercase flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-neutral-550" />
                  <span>Print Receipt</span>
                </button>
                <button
                  onClick={() => {
                    onClearCart();
                    onClose();
                  }}
                  className="flex-1 bg-neutral-950 text-gold-100 hover:bg-neutral-900 py-3 text-xs font-brand tracking-widest uppercase flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-gold-200" />
                  <span>Complete & Return</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
