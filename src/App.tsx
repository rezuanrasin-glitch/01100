import React, { useState, useEffect } from "react";
import { Heart, Sparkles, Filter, Archive, CheckCircle, ArrowRight, ArrowUp, Instagram, HelpCircle, Star, X } from "lucide-react";
import { PRODUCTS, STORIES, JewelryProduct } from "./data";
import { CartItem, ChatMessage } from "./types";
import { motion, AnimatePresence } from "motion/react";

// Subcomponents imports
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import ProductQuickViewModal from "./components/ProductQuickViewModal";
import CartDrawer from "./components/CartDrawer";
import CheckoutModal from "./components/CheckoutModal";
import AISmartConcierge from "./components/AISmartConcierge";

export default function App() {
  const [products, setProducts] = useState<JewelryProduct[]>(PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<JewelryProduct | null>(null);

  // Filters State
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'Rings' | 'Necklaces' | 'Bracelets' | 'Earrings'>('all');
  const [collectionFilter, setCollectionFilter] = useState<'all' | 'Luminance' | 'Modernist' | 'Ethereal' | 'Baroque'>('all');
  const [metalFilter, setMetalFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [searchQuery, setSearchQuery] = useState("");

  // Drawers & Modals toggles
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [conciergeOpen, setConciergeOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // Valuation details
  const [checkoutConfig, setCheckoutConfig] = useState({
    subtotal: 0,
    discount: 0,
    packagingCost: 0
  });

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Scroll visibility
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 1. ADD TO CART HANDLER
  const handleAddToCart = (
    product: JewelryProduct,
    material: string,
    size: string,
    engraving: string,
    adjustedPrice: number
  ) => {
    // Generate distinct composite cart id representing specific selection configurations
    const cartId = `${product.id}-${material.toLowerCase().replace(/\s+/g, "-")}-${size.toLowerCase().replace(/\s+/g, "-")}-${engraving ? engraving.slice(0, 5) : "none"}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartId === cartId);
      if (existing) {
        return prev.map((item) =>
          item.cartId === cartId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          cartId,
          product,
          selectedMaterial: material,
          selectedSize: size,
          customEngraving: engraving,
          quantity: 1,
        },
      ];
    });

    // Automatically slide open the shopping cart drawer to show user feedback immediately
    setCartOpen(true);
  };

  // 2. QUICK BULK ADD FROM CARD OVERLAYS
  const handleQuickAdd = (product: JewelryProduct, material: string) => {
    const defaultSize = product.category === "Rings" ? "7" : product.category === "Necklaces" ? "18 inches" : "7.25 inches";
    handleAddToCart(product, material, defaultSize, "", product.price);
  };

  // 3. CART REMOVE & QUANTITY MANAGER
  const handleUpdateQuantity = (cartId: string, qty: number) => {
    setCart((prev) => prev.map((item) => (item.cartId === cartId ? { ...item, quantity: qty } : item)));
  };

  const handleRemoveCartItem = (cartId: string) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // 4. WISHLIST PIN MANAGER
  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleRemoveWishlistItem = (productId: string) => {
    setWishlist((prev) => prev.filter((id) => id !== productId));
  };

  // 5. BEGIN CHECKOUT HANDLER
  const handleStartCheckout = (subtotal: number, discount: number, packagingCost: number) => {
    setCheckoutConfig({ subtotal, discount, packagingCost });
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  // 6. FILTERING LOGIC
  const filteredProducts = products.filter((p) => {
    // Search query matches title, collection, description
    const textToSearch = `${p.title} ${p.collection} ${p.description} ${p.category}`.toLowerCase();
    const matchesSearch = textToSearch.includes(searchQuery.toLowerCase());

    // Category Filter match
    const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter;

    // Collection Filter match
    const matchesCollection = collectionFilter === 'all' || p.collection === collectionFilter;

    // Precious metal availability filter match
    const matchesMetal = metalFilter === 'all' || p.materials.includes(metalFilter);

    return matchesSearch && matchesCategory && matchesCollection && matchesMetal;
  });

  // SORTING LOGIC
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return a.featured === b.featured ? 0 : a.featured ? -1 : 1; // Default featured sort
  });

  // Segmented categorization arrays for separate category display sections
  const ringsProducts = sortedProducts.filter((p) => p.category === "Rings");
  const banglesProducts = sortedProducts.filter((p) => p.category === "Bracelets");
  const necklacesProducts = sortedProducts.filter((p) => p.category === "Necklaces");
  const earringsProducts = sortedProducts.filter((p) => p.category === "Earrings");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSubscribed(true);
      setNewsletterEmail("");
    }
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-luxury-cream text-neutral-800 flex flex-col font-sans antialiased select-none">
      
      {/* 1. Header Navigation Wrapper */}
      <Header
        wishlistCount={wishlist.length}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenConcierge={() => setConciergeOpen(true)}
        onScrollToProducts={() => handleScrollToSection("catalog-section")}
        onSearch={(term) => setSearchQuery(term)}
      />

      {/* 2. Cinematic Hero Narrative */}
      <Hero
        onScrollToProducts={() => handleScrollToSection("catalog-section")}
        onOpenConcierge={() => setConciergeOpen(true)}
      />

      {/* 3. Curator's Showcase Bento Grid */}
      <section id="curator-showcase" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-[10px] font-brand tracking-[0.25em] text-gold-600 font-semibold uppercase">The Edit Map</span>
          <h2 className="font-brand text-2xl sm:text-3xl font-normal text-neutral-905 mt-2">Bespoke Jewelry Archetypes</h2>
          <p className="font-serif text-sm text-neutral-400 italic mt-1.5 leading-snug">
            Choose a visual archetype below to calibrate your active catalog.
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Ring Box */}
          <div 
            onClick={() => {
              setCategoryFilter("Rings");
              handleScrollToSection("catalog-section");
            }}
            className="group relative h-64 overflow-hidden border border-neutral-150 shadow-xs cursor-pointer zoom-trigger"
          >
            <div className="absolute inset-0 bg-neutral-950/20 group-hover:bg-neutral-950/40 transition-colors z-10" />
            <img 
              src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=600" 
              alt="Artisan Rings" 
              className="w-full h-full object-cover transition-transform duration-700" 
            />
            <div className="absolute bottom-5 left-5 z-20 text-left">
              <span className="font-brand text-[9px] tracking-[0.25em] text-gold-200 uppercase">01 // Sculpture</span>
              <h3 className="font-brand text-base font-bold text-white tracking-wider mt-1">Solitaire Rings</h3>
            </div>
          </div>

          {/* Necklace Box */}
          <div 
            onClick={() => {
              setCategoryFilter("Necklaces");
              handleScrollToSection("catalog-section");
            }}
            className="group relative h-64 overflow-hidden border border-neutral-150 shadow-xs cursor-pointer zoom-trigger"
          >
            <div className="absolute inset-0 bg-neutral-950/20 group-hover:bg-neutral-950/40 transition-colors z-10" />
            <img 
              src="https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&q=80&w=600" 
              alt="Bespoke Necklaces" 
              className="w-full h-full object-cover transition-transform duration-700" 
            />
            <div className="absolute bottom-5 left-5 z-20 text-left">
              <span className="font-brand text-[9px] tracking-[0.25em] text-gold-200 uppercase">02 // Linear</span>
              <h3 className="font-brand text-base font-bold text-white tracking-wider mt-1">Tennis Collars</h3>
            </div>
          </div>

          {/* Earrings Box */}
          <div 
            onClick={() => {
              setCategoryFilter("Earrings");
              handleScrollToSection("catalog-section");
            }}
            className="group relative h-64 overflow-hidden border border-neutral-150 shadow-xs cursor-pointer zoom-trigger"
          >
            <div className="absolute inset-0 bg-neutral-950/20 group-hover:bg-neutral-950/40 transition-colors z-10" />
            <img 
              src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600" 
              alt="Pearl Drops Earrings" 
              className="w-full h-full object-cover transition-transform duration-700" 
            />
            <div className="absolute bottom-5 left-5 z-20 text-left">
              <span className="font-brand text-[9px] tracking-[0.25em] text-gold-200 uppercase">03 // Organic</span>
              <h3 className="font-brand text-base font-bold text-white tracking-wider mt-1">Pearl Threaders</h3>
            </div>
          </div>

          {/* Bracelets Box */}
          <div 
            onClick={() => {
              setCategoryFilter("Bracelets");
              handleScrollToSection("catalog-section");
            }}
            className="group relative h-64 overflow-hidden border border-neutral-150 shadow-xs cursor-pointer zoom-trigger"
          >
            <div className="absolute inset-0 bg-neutral-950/20 group-hover:bg-neutral-950/40 transition-colors z-10" />
            <img 
              src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600" 
              alt="Architectural Bracelets" 
              className="w-full h-full object-cover transition-transform duration-700" 
            />
            <div className="absolute bottom-5 left-5 z-20 text-left">
              <span className="font-brand text-[9px] tracking-[0.25em] text-gold-200 uppercase">04 // Structural</span>
              <h3 className="font-brand text-base font-bold text-white tracking-wider mt-1">Cushion Links</h3>
            </div>
          </div>

        </div>
      </section>

      {/* 4. The Interactive Jewelry Catalog Section */}
      <section id="catalog-section" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-neutral-150">
        
        {/* Filtering Ribbons Controls Panel */}
        <div className="flex flex-col space-y-6 lg:space-y-0 lg:flex-row lg:items-center lg:justify-between border-b border-neutral-200 pb-8 mb-10">
          
          {/* Active Title */}
          <div className="text-left">
            <h3 className="font-brand text-xl font-semibold tracking-wider text-neutral-900 uppercase">The Active Catalog</h3>
            <p className="font-serif text-xs text-neutral-400 italic">
              Showing {sortedProducts.length} certified masterpieces
            </p>
          </div>

          {/* Filters Interface Grid */}
          <div className="grid grid-cols-2 sm:flex sm:items-center gap-4 text-xs">
            
            {/* Category Ribbon Dropdown */}
            <div className="flex flex-col items-start space-y-1 text-left">
              <span className="text-[8px] font-brand tracking-widest text-neutral-400 uppercase">Category</span>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as any)}
                className="bg-white border border-neutral-250 py-1.5 px-3 min-w-[120px] focus:outline-none focus:border-gold-300 font-brand text-[10px] tracking-wider uppercase text-neutral-700"
              >
                <option value="all">All Jewelry</option>
                <option value="Rings">Rings</option>
                <option value="Necklaces">Necklaces</option>
                <option value="Earrings">Earrings</option>
                <option value="Bracelets">Bangles &amp; Bracelets</option>
              </select>
            </div>

            {/* Collection Ribbon Dropdown */}
            <div className="flex flex-col items-start space-y-1 text-left">
              <span className="text-[8px] font-brand tracking-widest text-neutral-400 uppercase">Collection</span>
              <select
                value={collectionFilter}
                onChange={(e) => setCollectionFilter(e.target.value as any)}
                className="bg-white border border-neutral-250 py-1.5 px-3 min-w-[125px] focus:outline-none focus:border-gold-300 font-brand text-[10px] tracking-wider uppercase text-neutral-700"
              >
                <option value="all">All Houses</option>
                <option value="Luminance">Luminance</option>
                <option value="Modernist">Modernist</option>
                <option value="Ethereal">Ethereal</option>
                <option value="Baroque">Baroque</option>
              </select>
            </div>

            {/* Metal filter */}
            <div className="flex flex-col items-start space-y-1 text-left">
              <span className="text-[8px] font-brand tracking-widest text-neutral-400 uppercase">Metal Base</span>
              <select
                value={metalFilter}
                onChange={(e) => setMetalFilter(e.target.value)}
                className="bg-white border border-neutral-250 py-1.5 px-3 min-w-[120px] focus:outline-none focus:border-gold-300 font-brand text-[10px] tracking-wider uppercase text-neutral-700"
              >
                <option value="all">Any Metal</option>
                <option value="Yellow Gold">Yellow Gold</option>
                <option value="White Gold">White Gold</option>
                <option value="Rose Gold">Rose Gold</option>
                <option value="Platinum">Solid Platinum</option>
              </select>
            </div>

            {/* Price Sort */}
            <div className="flex flex-col items-start space-y-1 text-left">
              <span className="text-[8px] font-brand tracking-widest text-neutral-400 uppercase">Sequence By</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-white border border-neutral-255 py-1.5 px-3 min-w-[120px] focus:outline-none focus:border-gold-300 font-brand text-[10px] tracking-wider uppercase text-neutral-700"
              >
                <option value="featured">House Favs</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Guest Rating</option>
              </select>
            </div>

          </div>
        </div>

        {/* Clear filters badge indicator */}
        {(categoryFilter !== 'all' || collectionFilter !== 'all' || metalFilter !== 'all' || searchQuery !== "") && (
          <div className="flex items-center space-x-2.5 mb-8 text-xs justify-start">
            <span className="text-neutral-400">Applied filters:</span>
            {categoryFilter !== 'all' && (
              <span className="bg-stone-50 border border-neutral-200 rounded-full px-2.5 py-1 flex items-center space-x-1">
                <span>{categoryFilter}</span>
                <button onClick={() => setCategoryFilter('all')} className="hover:text-rose-505 cursor-pointer ml-1">&bull;</button>
              </span>
            )}
            {collectionFilter !== 'all' && (
              <span className="bg-stone-50 border border-neutral-200 rounded-full px-2.5 py-1 flex items-center space-x-1">
                <span>{collectionFilter} Collection</span>
                <button onClick={() => setCollectionFilter('all')} className="hover:text-rose-505 cursor-pointer ml-1">&bull;</button>
              </span>
            )}
            {metalFilter !== 'all' && (
              <span className="bg-stone-50 border border-neutral-200 rounded-full px-2.5 py-1 flex items-center space-x-1">
                <span>{metalFilter}</span>
                <button onClick={() => setMetalFilter('all')} className="hover:text-rose-505 cursor-pointer ml-1">&bull;</button>
              </span>
            )}
            {searchQuery !== "" && (
              <span className="bg-stone-50 border border-neutral-200 rounded-full px-2.5 py-1 flex items-center space-x-1">
                <span>&ldquo;{searchQuery}&rdquo;</span>
                <button onClick={() => setSearchQuery("")} className="hover:text-rose-550 cursor-pointer ml-1">&bull;</button>
              </span>
            )}
            <button 
              onClick={() => {
                setCategoryFilter('all');
                setCollectionFilter('all');
                setMetalFilter('all');
                setSearchQuery("");
              }}
              className="text-stone-450 hover:text-neutral-900 underline text-[11px] font-medium pl-2 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Product listing categorized sections */}
        {sortedProducts.length === 0 ? (
          <div className="py-24 text-center border border-dashed border-rose-200 bg-white space-y-3">
            <Archive className="w-10 h-10 text-rose-300 mx-auto" />
            <h4 className="font-brand text-xs font-bold tracking-widest text-neutral-805 uppercase">No Models Matched</h4>
            <p className="font-serif text-xs text-neutral-400 italic max-w-sm mx-auto">
              Our atelier collections did not return configuration matches. Modify filters or consult our Curator using the AI Stylist.
            </p>
          </div>
        ) : categoryFilter !== 'all' ? (
          // Single category/filtered results view
          <div className="space-y-6">
            <div className="flex items-center space-x-2 text-xs text-gold-600 uppercase font-brand tracking-widest mb-4">
              <span>Selected Segment: {categoryFilter === 'Bracelets' ? 'Bangles & Bracelets' : categoryFilter}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {sortedProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onQuickView={(prod) => setSelectedProduct(prod)}
                  onToggleWishlist={handleToggleWishlist}
                  isWishlisted={wishlist.includes(p.id)}
                  onQuickAdd={handleQuickAdd}
                />
              ))}
            </div>
          </div>
        ) : (
          // Separated Sections for Rings, Bangles (Bracelets), Necklaces, earrings
          <div className="space-y-20">
            
            {/* RINGS SECTION */}
            {ringsProducts.length > 0 && (
              <div id="rings-section" className="space-y-6 text-left">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-rose-100 pb-3">
                  <div>
                    <span className="text-[10px] font-brand tracking-[0.2em] text-gold-600 uppercase font-semibold">Atelier Section I</span>
                    <h3 className="font-brand text-lg font-bold text-neutral-900 tracking-wider">Sculptural Rings</h3>
                    <p className="font-serif text-xs text-neutral-400 italic mt-1">Multi-faceted solitaires, stacks, and infinity rose bands.</p>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-400 self-start sm:self-center mt-1 sm:mt-0">{ringsProducts.length} certified masterpieces</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {ringsProducts.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      onQuickView={(prod) => setSelectedProduct(prod)}
                      onToggleWishlist={handleToggleWishlist}
                      isWishlisted={wishlist.includes(p.id)}
                      onQuickAdd={handleQuickAdd}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* BANGLES & BRACELETS SECTION */}
            {banglesProducts.length > 0 && (
              <div id="bangles-section" className="space-y-6 text-left">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-rose-100 pb-3">
                  <div>
                    <span className="text-[10px] font-brand tracking-[0.2em] text-gold-600 uppercase font-semibold">Atelier Section II</span>
                    <h3 className="font-brand text-lg font-bold text-neutral-900 tracking-wider">Premium Bangles &amp; Bracelets</h3>
                    <p className="font-serif text-xs text-neutral-400 italic mt-1">Hand-engraved floral bands, cushion links, and high-fashion cuffs.</p>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-400 self-start sm:self-center mt-1 sm:mt-0">{banglesProducts.length} certified masterpieces</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {banglesProducts.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      onQuickView={(prod) => setSelectedProduct(prod)}
                      onToggleWishlist={handleToggleWishlist}
                      isWishlisted={wishlist.includes(p.id)}
                      onQuickAdd={handleQuickAdd}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* NECKLACES SECTION */}
            {necklacesProducts.length > 0 && (
              <div id="necklaces-section" className="space-y-6 text-left">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-rose-100 pb-3">
                  <div>
                    <span className="text-[10px] font-brand tracking-[0.2em] text-gold-600 uppercase font-semibold">Atelier Section III</span>
                    <h3 className="font-brand text-lg font-bold text-neutral-900 tracking-wider">Collars &amp; Fine Necklaces</h3>
                    <p className="font-serif text-xs text-neutral-400 italic mt-1">Low profile tennis collars, bezel-set drops, and solid twist chains.</p>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-400 self-start sm:self-center mt-1 sm:mt-0">{necklacesProducts.length} certified masterpieces</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {necklacesProducts.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      onQuickView={(prod) => setSelectedProduct(prod)}
                      onToggleWishlist={handleToggleWishlist}
                      isWishlisted={wishlist.includes(p.id)}
                      onQuickAdd={handleQuickAdd}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* EARRINGS SECTION */}
            {earringsProducts.length > 0 && (
              <div id="earrings-section" className="space-y-6 text-left">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-rose-100 pb-3">
                  <div>
                    <span className="text-[10px] font-brand tracking-[0.2em] text-gold-600 uppercase font-semibold">Atelier Section IV</span>
                    <h3 className="font-brand text-lg font-bold text-neutral-900 tracking-wider">Earrings &amp; Organics</h3>
                    <p className="font-serif text-xs text-neutral-400 italic mt-1">Swaying freshwater baroque pearl threaders and hand-curved diamond stars.</p>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-400 self-start sm:self-center mt-1 sm:mt-0">{earringsProducts.length} certified masterpieces</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {earringsProducts.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      onQuickView={(prod) => setSelectedProduct(prod)}
                      onToggleWishlist={handleToggleWishlist}
                      isWishlisted={wishlist.includes(p.id)}
                      onQuickAdd={handleQuickAdd}
                    />
                  ))}
                </div>
              </div>
            )}

          </div>
        )}
      </section>

      {/* 5. Editorial Story Segment: Ethics, Sustainable Recycled Gold, and Calibrations */}
      <section id="story-section" className="bg-luxury-cream border-t border-neutral-150 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-[10px] font-brand tracking-[0.25em] text-gold-600 font-semibold uppercase">The House Standard</span>
            <h2 className="font-brand text-2xl sm:text-3xl font-normal text-neutral-905 mt-2">Sustainable Radiant Engineering</h2>
            <p className="font-serif text-sm text-neutral-400 italic mt-1.5 leading-snug">
              Every detail verified by our carbon zero labs in continuous promise.
            </p>
          </div>

          <div className="space-y-16">
            {STORIES.map((story, index) => (
              <div 
                key={story.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Column Text info */}
                <div className={`lg:col-span-6 space-y-5 text-left ${index % 2 === 1 ? "lg:order-2" : "lg:order-1"}`}>
                  <h3 className="font-brand text-lg sm:text-xl font-bold tracking-wide text-neutral-850">
                    {story.title}
                  </h3>
                  <p className="font-brand text-shimmer text-xs tracking-[0.15em] font-semibold uppercase leading-none">
                    {story.subtitle}
                  </p>
                  <p className="font-serif text-sm leading-relaxed text-neutral-500 font-light">
                    {story.content}
                  </p>
                  <button 
                    onClick={() => setConciergeOpen(true)}
                    className="inline-flex items-center space-x-1.5 text-[10px] font-brand tracking-[0.25em] uppercase text-neutral-850 hover:text-gold-550 border-b border-neutral-300 hover:border-gold-500 pb-0.5 cursor-pointer font-medium"
                  >
                    <span>Request atelier details</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                {/* Column Photo decoration */}
                <div className={`lg:col-span-6 relative aspect-video sm:aspect-auto sm:h-80 overflow-hidden border border-neutral-150 shadow-sm ${index % 2 === 1 ? "lg:order-1" : "lg:order-2"}`}>
                  <img 
                    src={story.image} 
                    alt={story.title} 
                    className="w-full h-full object-cover grayscale-24 hover:grayscale-0 transition-transform duration-700 hover:scale-[102%]" 
                  />
                  <div className="absolute inset-0 bg-neutral-900/5 hover:bg-transparent transition-colors pointer-events-none" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. Footer Newsletter Sign Up & Warranty details */}
      <footer id="footer-section" className="bg-neutral-900 border-t border-gold-900/10 text-neutral-400 text-xs mt-auto relative z-15">
        
        {/* Newsletter Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-white/5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
            
            <div className="lg:col-span-7 space-y-2.5">
              <h3 className="font-brand text-gold-200 text-sm tracking-[0.2em] uppercase font-bold">The Curation Archive</h3>
              <p className="font-serif italic text-xs text-neutral-400">
                Register to receive private viewing invitations, bespoke collections releases, and gold circle styling news.
              </p>
            </div>

            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                {newsletterSubscribed ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center space-x-2 text-emerald-400 font-sans text-xs"
                  >
                    <CheckCircle className="w-4 h-4 shrink-0" />
                    <span>Welcome to the circle. Certificate access sent to your inbox.</span>
                  </motion.div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="flex">
                    <input
                      type="email"
                      required
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Enter private email address..."
                      className="flex-1 bg-white/5 border border-white/10 py-2 px-3 text-xs focus:outline-none focus:border-gold-400 focus:bg-white/10 text-stone-100"
                    />
                    <button
                      type="submit"
                      className="bg-gold-500 hover:bg-gold-600 text-white font-brand tracking-[0.15em] uppercase text-[10px] px-6 cursor-pointer"
                    >
                      Join
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>

        {/* Global Coordinates Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-left">
          
          <div className="space-y-4">
            <h4 className="font-brand text-[10px] tracking-[0.25em] text-white uppercase font-semibold">grabwhatyoulove</h4>
            <p className="font-serif italic text-[11px] text-neutral-400 leading-relaxed">
              Timeless pieces manually engineered inside our aerospace metal studios. Sustainable, trace-certified, weightless on the skin.
            </p>
            <div className="flex items-center space-x-3 text-stone-400">
              <a href="#" className="hover:text-gold-200 transition-colors"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="hover:text-gold-200 transition-colors"><HelpCircle className="w-4 h-4" /></a>
            </div>
          </div>

          <div>
            <h4 className="font-brand text-[10px] tracking-[0.25em] text-white uppercase font-semibold mb-4 text-shimmer">Atelier Curation</h4>
            <ul className="space-y-2 text-[11px]">
              <li><button onClick={() => { setCategoryFilter('Rings'); handleScrollToSection('catalog-section'); }} className="hover:text-gold-250 cursor-pointer">Solitaire Rings</button></li>
              <li><button onClick={() => { setCategoryFilter('Necklaces'); handleScrollToSection('catalog-section'); }} className="hover:text-gold-250 cursor-pointer">Tennis Collars</button></li>
              <li><button onClick={() => { setCategoryFilter('Earrings'); handleScrollToSection('catalog-section'); }} className="hover:text-gold-250 cursor-pointer">Pearl drops</button></li>
              <li><button onClick={() => { setCategoryFilter('Bracelets'); handleScrollToSection('catalog-section'); }} className="hover:text-gold-250 cursor-pointer">Cushion Links</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-brand text-[10px] tracking-[0.25em] text-white uppercase font-semibold mb-4">Promises Checked</h4>
            <ul className="space-y-2 text-[11px]">
              <li><a href="#story-craft" onClick={(e) => { e.preventDefault(); handleScrollToSection('story-section'); }} className="hover:text-gold-250">Architectural Precision</a></li>
              <li><a href="#story-origin" onClick={(e) => { e.preventDefault(); handleScrollToSection('story-section'); }} className="hover:text-gold-250">Ethical Legacies</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); alert("Shipping Notice: Every purchase arrives wrapped inside a custom continuous gold-seal leather chest with certified trace documents."); }} className="hover:text-gold-200">Express Delivery terms</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); alert("Lifetime Warranty: Grab What You Love promises complimentary luxury polishing, refurbishing, and stone calibration once per year."); }} className="hover:text-gold-200">Refurbish Life Guarantee</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-brand text-[10px] tracking-[0.25em] text-white uppercase font-semibold mb-4">Concierge Desk</h4>
            <p className="font-serif italic text-[11px] leading-relaxed">
              Speak directly with our Chief Curator on chat. Click the "Consult AI Stylist" bar in navigation to coordinates.
            </p>
            <button 
              onClick={() => setConciergeOpen(true)}
              className="mt-3.5 bg-white/5 hover:bg-white/10 border border-white/10 py-1.5 px-4 text-[9px] font-brand tracking-widest uppercase text-gold-200 rounded-none cursor-pointer block"
            >
              Consult Curator
            </button>
          </div>

        </div>

        {/* Brand Copyright Bar */}
        <div className="bg-neutral-950 text-neutral-500 text-[10px] py-4 border-t border-white/5 px-4 text-center">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-left">
            <div>
              &copy; {new Date().getFullYear()} grabwhatyoulove Fine Jewelry & Studio. All mock designs reserved.
            </div>
            <div className="font-mono text-[9px] tracking-widest text-shimmer">
              SECURED WITH TLS CERTIFICATION
            </div>
          </div>
        </div>
      </footer>

      {/* 7. SCROLL TO TOP FLOATER BUTTON */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 z-30 p-3 bg-neutral-900 border border-white/10 text-gold-200 shadow-md hover:bg-neutral-950 pointer-events-auto cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* MODALS AND DRAWERS RENDERING COMPONENT INJECTION */}
      <AnimatePresence>
        {/* Product Configurator Quick View Modal */}
        {selectedProduct && (
          <ProductQuickViewModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={handleAddToCart}
            isWishlisted={wishlist.includes(selectedProduct.id)}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {/* E-commerce shopping Drawer */}
        {cartOpen && (
          <CartDrawer
            isOpen={cartOpen}
            onClose={() => setCartOpen(false)}
            cartItems={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveCartItem}
            onStartCheckout={handleStartCheckout}
          />
        )}

        {/* multi-stepper Checkout Flow controller */}
        {checkoutOpen && (
          <CheckoutModal
            isOpen={checkoutOpen}
            onClose={() => setCheckoutOpen(false)}
            cartItems={cart}
            subtotal={checkoutConfig.subtotal}
            discount={checkoutConfig.discount}
            packagingCost={checkoutConfig.packagingCost}
            onClearCart={handleClearCart}
          />
        )}

        {/* AI smart styling advisor cabinet panel */}
        {conciergeOpen && (
          <AISmartConcierge
            isOpen={conciergeOpen}
            onClose={() => setConciergeOpen(false)}
            onQuickView={(p) => setSelectedProduct(p)}
          />
        )}

        {/* Wishlist loved list Drawer Pop-over */}
        {wishlistOpen && (
          <div className="fixed inset-0 z-50 flex justify-end bg-neutral-950/50 backdrop-blur-xs">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              className="w-full max-w-sm bg-white h-screen shadow-2xl flex flex-col justify-between border-l border-gold-200/20 text-left"
            >
              <div className="p-5 border-b border-neutral-100 flex items-center justify-between bg-luxury-cream">
                <h2 className="font-brand text-xs font-semibold tracking-[0.2em] text-neutral-900 uppercase">Loved List Items</h2>
                <button onClick={() => setWishlistOpen(false)} className="text-neutral-400 hover:text-neutral-900 border border-neutral-100 p-1.5 focus:outline-none cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {wishlist.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center space-y-3.5 text-center">
                    <Heart className="w-6 h-6 text-neutral-300" />
                    <p className="font-serif text-xs text-neutral-400 italic">No favorited coordinates saved yet.</p>
                  </div>
                ) : (
                  PRODUCTS.filter((prod) => wishlist.includes(prod.id)).map((item) => (
                    <div key={item.id} className="flex bg-neutral-51 p-2.5 border border-neutral-150 items-center justify-between">
                      <div className="flex items-center space-x-3 text-xs">
                        <img src={item.image} alt={item.title} className="w-10 h-10 object-cover border" />
                        <div>
                          <h4 className="font-brand font-bold text-neutral-805 text-[11px] truncate">{item.title}</h4>
                          <span className="text-[10px] text-gold-600 font-bold">${item.price.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => {
                            setWishlistOpen(false);
                            setSelectedProduct(item);
                          }}
                          className="bg-neutral-900 hover:bg-neutral-950 text-gold-100 text-[9px] font-brand tracking-widest px-3 py-1.5 uppercase cursor-pointer"
                        >
                          Configure
                        </button>
                        <button onClick={() => handleRemoveWishlistItem(item.id)} className="text-neutral-400 hover:text-rose-500 cursor-pointer p-1">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
