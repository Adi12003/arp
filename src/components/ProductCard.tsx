import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Plus, Minus, Star, ShieldAlert, X, Sparkles } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  cartQuantity: number;
  onAddToCart: () => void;
  onRemoveFromCart: () => void;
  isWishlisted: boolean;
  onToggleWishlist: () => void;
  isLoading?: boolean;
}

export default function ProductCard({
  product,
  cartQuantity,
  onAddToCart,
  onRemoveFromCart,
  isWishlisted,
  onToggleWishlist,
  isLoading = false
}: ProductCardProps) {
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // Auto calculate discount percentage
  const discountPercent = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 border border-slate-100 dark:border-slate-850 shadow-sm animate-pulse flex flex-col justify-between h-[360px]">
        <div>
          <div className="w-full h-40 bg-slate-200 dark:bg-slate-850 rounded-2xl mb-4" />
          <div className="h-4 bg-slate-200 dark:bg-slate-850 rounded-lg w-3/4 mb-2" />
          <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded-lg w-1/2 mb-4" />
        </div>
        <div className="flex items-center justify-between">
          <div className="h-6 bg-slate-200 dark:bg-slate-850 rounded-lg w-24" />
          <div className="h-10 bg-slate-200 dark:bg-slate-850 rounded-xl w-16" />
        </div>
      </div>
    );
  }

  return (
    <>
      <motion.div
        layout
        className="group relative bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800/80 hover:border-emerald-500/40 dark:hover:border-emerald-500/40 shadow-xs hover:shadow-sm transition-all duration-300 flex flex-col justify-between h-full"
        id={`product-card-${product.id}`}
      >
        {/* Badges and Wishlist on Top */}
        <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-start pointer-events-none">
          {/* Discount Badge */}
          {product.discountPrice ? (
            <span className="pointer-events-auto bg-rose-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
              -{discountPercent}%
            </span>
          ) : product.isBestSeller ? (
            <span className="pointer-events-auto bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
              Best
            </span>
          ) : (
            <div />
          )}

          {/* Wishlist Toggle Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist();
            }}
            className="pointer-events-auto w-8 h-8 rounded-full bg-white/90 dark:bg-slate-800/90 hover:bg-white dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm flex items-center justify-center text-slate-400 hover:text-rose-500 dark:text-slate-400 transition-all scale-95 group-hover:scale-100"
            aria-label="Toggle Wishlist"
            id={`wishlist-btn-${product.id}`}
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isWishlisted ? 'fill-rose-500 stroke-rose-500 scale-110' : ''
              }`}
            />
          </button>
        </div>

        {/* Product Image & Content Body */}
        <div className="cursor-pointer text-left" onClick={() => setIsDetailOpen(true)}>
          {/* Image */}
          <div className="w-full h-36 rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-950/60 relative mb-3 border border-slate-100 dark:border-slate-900">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            {!product.inStock && (
              <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center text-white font-semibold text-xs rounded-xl">
                <ShieldAlert className="w-4 h-4 mr-1.5" /> Out of Stock
              </div>
            )}
          </div>

          {/* Category Badge */}
          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider mb-1 block">
            {product.category.replace('-', ' ')}
          </span>

          {/* Review Stars & Rating */}
          <div className="flex items-center gap-1 mb-1">
            <div className="flex text-amber-500">
              <Star className="w-3 h-3 fill-current" />
            </div>
            <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300">
              {product.rating}
            </span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-normal">
              ({product.reviewsCount})
            </span>
          </div>

          {/* Name & Quantity */}
          <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-2 h-10 leading-tight">
            {product.name}
          </h4>
          <span className="text-[11px] text-slate-400 dark:text-slate-500 block mt-1">
            {product.quantityUnit}
          </span>
        </div>

        {/* Footer: Price and Add-To-Cart */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex flex-col text-left">
            {product.discountPrice ? (
              <>
                <span className="text-sm sm:text-base font-black text-slate-900 dark:text-slate-50">
                  ${product.discountPrice.toFixed(2)}
                </span>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 line-through">
                  ${product.price.toFixed(2)}
                </span>
              </>
            ) : (
              <span className="text-sm sm:text-base font-black text-slate-900 dark:text-slate-50">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>

          {/* Add / Quantity Controls */}
          <div className="h-8 shrink-0">
            {cartQuantity > 0 ? (
              <div className="flex items-center bg-emerald-600 text-white rounded-lg h-full shadow-sm">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveFromCart();
                  }}
                  className="px-2.5 hover:bg-emerald-700 h-full rounded-l-lg flex items-center justify-center transition-colors"
                  aria-label="Decrease quantity"
                  id={`remove-qty-${product.id}`}
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="px-1.5 font-bold text-xs select-none" id={`cart-qty-${product.id}`}>
                  {cartQuantity}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToCart();
                  }}
                  className="px-2.5 hover:bg-emerald-700 h-full rounded-r-lg flex items-center justify-center transition-colors"
                  aria-label="Increase quantity"
                  id={`add-qty-${product.id}`}
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToCart();
                }}
                disabled={!product.inStock}
                className={`h-full px-3.5 rounded-lg font-bold text-xs border flex items-center gap-1 transition-all ${
                  product.inStock
                    ? 'border-emerald-500/20 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-600 hover:border-emerald-600'
                    : 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed dark:bg-slate-950 dark:border-slate-800'
                }`}
                id={`add-to-cart-btn-${product.id}`}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            )}
          </div>
        </div>
      </motion.div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {isDetailOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row"
              id={`product-detail-modal-${product.id}`}
            >
              {/* Left Image Pane */}
              <div className="md:w-1/2 bg-slate-50 dark:bg-slate-950/60 relative h-64 md:h-auto min-h-[260px]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                {product.discountPrice && (
                  <span className="absolute top-4 left-4 bg-rose-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    SAVE {discountPercent}%
                  </span>
                )}
                <button
                  onClick={() => setIsDetailOpen(false)}
                  className="absolute top-4 right-4 md:hidden w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Right Description Pane */}
              <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      🌿 100% Quality Inspected
                    </span>
                    <button
                      onClick={() => setIsDetailOpen(false)}
                      className="hidden md:flex p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-550 dark:hover:bg-slate-800 transition-all"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-slate-100 mt-2 leading-tight">
                    {product.name}
                  </h3>
                  <span className="text-sm text-slate-500 dark:text-slate-400 mt-1 block font-semibold">
                    Quantity: {product.quantityUnit}
                  </span>

                  {/* Rating Badge */}
                  <div className="flex items-center gap-1.5 mt-3">
                    <div className="flex text-amber-500 shrink-0">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4.5 h-4.5 ${
                            i < Math.floor(product.rating)
                              ? 'fill-current'
                              : 'opacity-30'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      {product.rating}
                    </span>
                    <span className="text-xs text-slate-400 dark:text-slate-500">
                      ({product.reviewsCount} customer audits)
                    </span>
                  </div>

                  {/* Description text */}
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-5 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="mt-5 flex items-center gap-3 p-3 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-500/10 rounded-xl">
                    <Sparkles className="w-5 h-5 text-emerald-500 shrink-0 animate-pulse" />
                    <span className="text-xs text-emerald-800 dark:text-emerald-300 font-medium">
                      Freshness Promise: 100% replacement or refund if you find the quality unsatisfactory.
                    </span>
                  </div>
                </div>

                {/* Buy Options in Modal */}
                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wider font-semibold">
                      Total Cost
                    </span>
                    <span className="text-2xl font-black text-slate-900 dark:text-slate-100 mt-1">
                      ${(product.discountPrice || product.price).toFixed(2)}
                    </span>
                  </div>

                  <div className="h-11">
                    {cartQuantity > 0 ? (
                      <div className="flex items-center bg-emerald-600 text-white rounded-xl h-full shadow-md">
                        <button
                          onClick={onRemoveFromCart}
                          className="px-4 hover:bg-emerald-700 h-full rounded-l-xl flex items-center justify-center transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-3 font-bold text-base select-none">
                          {cartQuantity}
                        </span>
                        <button
                          onClick={onAddToCart}
                          className="px-4 hover:bg-emerald-700 h-full rounded-r-xl flex items-center justify-center transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={onAddToCart}
                        disabled={!product.inStock}
                        className="h-full px-6 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-sm shadow-md transition-all active:scale-95"
                      >
                        {product.inStock ? 'Add to Cart Bag' : 'Out of Stock'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
