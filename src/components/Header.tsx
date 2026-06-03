import React, { useState, useEffect } from "react";
import { Search, Heart, ShoppingBag, Sparkles, Menu, X } from "lucide-react";
import { motion } from "motion/react";

interface HeaderProps {
  wishlistCount: number;
  cartCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenConcierge: () => void;
  onScrollToProducts: () => void;
  onSearch: (term: string) => void;
}

const ANNOUNCEMENTS = [
  "Complimentary express worldwide shipping & bespoke leather boxes",
  "Engrave your legacy - free personalization for all eternity bands",
  "Certified conflict-free stones & 100% recycled 18k gold certificate of promise",
];

export default function Header({
  wishlistCount,
  cartCount,
  onOpenCart,
  onOpenWishlist,
  onOpenConcierge,
  onScrollToProducts,
  onSearch,
}: HeaderProps) {
  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchTerm);
    onScrollToProducts();
  };

  return (
    <header className="w-full relative z-40 bg-luxury-cream">
      {/* 1. Announcement Carousel Bar */}
      <div id="announcement-banner" className="w-full bg-luxury-charcoal text-[11px] text-gold-200 tracking-[0.16em] py-2 px-4 flex items-center justify-center font-brand border-b border-gold-900/10 transition-all duration-500 overflow-hidden">
        <motion.div
          key={announcementIndex}
          initial={{ opacity: 0, y: 7 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -7 }}
          transition={{ duration: 0.5 }}
          className="text-center font-medium uppercase"
        >
          {ANNOUNCEMENTS[announcementIndex]}
        </motion.div>
      </div>

      {/* 2. Main Premium Navigation */}
      <nav id="navbar" className={`w-full transition-all duration-300 border-b border-neutral-100 ${
        scrolled ? "fixed top-0 bg-white/95 backdrop-blur-md shadow-sm py-4" : "bg-luxury-cream py-6"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo Brand Title */}
          <div className="flex-1 flex items-center justify-start">
            <a href="/" className="group flex flex-col">
              <span className="font-brand text-lg sm:text-xl lg:text-2xl font-bold tracking-[0.25em] text-neutral-900 leading-none group-hover:text-gold-500 transition-colors">
                grabwhatyoulove
              </span>
              <span className="font-brand text-[8px] sm:text-[9px] tracking-[0.55em] text-gold-500 mt-1 uppercase">
                Fine Jewelry & Studio
              </span>
            </a>
          </div>

          {/* Desktop Search & Menu Links */}
          <div className="hidden lg:flex items-center space-x-8 text-xs font-medium tracking-[0.15em] uppercase text-neutral-600">
            <button onClick={onScrollToProducts} className="hover:text-gold-500 transition-colors pointer-events-auto cursor-pointer">
              Collections
            </button>
            <button 
              onClick={onOpenConcierge} 
              className="flex items-center space-x-1.5 text-gold-550 font-semibold group cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-500 animate-pulse group-hover:scale-110 transition-transform" />
              <span className="text-shimmer font-semibold">AI Stylist</span>
            </button>
          </div>

          <div className="hidden lg:flex flex-1 items-center justify-end space-x-6">
            {/* Elegant Search Container */}
            <form onSubmit={handleSearchSubmit} className="relative w-48">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search collection..."
                className="w-full bg-neutral-50/70 border border-neutral-200/80 rounded-full py-1.5 pl-3 pr-8 text-xs tracking-wider focus:outline-none focus:border-gold-300 focus:bg-white transition-all text-neutral-800"
              />
              <button type="submit" className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-gold-500 transition-colors">
                <Search className="w-3.5 h-3.5" />
              </button>
            </form>

            {/* Wishlist Button */}
            <button 
              onClick={onOpenWishlist}
              className="relative p-1.5 text-neutral-700 hover:text-gold-500 hover:scale-105 transition-all cursor-pointer"
              aria-label="Wishlist"
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gold-400 text-white font-sans text-[8px] font-bold rounded-full w-4.5 h-4.5 flex items-center justify-center animate-bounce">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button 
              onClick={onOpenCart}
              className="relative p-1.5 ml-2 text-neutral-700 hover:text-gold-500 hover:scale-105 transition-all cursor-pointer"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-neutral-900 text-white font-sans text-[8px] font-bold rounded-full w-4.5 h-4.5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex lg:hidden items-center space-x-3">
            <button
              onClick={onOpenConcierge}
              className="flex items-center space-x-1 p-1 bg-gold-50 border border-gold-200 rounded-full px-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-500" />
              <span className="text-[10px] font-medium tracking-wider text-gold-600 font-brand uppercase">AI</span>
            </button>

            <button onClick={onOpenWishlist} className="relative p-1 text-neutral-700">
              <Heart className="w-[18px] h-[18px]" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gold-450 text-white text-[8px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button onClick={onOpenCart} className="relative p-1 text-neutral-700">
              <ShoppingBag className="w-[18px] h-[18px]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-neutral-900 text-white text-[8px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-1 text-neutral-700">
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden absolute top-auto left-0 w-full bg-white border-b border-neutral-200 z-30"
        >
          <div className="px-4 py-6 space-y-4 text-sm font-medium uppercase tracking-widest text-neutral-700 bg-white">
            <button 
              onClick={() => {
                onScrollToProducts();
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2 hover:text-gold-500 border-b border-neutral-100"
            >
              The Collections
            </button>
            <button 
              onClick={() => {
                onOpenConcierge();
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2 hover:text-gold-500 border-b border-neutral-100 flex items-center space-x-2 text-gold-600"
            >
              <Sparkles className="w-4 h-4 text-gold-500" />
              <span>AI Styling Suite</span>
            </button>
            <div className="pt-2">
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search item..."
                  className="w-full bg-neutral-100 border border-neutral-200 rounded-lg py-2 pl-3 pr-10 text-xs focus:outline-none"
                />
                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400">
                  <Search className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
}
