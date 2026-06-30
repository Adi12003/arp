import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Sparkles, 
  MapPin, 
  Search, 
  Tag, 
  ArrowRight, 
  Heart,
  ChevronRight,
  Zap,
  LayoutGrid
} from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import TrackingPanel from './components/TrackingPanel';
import Reviews from './components/Reviews';
import DownloadApp from './components/DownloadApp';
import FAQs from './components/FAQs';
import Footer from './components/Footer';
import Toast, { ToastType } from './components/Toast';

import { CATEGORIES, PRODUCTS, REVIEWS, FAQS } from './data/products';
import { CartItem, Order, Product } from './types';

export default function App() {
  // Theme State
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const stored = localStorage.getItem('qc-theme');
    if (stored === 'light' || stored === 'dark') return stored;
    return 'light';
  });

  // Location State
  const [selectedLocation, setSelectedLocation] = useState(() => {
    const stored = localStorage.getItem('qc-location');
    if (stored) {
      try { return JSON.parse(stored); } catch (e) { /* ignore */ }
    }
    return { name: 'Downtown Core', address: '455 Premium Retail Ave, Central District' };
  });

  // Search and Category Filtering States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState('all');
  const [isProductsLoading, setIsProductsLoading] = useState(false);

  // Cart & Wishlist States
  const [cart, setCart] = useState<CartItem[]>(() => {
    const stored = localStorage.getItem('qc-cart');
    if (stored) {
      try { return JSON.parse(stored); } catch (e) { /* ignore */ }
    }
    return [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const stored = localStorage.getItem('qc-wishlist');
    if (stored) {
      try { return JSON.parse(stored); } catch (e) { /* ignore */ }
    }
    return [];
  });

  // Active Order & Navigation States
  const [activeOrder, setActiveOrder] = useState<Order | null>(() => {
    const stored = localStorage.getItem('qc-active-order');
    if (stored) {
      try { return JSON.parse(stored); } catch (e) { /* ignore */ }
    }
    return null;
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isTrackingViewActive, setIsTrackingViewActive] = useState(false);

  // Toasts Queue State
  const [toasts, setToasts] = useState<ToastType[]>([]);

  // Refs for smooth scroll target anchor
  const catalogRef = useRef<HTMLDivElement>(null);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('qc-theme', theme);
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('qc-location', JSON.stringify(selectedLocation));
    addToast(`Delivery destination updated to ${selectedLocation.name}!`, 'success');
  }, [selectedLocation]);

  useEffect(() => {
    localStorage.setItem('qc-cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('qc-wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (activeOrder) {
      localStorage.setItem('qc-active-order', JSON.stringify(activeOrder));
    } else {
      localStorage.removeItem('qc-active-order');
    }
  }, [activeOrder]);

  // Handle Toast Queueing
  const addToast = (message: string, type: 'success' | 'error' | 'wishlist') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Category change with quick skeleton simulation
  const handleCategorySelect = (id: string) => {
    setSelectedCategoryId(id);
    setIsProductsLoading(true);
    
    // Scroll to products
    if (catalogRef.current) {
      catalogRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    setTimeout(() => {
      setIsProductsLoading(false);
    }, 400);
  };

  // Scroll straight to shelf anchor
  const handleCtaClick = () => {
    if (catalogRef.current) {
      catalogRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Cart Management
  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        addToast(`Incremented ${product.name} quantity in cart!`, 'success');
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      addToast(`Added ${product.name} to cart bag!`, 'success');
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === productId);
      if (!existing) return prev;
      if (existing.quantity === 1) {
        addToast(`Removed ${existing.product.name} from cart!`, 'success');
        return prev.filter((item) => item.product.id !== productId);
      }
      addToast(`Decremented ${existing.product.name} quantity!`, 'success');
      return prev.map((item) =>
        item.product.id === productId ? { ...item, quantity: item.quantity - 1 } : item
      );
    });
  };

  const handleUpdateCartQuantity = (productId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCart((prev) => {
      const item = prev.find((i) => i.product.id === productId);
      if (item) {
        return prev.map((i) =>
          i.product.id === productId ? { ...i, quantity: newQty } : i
        );
      }
      return prev;
    });
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === productId);
      if (existing) {
        addToast(`Removed ${existing.product.name} from cart bag!`, 'success');
      }
      return prev.filter((item) => item.product.id !== productId);
    });
  };

  // Wishlist Management
  const handleToggleWishlist = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    setWishlist((prev) => {
      const isPresent = prev.includes(productId);
      if (isPresent) {
        addToast(`Removed ${product.name} from wishlist!`, 'error');
        return prev.filter((id) => id !== productId);
      }
      addToast(`Added ${product.name} to wishlist!`, 'wishlist');
      return [...prev, productId];
    });
  };

  // Coupon promo state transferred from CartDrawer to checkout
  const [checkoutCouponInfo, setCheckoutCouponInfo] = useState<{ code?: string; amt: number }>({ amt: 0 });

  const handleProceedToCheckout = (appliedCode?: string, discountAmt?: number) => {
    setCheckoutCouponInfo({ code: appliedCode, amt: discountAmt || 0 });
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  // Secure Checkout completed successfully
  const handleOrderSuccess = (orderInfo: {
    id: string;
    items: CartItem[];
    total: number;
    address: string;
    paymentMethod: string;
  }) => {
    // Instantiate Order
    const newOrder: Order = {
      id: orderInfo.id,
      items: orderInfo.items,
      totalAmount: orderInfo.total,
      deliveryAddress: orderInfo.address,
      paymentMethod: orderInfo.paymentMethod,
      status: 'placed',
      createdAt: new Date().toLocaleTimeString(),
      eta: 14,
      courierName: 'Alex Carter',
      courierPhone: '+1 (555) 0190'
    };

    setActiveOrder(newOrder);
    setCart([]); // Clear cart
    setIsCheckoutOpen(false);
    setIsTrackingViewActive(true); // Open live tracker!
  };

  // Math totals for Navbar
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => {
    const activePrice = item.product.discountPrice || item.product.price;
    return acc + activePrice * item.quantity;
  }, 0);

  // Filter products by search query and category
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCategory = selectedCategoryId === 'all' || p.category === selectedCategoryId;
      const matchesSearch = !searchQuery.trim() || 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategoryId, searchQuery]);

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'dark bg-[#0b0f19] text-slate-100' : 'bg-[#F4F7F5] text-slate-800'} font-sans antialiased transition-colors duration-300`}>
      
      {/* Universal Floating Toast Alerts */}
      <Toast toasts={toasts} removeToast={removeToast} />

      {/* Navigation bar */}
      <Navbar
        wishlistCount={wishlist.length}
        cartItemCount={cartItemCount}
        cartTotal={cartTotal}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onCartClick={() => setIsCartOpen(true)}
        onWishlistClick={() => {
          // Open categories row or scroll to shelf showing wishlist
          addToast('Displaying wishlisted items!', 'success');
          // Smooth scroll to catalog
          handleCtaClick();
        }}
        theme={theme}
        toggleTheme={toggleTheme}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
      />

      {/* Main Container Views */}
      <AnimatePresence mode="wait">
        {isTrackingViewActive ? (
          /* LIVE TRACKING CONSOLE PANEL VIEW */
          <motion.div
            key="tracking-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <TrackingPanel
              activeOrder={activeOrder}
              onClose={() => setIsTrackingViewActive(false)}
              onAddToast={addToast}
            />
          </motion.div>
        ) : (
          /* PRIMARY HOME MARKETPLACE VIEW */
          <motion.div
            key="home-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Promotional Hero Carousel Banner */}
            <Hero onCtaClick={handleCtaClick} />

            {/* Category Navigation Bar */}
            <Categories
              categories={CATEGORIES}
              selectedCategoryId={selectedCategoryId}
              onCategorySelect={handleCategorySelect}
            />

            {/* Active Shelf & Products Grid */}
            <div 
              ref={catalogRef} 
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-16 scroll-mt-24"
              id="catalog-shelf-section"
            >
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800/80 shadow-xs">
                
                {/* Header section info */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-950 dark:text-slate-50 flex items-center gap-2">
                      {selectedCategoryId === 'all' ? (
                        <>
                          <LayoutGrid className="w-6 h-6 text-emerald-500 shrink-0" />
                          <span>All Shelf Stocks</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-6 h-6 text-emerald-500 shrink-0" />
                          <span>{CATEGORIES.find((c) => c.id === selectedCategoryId)?.name}</span>
                        </>
                      )}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                      Showing {filteredProducts.length} items packed and stored locally in {selectedLocation.name} micro-stores.
                    </p>
                  </div>

                  {/* Tracking shortlink button if an active order exists */}
                  {activeOrder && (
                    <button
                      onClick={() => setIsTrackingViewActive(true)}
                      className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl bg-emerald-500/10 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-600 hover:text-white transition-all cursor-pointer border border-emerald-500/25 animate-pulse"
                      id="goto-active-track-btn"
                    >
                      <span>Track Active Order: {activeOrder.id}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Products Grid display */}
                {filteredProducts.length === 0 ? (
                  /* No matching products found view */
                  <div className="py-20 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl p-6 bg-white dark:bg-slate-900/40 max-w-md mx-auto">
                    <span className="text-4xl">🔍</span>
                    <h4 className="font-bold text-lg text-slate-900 dark:text-slate-100 mt-4">No matching stock found</h4>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-2 leading-relaxed">
                      We couldn't find items matching "{searchQuery}" in this category. Try adjusting your search keywords or switching categories.
                    </p>
                    <button
                      onClick={() => { setSearchQuery(''); setSelectedCategoryId('all'); }}
                      className="mt-6 px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold text-xs"
                    >
                      Reset Shelves
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {filteredProducts.map((p) => {
                      const cartItem = cart.find((item) => item.product.id === p.id);
                      const qty = cartItem ? cartItem.quantity : 0;
                      const isWish = wishlist.includes(p.id);

                      return (
                        <ProductCard
                          key={p.id}
                          product={p}
                          cartQuantity={qty}
                          onAddToCart={() => handleAddToCart(p)}
                          onRemoveFromCart={() => handleRemoveFromCart(p.id)}
                          isWishlisted={isWish}
                          onToggleWishlist={() => handleToggleWishlist(p.id)}
                          isLoading={isProductsLoading}
                        />
                      );
                    })}
                  </div>
                )}

              </div>
            </div>

            {/* Curated Client review feedback list */}
            <Reviews reviews={REVIEWS} />

            {/* Application marketplaces download link banner */}
            <DownloadApp />

            {/* Accordion list FAQ questions section */}
            <FAQs faqs={FAQS} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive side drawer shopping cart panel */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      {/* Multi-step secure payment checkout panel */}
      {isCheckoutOpen && (
        <CheckoutModal
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
          cartItems={cart}
          subtotal={cartTotal}
          deliveryFee={cartTotal >= 15.00 ? 0 : 1.99}
          handlingFee={0.49}
          discountAmt={checkoutCouponInfo.amt}
          onOrderSuccess={handleOrderSuccess}
        />
      )}

      {/* Modern corporate site-wide footer */}
      <Footer onCategorySelect={handleCategorySelect} />

    </div>
  );
}
