import { Smartphone, Apple, Play, Zap, ShieldCheck } from 'lucide-react';

export default function DownloadApp() {
  return (
    <section className="py-12 sm:py-16 bg-[#F4F7F5] dark:bg-[#0b0f19] transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-r from-emerald-600 to-teal-500 rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-sm text-left flex flex-col md:flex-row items-center justify-between gap-8">
          
          {/* Decorative design abstract balls */}
          <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full bg-white/5 pointer-events-none" />
          <div className="absolute -bottom-20 -right-10 w-60 h-60 rounded-full bg-white/5 pointer-events-none" />

          {/* Left Text details */}
          <div className="max-w-xl z-10 text-white">
            <span className="inline-flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase mb-4">
              <Smartphone className="w-3.5 h-3.5 shrink-0" />
              QuickCart Native Mobile
            </span>

            <h3 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
              Instant grocery shopping in your pocket
            </h3>
            
            <p className="text-sm text-emerald-50/90 mt-4 leading-relaxed font-normal">
              Download our highly optimized iOS or Android app to unlock exclusive mobile coupons, real-time push tracking notifications, and one-tap reordering.
            </p>

            {/* List key perks */}
            <div className="mt-6 space-y-3.5 text-xs text-emerald-50">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded bg-white/10 flex items-center justify-center shrink-0">
                  <Zap className="w-3 h-3 fill-current" />
                </div>
                <span>One-tap Checkout with Apple Pay & Google Pay</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded bg-white/10 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-3 h-3" />
                </div>
                <span>Live push delivery alerts so you never miss a courier</span>
              </div>
            </div>

            {/* App buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              <button 
                onClick={() => console.log('App store download trigger')}
                className="flex items-center gap-2 bg-slate-950 text-white px-5 py-2.5 rounded-xl hover:bg-slate-900 transition-colors shadow-lg shadow-slate-950/20 text-xs font-bold cursor-pointer"
              >
                <Apple className="w-4.5 h-4.5 text-white" />
                <div className="text-left">
                  <div className="text-[9px] text-slate-400 font-normal">Download on the</div>
                  <div className="leading-none mt-0.5">App Store</div>
                </div>
              </button>

              <button 
                onClick={() => console.log('Play store download trigger')}
                className="flex items-center gap-2 bg-slate-950 text-white px-5 py-2.5 rounded-xl hover:bg-slate-900 transition-colors shadow-lg shadow-slate-950/20 text-xs font-bold cursor-pointer"
              >
                <Play className="w-4.5 h-4.5 text-emerald-500 fill-emerald-500 stroke-none" />
                <div className="text-left">
                  <div className="text-[9px] text-slate-400 font-normal">GET IT ON</div>
                  <div className="leading-none mt-0.5">Google Play</div>
                </div>
              </button>
            </div>
          </div>

          {/* Right Mock QR Graphic */}
          <div className="shrink-0 bg-white/10 p-5 rounded-2xl border border-white/10 backdrop-blur-md flex flex-col items-center justify-center text-center z-10 max-w-[200px]">
            {/* Simple simulated vector QR */}
            <div className="w-32 h-32 bg-white rounded-xl p-2.5 flex items-center justify-center">
              <div className="w-full h-full bg-slate-100 border-4 border-slate-900 rounded-lg flex items-center justify-center font-mono text-[9px] text-slate-900 font-bold tracking-tight">
                [ QR CODE ]
              </div>
            </div>
            <span className="text-white text-[10px] font-bold mt-3 block">
              Scan to Download iOS/Android
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
