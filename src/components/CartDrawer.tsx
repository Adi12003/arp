import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShoppingBag, Plus, Minus, ArrowRight, Sparkles, Tag } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, newQty: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: (appliedDiscountCode?: string, discountAmt?: number) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout
}: CartDrawerProps) {
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState('');

  const subtotal = cartItems.reduce((acc, item) => {
    const activePrice = item.product.discountPrice || item.product.price;
    return acc + activePrice * item.quantity;
  }, 0);

  // Delivery configuration: Free above $15.00
  const deliveryFee = subtotal >= 15.00 || subtotal === 0 ? 0 : 1.99;
  const handlingFee = subtotal === 0 ? 0 : 0.49;

  // Coupon calculations
  let discountAmount = 0;
  if (appliedCoupon === 'WELCOME20') {
    discountAmount = subtotal * 0.20; // 20% off
  } else if (appliedCoupon === 'SAVEMORE') {
    discountAmount = subtotal > 30 ? 5.00 : 0; // $5 off above $30
  }

  const grandTotal = Math.max(0, subtotal + deliveryFee + handlingFee - discountAmount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const code = couponCode.toUpperCase().trim();

    if (code === 'WELCOME20') {
      setAppliedCoupon('WELCOME20');
      setCouponCode('');
    } else if (code === 'SAVEMORE') {
      if (subtotal <= 30) {
        setCouponError('This coupon requires a minimum subtotal of $30.00');
      } else {
        setAppliedCoupon('SAVEMORE');
        setCouponCode('');
      }
    } else {
      setCouponError('Invalid promo coupon code. Try "WELCOME20"');
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponError('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900"
          />

          {/* Drawer Body */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="relative w-full max-w-md bg-white dark:bg-slate-950 h-full flex flex-col justify-between shadow-2xl border-l border-slate-100 dark:border-slate-900"
            id="cart-drawer-panel"
          >
            {/* Header */}
            <div className="p-5 border-b border-slate-100 dark:border-slate-900 flex items-center justify-between bg-white dark:bg-slate-950">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <h3 className="text-lg font-display font-bold text-slate-900 dark:text-slate-100">
                  My Cart Basket
                </h3>
                <span className="text-xs bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 font-bold px-2 py-0.5 rounded-full">
                  {cartItems.length} categories
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all"
                aria-label="Close cart"
                id="close-cart-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {cartItems.length === 0 ? (
                /* Empty Cart Splash */
                <div className="flex flex-col items-center justify-center text-center py-16 h-full">
                  <div className="w-16 h-16 rounded-full bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-slate-400 mb-4 border border-slate-100 dark:border-slate-800">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <h4 className="font-bold text-lg text-slate-900 dark:text-slate-100">
                    Your Shopping Bag is Empty
                  </h4>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-2 max-w-[240px] leading-relaxed">
                    Fresh organic avocados, milk, and warm croissants are waiting for you in our shelves!
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-6 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md transition-all active:scale-95"
                  >
                    Browse Daily Fresh Items
                  </button>
                </div>
              ) : (
                /* Cart Items List */
                <div className="space-y-4">
                  {cartItems.map((item) => {
                    const pricePerUnit = item.product.discountPrice || item.product.price;
                    const itemTotal = pricePerUnit * item.quantity;
                    
                    return (
                      <div
                        key={item.product.id}
                        className="flex items-center gap-4 p-3 rounded-2xl bg-slate-50/50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-900 hover:border-emerald-500/10 transition-colors"
                        id={`cart-item-${item.product.id}`}
                      >
                        {/* Thumbnail */}
                        <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-white border border-slate-100 dark:border-slate-800">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        {/* Middle descriptions */}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-slate-100 truncate">
                            {item.product.name}
                          </h4>
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 block mt-0.5">
                            {item.product.quantityUnit} &bull; ${pricePerUnit.toFixed(2)}/unit
                          </span>
                          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 block mt-1">
                            ${itemTotal.toFixed(2)}
                          </span>
                        </div>

                        {/* Controls & Delete */}
                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <button
                            onClick={() => onRemoveItem(item.product.id)}
                            className="p-1 rounded text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                            aria-label="Remove item from bag"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>

                          {/* Incrementor */}
                          <div className="flex items-center border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-lg h-7 text-xs">
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                              className="px-2 hover:bg-slate-50 dark:hover:bg-slate-800 h-full rounded-l-lg"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3 text-slate-500 dark:text-slate-400" />
                            </button>
                            <span className="px-2 font-bold text-slate-800 dark:text-slate-100">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                              className="px-2 hover:bg-slate-50 dark:hover:bg-slate-800 h-full rounded-r-lg"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3 text-slate-500 dark:text-slate-400" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer / Summary - Only visible if items exist */}
            {cartItems.length > 0 && (
              <div className="p-5 border-t border-slate-100 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-900/10 space-y-4">
                
                {/* Coupon Input Form */}
                <form onSubmit={handleApplyCoupon} className="relative flex gap-2">
                  <div className="relative flex-1">
                    <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                      <Tag className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      placeholder="Promo code (e.g. WELCOME20)"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      disabled={appliedCoupon !== null}
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-250 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 disabled:bg-slate-100 disabled:text-slate-400 dark:disabled:bg-slate-950 dark:disabled:text-slate-600"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={appliedCoupon !== null || !couponCode}
                    className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl disabled:bg-slate-200 dark:disabled:bg-slate-900 disabled:text-slate-400 transition-colors"
                  >
                    Apply
                  </button>
                </form>

                {couponError && (
                  <p className="text-[10px] text-red-500 font-semibold">{couponError}</p>
                )}

                {/* Applied Coupon Info */}
                {appliedCoupon && (
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/10">
                    <div className="flex items-center gap-1.5 text-xs text-emerald-800 dark:text-emerald-300 font-medium">
                      <Sparkles className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Applied Code: <strong>{appliedCoupon}</strong></span>
                    </div>
                    <button
                      onClick={handleRemoveCoupon}
                      className="text-[10px] font-bold text-slate-400 hover:text-rose-500 underline"
                    >
                      Remove
                    </button>
                  </div>
                )}

                {/* Bill details */}
                <div className="space-y-2 pt-2 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-900">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                  
                  {appliedCoupon && (
                    <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-medium">
                      <span>Promo Coupon Discount</span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Delivery Support Fee</span>
                    {deliveryFee === 0 ? (
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">FREE</span>
                    ) : (
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        ${deliveryFee.toFixed(2)}
                      </span>
                    )}
                  </div>

                  {/* Free delivery thresholds message */}
                  {deliveryFee > 0 && (
                    <p className="text-[10px] text-amber-600 dark:text-amber-400 font-medium bg-amber-500/5 p-2 rounded-lg text-center">
                      Add just ${(15.00 - subtotal).toFixed(2)} more to claim <strong>FREE Shipping</strong>!
                    </p>
                  )}

                  <div className="flex justify-between pb-2 border-b border-slate-150 dark:border-slate-900">
                    <span>Micro-Store Handling Fee</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      ${handlingFee.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm text-slate-900 dark:text-slate-50 font-bold pt-1">
                    <span>Grand Total Payable</span>
                    <span>${grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                {/* Checkout Trigger button */}
                <button
                  onClick={() => onProceedToCheckout(appliedCoupon || undefined, discountAmount)}
                  className="w-full mt-4 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20 transition-all hover:-translate-y-0.5"
                  id="checkout-trigger-btn"
                >
                  <span>Proceed to Secure Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
