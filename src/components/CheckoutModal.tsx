import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  CreditCard, 
  MapPin, 
  Phone, 
  Mail, 
  User, 
  Lock, 
  CheckCircle, 
  Loader2, 
  DollarSign, 
  ShieldCheck, 
  Sparkles,
  Zap
} from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  subtotal: number;
  deliveryFee: number;
  handlingFee: number;
  discountAmt: number;
  onOrderSuccess: (orderInfo: {
    id: string;
    items: CartItem[];
    total: number;
    address: string;
    paymentMethod: string;
  }) => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  subtotal,
  deliveryFee,
  handlingFee,
  discountAmt,
  onOrderSuccess
}: CheckoutModalProps) {
  // Navigation Steps
  const [step, setStep] = useState<'details' | 'processing' | 'success'>('details');

  // Input states
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [apartment, setApartment] = useState('');
  const [instructions, setInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'cod'>('card');

  // Payment mock states
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [upiId, setUpiId] = useState('');

  // UI processing logs
  const [processingStatus, setProcessingStatus] = useState('Securing communication line...');

  // Errors state
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Generated Order state
  const [finalOrderInfo, setFinalOrderInfo] = useState<{ id: string; total: number } | null>(null);

  const totalAmount = Math.max(0, subtotal + deliveryFee + handlingFee - discountAmt);

  // CC formatter utility
  const handleCardNumberChange = (val: string) => {
    const clean = val.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const formatted = clean.match(/.{1,4}/g)?.join(' ') || clean;
    setCardNumber(formatted.substring(0, 19));
  };

  // Expiry formatter MM/YY
  const handleExpiryChange = (val: string) => {
    const clean = val.replace(/[^0-9]/g, '');
    if (clean.length <= 2) {
      setExpiry(clean);
    } else {
      setExpiry(`${clean.slice(0, 2)}/${clean.slice(2, 4)}`);
    }
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = 'Full Name is required';
    if (!phone.trim() || phone.length < 8) errs.phone = 'Valid Phone number is required';
    if (!email.trim() || !email.includes('@')) errs.email = 'Valid Email is required';
    if (!streetAddress.trim()) errs.streetAddress = 'Delivery address is required';

    if (paymentMethod === 'card') {
      if (cardNumber.length < 19) errs.cardNumber = 'Provide a full 16-digit card number';
      if (expiry.length < 5) errs.expiry = 'Expiration date is required (MM/YY)';
      if (cvv.length < 3) errs.cvv = 'Security code is required (CVV)';
    } else if (paymentMethod === 'upi') {
      if (!upiId.trim() || !upiId.includes('@')) errs.upiId = 'Provide a valid UPI handle (e.g., name@bank)';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Open loading screen
    setStep('processing');
    
    // Animate status text to simulate bank authorization
    setTimeout(() => {
      setProcessingStatus('Establishing encrypted banking tunnel...');
    }, 1000);

    setTimeout(() => {
      setProcessingStatus('Securing card authorization token via PCI-DSS...');
    }, 2200);

    setTimeout(() => {
      setProcessingStatus('Order confirmed! Commissioning delivery team...');
    }, 3500);

    setTimeout(() => {
      const uniqueId = `QC-${Math.floor(100000 + Math.random() * 900000)}-DNC`;
      setFinalOrderInfo({ id: uniqueId, total: totalAmount });
      setStep('success');

      // Propagate the successful order details to the App state
      onOrderSuccess({
        id: uniqueId,
        items: cartItems,
        total: totalAmount,
        address: `${streetAddress}${apartment ? `, ${apartment}` : ''}`,
        paymentMethod: paymentMethod.toUpperCase()
      });
    }, 4500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="bg-white dark:bg-slate-950 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-900 flex flex-col"
            id="checkout-modal-panel"
          >
            {/* Header */}
            {step !== 'processing' && (
              <div className="p-5 border-b border-slate-100 dark:border-slate-900 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="font-display font-bold text-slate-900 dark:text-slate-100 text-base sm:text-lg">
                    {step === 'details' ? 'Secure Checkout Console' : 'Order Placed Successfully'}
                  </span>
                </div>
                {step === 'details' && (
                  <button
                    onClick={onClose}
                    className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    aria-label="Close checkout"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
            )}

            {/* Steps Container */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {step === 'details' && (
                <form onSubmit={handleCheckoutSubmit} className="grid md:grid-cols-5 gap-6">
                  
                  {/* Left Column: Input Forms */}
                  <div className="md:col-span-3 space-y-5 text-left">
                    {/* section: Contact Info */}
                    <div>
                      <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
                        1. Contact Information
                      </h4>
                      <div className="space-y-3">
                        {/* Name */}
                        <div className="relative">
                          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                            <User className="w-4 h-4" />
                          </div>
                          <input
                            type="text"
                            placeholder="Full Name"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                          />
                          {errors.fullName && <p className="text-[10px] text-red-500 font-bold mt-1">{errors.fullName}</p>}
                        </div>

                        {/* Phone and Email row */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="relative">
                            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                              <Phone className="w-4 h-4" />
                            </div>
                            <input
                              type="tel"
                              placeholder="Phone (e.g. 555-0192)"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                            />
                            {errors.phone && <p className="text-[10px] text-red-500 font-bold mt-1">{errors.phone}</p>}
                          </div>

                          <div className="relative">
                            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                              <Mail className="w-4 h-4" />
                            </div>
                            <input
                              type="email"
                              placeholder="Email Address"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                            />
                            {errors.email && <p className="text-[10px] text-red-500 font-bold mt-1">{errors.email}</p>}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* section: Delivery address */}
                    <div>
                      <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
                        2. Shipping Destination
                      </h4>
                      <div className="space-y-3">
                        <div className="relative">
                          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                            <MapPin className="w-4 h-4" />
                          </div>
                          <input
                            type="text"
                            placeholder="Street Name, Block / Sector Number"
                            value={streetAddress}
                            onChange={(e) => setStreetAddress(e.target.value)}
                            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                          />
                          {errors.streetAddress && <p className="text-[10px] text-red-500 font-bold mt-1">{errors.streetAddress}</p>}
                        </div>

                        <input
                          type="text"
                          placeholder="Apartment, Suite, Unit, Floor (Optional)"
                          value={apartment}
                          onChange={(e) => setApartment(e.target.value)}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                        />

                        <textarea
                          placeholder='Delivery notes (e.g. "Leave in delivery locker", "Ring doorbell thrice")'
                          value={instructions}
                          onChange={(e) => setInstructions(e.target.value)}
                          rows={2}
                          className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 resize-none"
                        />
                      </div>
                    </div>

                    {/* section: Payment Simulation */}
                    <div>
                      <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
                        3. Secure Payment Framework
                      </h4>
                      
                      {/* Tabs */}
                      <div className="grid grid-cols-3 gap-2 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl mb-4 text-xs font-semibold">
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('card')}
                          className={`py-2 rounded-lg transition-all ${
                            paymentMethod === 'card'
                              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                              : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
                          }`}
                        >
                          Credit Card
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('upi')}
                          className={`py-2 rounded-lg transition-all ${
                            paymentMethod === 'upi'
                              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                              : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
                          }`}
                        >
                          Instant UPI
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('cod')}
                          className={`py-2 rounded-lg transition-all ${
                            paymentMethod === 'cod'
                              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                              : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
                          }`}
                        >
                          Cash (COD)
                        </button>
                      </div>

                      {/* Tab panels */}
                      {paymentMethod === 'card' && (
                        <div className="space-y-3 p-3.5 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-150 dark:border-slate-850">
                          <div className="relative">
                            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                              <CreditCard className="w-4 h-4" />
                            </div>
                            <input
                              type="text"
                              placeholder="0000 0000 0000 0000"
                              value={cardNumber}
                              onChange={(e) => handleCardNumberChange(e.target.value)}
                              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                            />
                            {errors.cardNumber && <p className="text-[10px] text-red-500 font-bold mt-1">{errors.cardNumber}</p>}
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <input
                              type="text"
                              placeholder="MM/YY"
                              value={expiry}
                              onChange={(e) => handleExpiryChange(e.target.value)}
                              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                            />
                            <input
                              type="password"
                              placeholder="CVV (e.g. 123)"
                              maxLength={3}
                              value={cvv}
                              onChange={(e) => setCvv(e.target.value.replace(/[^0-9]/g, ''))}
                              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                            />
                          </div>
                          {(errors.expiry || errors.cvv) && (
                            <p className="text-[10px] text-red-500 font-bold">{errors.expiry || errors.cvv}</p>
                          )}
                        </div>
                      )}

                      {paymentMethod === 'upi' && (
                        <div className="space-y-2 p-3.5 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-150 dark:border-slate-850">
                          <input
                            type="text"
                            placeholder="username@bankhandle"
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value)}
                            className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                          />
                          <p className="text-[10px] text-slate-400 dark:text-slate-500">
                            Provide your secure UPI handle. We will send an instant payment push approval to your bank application.
                          </p>
                          {errors.upiId && <p className="text-[10px] text-red-500 font-bold">{errors.upiId}</p>}
                        </div>
                      )}

                      {paymentMethod === 'cod' && (
                        <div className="p-4 bg-emerald-500/5 border border-emerald-500/15 rounded-2xl text-xs text-emerald-800 dark:text-emerald-300">
                          💵 Pay comfortably upon doorstep delivery in cash or local scanner. A delivery handling charge of $0.00 applies.
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Checkout Cost Summary */}
                  <div className="md:col-span-2 space-y-5 flex flex-col justify-between">
                    <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-4 border border-slate-150 dark:border-slate-850 text-left">
                      <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3 pb-2 border-b border-slate-200 dark:border-slate-800">
                        Order Basket Summary
                      </h4>

                      {/* Items list inline */}
                      <div className="space-y-2 max-h-40 overflow-y-auto mb-4 pr-1">
                        {cartItems.map((item) => (
                          <div key={item.product.id} className="flex justify-between items-center text-xs">
                            <span className="text-slate-600 dark:text-slate-350 truncate max-w-[130px]">
                              {item.product.name}
                            </span>
                            <span className="font-medium text-slate-500 shrink-0 text-[10px]">
                              qty: {item.quantity}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Pricing math */}
                      <div className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 pt-3">
                        <div className="flex justify-between">
                          <span>Subtotal</span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">${subtotal.toFixed(2)}</span>
                        </div>
                        {discountAmt > 0 && (
                          <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                            <span>Promo Discount</span>
                            <span>-${discountAmt.toFixed(2)}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span>Delivery Support</span>
                          {deliveryFee === 0 ? (
                            <span className="font-bold text-emerald-600 dark:text-emerald-400">FREE</span>
                          ) : (
                            <span className="font-semibold text-slate-800 dark:text-slate-200">${deliveryFee.toFixed(2)}</span>
                          )}
                        </div>
                        <div className="flex justify-between pb-2 border-b border-slate-150 dark:border-slate-850">
                          <span>Fulfillment Handling</span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">${handlingFee.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between font-bold text-slate-900 dark:text-slate-50 text-sm pt-2">
                          <span>Grand Total</span>
                          <span>${totalAmount.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 dark:text-slate-500 leading-normal bg-slate-100/30 p-2.5 rounded-xl border border-slate-100 dark:border-slate-900">
                        <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
                        <span>All transactions are heavily protected using AES 256-bit bank grade encryption layers.</span>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-sm shadow-lg shadow-emerald-500/15 flex items-center justify-center gap-2 cursor-pointer transition-transform duration-200 active:scale-98"
                        id="submit-payment-btn"
                      >
                        <Lock className="w-4 h-4" />
                        <span>Confirm Secure Payment</span>
                      </button>
                    </div>
                  </div>

                </form>
              )}

              {/* Step: Loading/Processing Banking Connection */}
              {step === 'processing' && (
                <div className="flex flex-col items-center justify-center text-center py-16 space-y-4">
                  <div className="relative flex items-center justify-center">
                    <Loader2 className="w-16 h-16 text-emerald-500 animate-spin" />
                    <DollarSign className="w-6 h-6 text-emerald-600 absolute animate-pulse" />
                  </div>
                  <h4 className="font-display font-bold text-lg text-slate-900 dark:text-slate-100">
                    Authorizing Secure Transaction
                  </h4>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-2 max-w-sm h-6 font-mono font-medium animate-pulse-slow">
                    {processingStatus}
                  </div>
                </div>
              )}

              {/* Step: Success screen */}
              {step === 'success' && (
                <div className="flex flex-col items-center justify-center text-center py-12 space-y-6 animate-in fade-in zoom-in-95 duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-500 border border-emerald-500/20">
                    <CheckCircle className="w-10 h-10 fill-emerald-500 stroke-white dark:stroke-slate-950" />
                  </div>
                  
                  <div>
                    <span className="text-xs bg-emerald-50 dark:bg-emerald-950/45 text-emerald-600 dark:text-emerald-400 font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      Transaction Confirmed
                    </span>
                    <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-slate-100 mt-3">
                      Order Placed Successfully!
                    </h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-2 max-w-md">
                      Your groceries have been checked out from our neighborhood micro-store. A delivery courier has been assigned and is starting the packaging!
                    </p>
                  </div>

                  {/* Order Receipt Details */}
                  {finalOrderInfo && (
                    <div className="w-full max-w-sm p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-850 text-left space-y-3 font-mono text-xs">
                      <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                        <span className="text-slate-450 dark:text-slate-500">Order Reference</span>
                        <strong className="text-slate-900 dark:text-slate-100 font-bold" id="order-id-display">{finalOrderInfo.id}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-455 dark:text-slate-500">Delivery Speed</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold">15 Mins Instant</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-455 dark:text-slate-500">Amount debited</span>
                        <span className="font-bold text-slate-900 dark:text-slate-100">${finalOrderInfo.total.toFixed(2)}</span>
                      </div>
                    </div>
                  )}

                  <div className="pt-4 flex flex-col sm:flex-row gap-3 w-full max-w-md justify-center">
                    <button
                      onClick={() => {
                        // Triggers live tracking panel in App.tsx
                        onClose();
                      }}
                      className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-sm shadow-lg shadow-emerald-500/10 flex items-center justify-center gap-2 transition-transform duration-200 active:scale-98"
                      id="track-order-modal-btn"
                    >
                      <Zap className="w-4 h-4 fill-white stroke-none shrink-0" />
                      <span>Track Delivery in Real-Time</span>
                    </button>
                    <button
                      onClick={onClose}
                      className="px-6 py-3.5 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-750 font-semibold border border-slate-150 dark:border-slate-700 transition-all text-sm"
                    >
                      Close Summary
                    </button>
                  </div>
                </div>
              )}

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
