import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Zap, 
  MapPin, 
  Phone, 
  Clock, 
  CheckCircle, 
  Navigation, 
  MessageSquare,
  ChevronRight,
  ShieldCheck,
  Award,
  AlertCircle
} from 'lucide-react';
import { Order, OrderStatus } from '../types';

interface TrackingPanelProps {
  activeOrder: Order | null;
  onClose: () => void;
  onAddToast: (msg: string, type: 'success' | 'error' | 'wishlist') => void;
}

const TIMELINE_STEPS: { status: OrderStatus; label: string; desc: string }[] = [
  { status: 'placed', label: 'Order Placed', desc: 'Secure payment cleared & order logged' },
  { status: 'packed', label: 'Packed & Dispatched', desc: 'Sourced from local micro-store with cold chains' },
  { status: 'out_for_delivery', label: 'Out for Delivery', desc: 'Alex Carter is riding your neighborhood streets' },
  { status: 'delivered', label: 'Delivered', desc: 'Handed over safely with zero-contact options' }
];

export default function TrackingPanel({ activeOrder, onClose, onAddToast }: TrackingPanelProps) {
  const [driverMessage, setDriverMessage] = useState('');
  
  // Simulation states
  const [currentStatus, setCurrentStatus] = useState<OrderStatus>('placed');
  const [progressPercent, setProgressPercent] = useState(15); // Motorcycle progress coordinate on SVG path
  const [etaMinutes, setEtaMinutes] = useState(14);

  // Auto advance delivery status to make tracking feel truly "live" in the demo
  useEffect(() => {
    if (!activeOrder) return;

    // Fast-tracked simulation of a 15 min delivery over a short span of time
    const interval = setInterval(() => {
      setCurrentStatus((prev) => {
        if (prev === 'placed') {
          setProgressPercent(40);
          setEtaMinutes(10);
          onAddToast('Order packed & dispatched from local dark store!', 'success');
          return 'packed';
        }
        if (prev === 'packed') {
          setProgressPercent(75);
          setEtaMinutes(4);
          onAddToast('Courier is out for delivery in your neighborhood!', 'success');
          return 'out_for_delivery';
        }
        if (prev === 'out_for_delivery') {
          setProgressPercent(100);
          setEtaMinutes(0);
          onAddToast('Courier has arrived with your fresh groceries!', 'success');
          return 'delivered';
        }
        return 'delivered';
      });
    }, 20000); // Advances every 20 seconds for demo pacing

    return () => clearInterval(interval);
  }, [activeOrder, onAddToast]);

  // Handle manual tester skip to let the developer test easily
  const handleForceStatus = (status: OrderStatus) => {
    setCurrentStatus(status);
    if (status === 'placed') {
      setProgressPercent(15);
      setEtaMinutes(14);
    } else if (status === 'packed') {
      setProgressPercent(40);
      setEtaMinutes(10);
    } else if (status === 'out_for_delivery') {
      setProgressPercent(75);
      setEtaMinutes(4);
    } else if (status === 'delivered') {
      setProgressPercent(100);
      setEtaMinutes(0);
    }
    onAddToast(`Delivery status updated: ${status.toUpperCase()}`, 'success');
  };

  const handleSendDriverNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!driverMessage.trim()) return;
    onAddToast(`Instruction relayed: "${driverMessage}"`, 'success');
    setDriverMessage('');
  };

  if (!activeOrder) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center text-slate-500 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-850">
        <AlertCircle className="w-12 h-12 mx-auto text-slate-400 mb-4" />
        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">No Active Deliveries</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-xs mx-auto">
          Add items to your cart, checkout securely, and watch your delivery move in real-time.
        </p>
      </div>
    );
  }

  // Active status index
  const activeIndex = TIMELINE_STEPS.findIndex(s => s.status === currentStatus);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-10 text-left bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      
      {/* Back to Home layout header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-xs bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            ⚡ QuickCart Live Track
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-slate-100 mt-2">
            Active Order Tracking
          </h2>
        </div>
        <button
          onClick={onClose}
          className="px-4 py-2 text-xs font-semibold rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-850 transition-colors cursor-pointer"
        >
          Return to Shopping
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Left Column: Live Progress Map Simulation */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Stylized SVG Map Wrapper */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-850 shadow-sm relative overflow-hidden">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-display font-bold text-sm text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <Navigation className="w-4 h-4 text-emerald-500 animate-pulse" />
                Live Delivery Route Simulation
              </h3>
              <span className="text-[10px] font-mono font-medium text-slate-400">
                Micro-Store &rarr; Home GPS
              </span>
            </div>

            {/* Stylized Map Viewport */}
            <div className="w-full h-[280px] sm:h-[340px] rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 relative overflow-hidden shadow-inner">
              
              {/* Grid backdrop overlay for high-tech aesthetic */}
              <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] bg-[radial-gradient(#000_1.5px,transparent_1.5px)] dark:bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:16px_16px]" />

              {/* Simulated Roads Network (SVG curves) */}
              <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  {/* Road shadows */}
                  <filter id="shadow" x="-5%" y="-5%" width="110%" height="110%">
                    <feDropShadow dx="0" dy="1" stdDeviation="1" floodOpacity="0.1" />
                  </filter>
                  <linearGradient id="roadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.2" />
                  </linearGradient>
                </defs>

                {/* Simulated Grid streets background lines */}
                <path d="M 0,100 L 600,100 M 0,220 L 600,220 M 150,0 L 150,400 M 350,0 L 350,400 M 500,0 L 500,400" stroke="currentColor" className="text-slate-200/50 dark:text-slate-800/50" strokeWidth="1" strokeDasharray="4 4" />

                {/* MAIN DELIVERY ROAD PATH (Micro-store to Home) */}
                <path 
                  id="delivery-road"
                  d="M 50,100 Q 150,80 150,220 T 350,220 T 450,100" 
                  fill="none" 
                  stroke="currentColor" 
                  className="text-slate-200 dark:text-slate-800" 
                  strokeWidth="10" 
                  strokeLinecap="round"
                />
                <path 
                  d="M 50,100 Q 150,80 150,220 T 350,220 T 450,100" 
                  fill="none" 
                  stroke="url(#roadGrad)" 
                  strokeWidth="8" 
                  strokeLinecap="round"
                />
                
                {/* Dashed center divider of road */}
                <path 
                  d="M 50,100 Q 150,80 150,220 T 350,220 T 450,100" 
                  fill="none" 
                  stroke="#ffffff" 
                  strokeWidth="1" 
                  strokeDasharray="5 5"
                  className="opacity-60 dark:opacity-30"
                />
              </svg>

              {/* Node 1: Origin Dark Store Node */}
              <div className="absolute top-[85px] left-[35px] -translate-x-1/2 -translate-y-1/2 z-10 text-center">
                <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-lg animate-bounce">
                  <Zap className="w-4.5 h-4.5 fill-white stroke-none" />
                </div>
                <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-white dark:bg-slate-900 px-2 py-0.5 rounded-md border border-slate-150 dark:border-slate-800 shadow-xs whitespace-nowrap text-[9px] font-bold text-slate-700 dark:text-slate-300">
                  Micro-Store Q3
                </div>
              </div>

              {/* Node 2: Destination Customer Home Node */}
              <div className="absolute top-[85px] right-[100px] -translate-x-1/2 -translate-y-1/2 z-10 text-center">
                <div className="w-9 h-9 rounded-full bg-slate-900 dark:bg-white flex items-center justify-center text-white dark:text-slate-950 shadow-lg border-2 border-emerald-500 animate-pulse">
                  <MapPin className="w-4.5 h-4.5" />
                </div>
                <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-white dark:bg-slate-900 px-2 py-0.5 rounded-md border border-slate-150 dark:border-slate-800 shadow-xs whitespace-nowrap text-[9px] font-bold text-slate-700 dark:text-slate-300">
                  My Doorstep
                </div>
              </div>

              {/* Dynamic Moving motorcycle courier along simulated coordinates */}
              {/* Based on progress percent, we manually map positions on the SVG curve for simulation simplicity */}
              {(() => {
                // Approximate mapping coordinates along curve M 50,100 Q 150,80 150,220 T 350,220 T 450,100
                let x = 50;
                let y = 100;
                const pct = progressPercent;

                if (pct <= 20) {
                  // packing/placed: staying near store
                  x = 50 + (pct / 20) * 30;
                  y = 100 - (pct / 20) * 5;
                } else if (pct <= 50) {
                  // packed & out of store, moving down to Q curve
                  const t = (pct - 20) / 30;
                  x = 80 + t * 70;
                  y = 95 + t * 125;
                } else if (pct <= 80) {
                  // out for delivery, traveling center road
                  const t = (pct - 50) / 30;
                  x = 150 + t * 200;
                  y = 220;
                } else {
                  // arriving near home
                  const t = (pct - 80) / 20;
                  x = 350 + t * 100;
                  y = 220 - t * 120;
                }

                return (
                  <motion.div 
                    animate={{ left: `${(x / 500) * 90 + 5}%`, top: `${(y / 280) * 80 + 10}%` }}
                    transition={{ type: 'spring', stiffness: 40 }}
                    className="absolute z-20 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
                    id="live-tracking-motorcycle"
                  >
                    <div className="w-8 h-8 rounded-full bg-emerald-600 border-2 border-white dark:border-slate-900 flex items-center justify-center text-white shadow-xl">
                      <Navigation className="w-4 h-4 fill-current rotate-45" />
                    </div>
                    {/* Ring pulse */}
                    <div className="absolute w-12 h-12 rounded-full border border-emerald-500/30 animate-map-pulse pointer-events-none" />
                    
                    <span className="bg-slate-900 dark:bg-slate-800 text-white text-[8px] px-1.5 py-0.5 rounded-md mt-1 font-mono tracking-tighter whitespace-nowrap shadow-md">
                      Alex Cargo (Moving)
                    </span>
                  </motion.div>
                );
              })()}

              {/* Watermark platform text */}
              <div className="absolute bottom-3 right-4 opacity-15 dark:opacity-20 flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-[10px] font-display font-bold tracking-wider text-slate-400">QUICKCART MAPPING SERVICE</span>
              </div>
            </div>

            {/* Simulated Route controls helper sidebar for direct validation */}
            <div className="mt-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Developer Test Console</span>
                <span className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 block">Manually trigger order milestones instantly.</span>
              </div>
              <div className="flex flex-wrap gap-2 text-[10px] font-bold uppercase">
                <button
                  onClick={() => handleForceStatus('placed')}
                  className={`px-2.5 py-1.5 rounded-lg border transition-all ${
                    currentStatus === 'placed' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  1. Placed
                </button>
                <button
                  onClick={() => handleForceStatus('packed')}
                  className={`px-2.5 py-1.5 rounded-lg border transition-all ${
                    currentStatus === 'packed' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  2. Packed
                </button>
                <button
                  onClick={() => handleForceStatus('out_for_delivery')}
                  className={`px-2.5 py-1.5 rounded-lg border transition-all ${
                    currentStatus === 'out_for_delivery' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  3. Transit
                </button>
                <button
                  onClick={() => handleForceStatus('delivered')}
                  className={`px-2.5 py-1.5 rounded-lg border transition-all ${
                    currentStatus === 'delivered' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  4. Arrived
                </button>
              </div>
            </div>
          </div>

          {/* Customer Reviews Highlight Slider */}
          <div className="p-5 rounded-3xl bg-emerald-600/5 dark:bg-emerald-950/15 border border-emerald-500/10 flex items-center gap-4">
            <Award className="w-8 h-8 text-emerald-500 shrink-0 animate-pulse" />
            <div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">Super Delivery Guarantee Checklist</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-normal">
                If the courier fails to arrive within the stipulated 15-minute window or any of your fresh dairy/fruits is damaged, we will credit the full subtotal instantly.
              </p>
            </div>
          </div>

        </div>

        {/* Right Column: Progress steps & Courier Driver card */}
        <div className="space-y-6">
          
          {/* Progress Timeline Tracker */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-850 shadow-sm text-left">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-slate-100 mb-6">
              Fulfillment Timeline
            </h3>

            {/* Steps list */}
            <div className="space-y-6 relative pl-6 border-l-2 border-slate-100 dark:border-slate-800">
              {TIMELINE_STEPS.map((step, idx) => {
                const isCompleted = idx < activeIndex;
                const isActive = idx === activeIndex;
                const isPending = idx > activeIndex;

                return (
                  <div key={step.status} className="relative group">
                    {/* Node Dot overlay */}
                    <span className={`absolute -left-[31px] top-0.5 w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center transition-all ${
                      isCompleted 
                        ? 'bg-emerald-500 border-emerald-500 text-white' 
                        : isActive 
                        ? 'bg-white dark:bg-slate-950 border-emerald-500 animate-pulse' 
                        : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800'
                    }`}>
                      {isCompleted && <CheckCircle className="w-3.5 h-3.5 fill-current text-white stroke-emerald-500" />}
                    </span>

                    {/* Description Text block */}
                    <div>
                      <h4 className={`text-sm font-bold ${
                        isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-slate-100'
                      } ${isPending ? 'opacity-50' : ''}`}>
                        {step.label}
                      </h4>
                      <p className={`text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed ${
                        isPending ? 'opacity-40' : ''
                      }`}>
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Cost ETA box */}
            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Estimated Dropoff Time</span>
                <span className="text-xl font-display font-black text-slate-900 dark:text-slate-100 mt-0.5">
                  {etaMinutes > 0 ? `${etaMinutes} minutes` : 'Arrived at door!'}
                </span>
              </div>
            </div>
          </div>

          {/* Courier Driver Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-850 shadow-sm text-left space-y-5">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-slate-100">
              Assigned Delivery Executive
            </h3>

            {/* Driver Profile */}
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-100 border border-slate-100 dark:border-slate-800 shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80"
                  alt="Alex Carter"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">Alex Carter</h4>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5">
                  <span className="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 font-bold px-1.5 py-0.5 rounded text-[10px]">
                    ★ 4.9 Rating
                  </span>
                  <span>&bull;</span>
                  <span>1,420 safe rides</span>
                </div>
              </div>
            </div>

            {/* Contact options */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href="tel:+15550190"
                onClick={(e) => { e.preventDefault(); onAddToast('Mock Phone Call Initialized with Alex!', 'success'); }}
                className="py-2.5 rounded-xl border border-slate-150 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-950/50 flex items-center justify-center gap-2 text-xs font-semibold"
              >
                <Phone className="w-4 h-4 text-emerald-500" />
                Call Alex
              </a>
              <button
                onClick={() => onAddToast('Driver notified of active gate coordinates!', 'success')}
                className="py-2.5 rounded-xl border border-slate-150 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-950/50 flex items-center justify-center gap-2 text-xs font-semibold"
              >
                <Navigation className="w-4 h-4 text-teal-500" />
                Share GPS
              </button>
            </div>

            {/* Quick driver instructions notes */}
            <form onSubmit={handleSendDriverNote} className="space-y-2">
              <label htmlFor="driver-message-input" className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                Send instructions to Alex
              </label>
              <div className="relative">
                <input
                  id="driver-message-input"
                  type="text"
                  placeholder='e.g. "Leave package with guard"'
                  value={driverMessage}
                  onChange={(e) => setDriverMessage(e.target.value)}
                  className="w-full pl-3 pr-10 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
                <button
                  type="submit"
                  className="absolute inset-y-1.5 right-1.5 w-8 h-8 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg flex items-center justify-center shadow-xs transition-colors"
                  aria-label="Send message to courier"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>

        </div>

      </div>

    </div>
  );
}
