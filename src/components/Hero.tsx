import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Zap, Gift, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onCtaClick: () => void;
}

const HERO_SLIDES = [
  {
    id: 1,
    badge: '⚡ Instant Neighborhood Delivery',
    title: 'Your daily grocery essentials, delivered in 15 minutes',
    subtitle: 'From organic farms and local bakeries right to your doorstep. Zero substitutions, pure quality.',
    cta: 'Shop Fresh Now',
    bgGradient: 'from-emerald-500/10 via-teal-400/5 to-transparent',
    illustration: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80',
    colorCode: 'emerald'
  },
  {
    id: 2,
    badge: '🎁 First Order Exclusive',
    title: 'Enjoy FREE delivery & 20% off your first checkout',
    subtitle: 'No minimum order value. Use code WELCOME20 at checkout for instant savings across all categories.',
    cta: 'Claim Offer',
    bgGradient: 'from-amber-500/10 via-orange-400/5 to-transparent',
    illustration: 'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?w=800&auto=format&fit=crop&q=80',
    colorCode: 'amber'
  },
  {
    id: 3,
    badge: '🥐 Fresh Morning Bakery',
    title: 'Crusty hot sourdough & buttery croissants daily',
    subtitle: 'Baked at sunrise by local artisans and dispatched warm. Savor true gourmet breakfasts every single day.',
    cta: 'Explore Bakery',
    bgGradient: 'from-yellow-600/10 via-amber-500/5 to-transparent',
    illustration: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&auto=format&fit=crop&q=80',
    colorCode: 'yellow'
  }
];

export default function Hero({ onCtaClick }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const slide = HERO_SLIDES[currentSlide];

  return (
    <section className="relative overflow-hidden pt-4 pb-8 sm:pb-12 bg-[#F4F7F5] dark:bg-[#0b0f19] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Banner Slider */}
        <div className={`relative rounded-3xl overflow-hidden bg-gradient-to-r ${slide.bgGradient} border border-slate-200/85 dark:border-slate-800/85 bg-white dark:bg-slate-900 shadow-sm min-h-[420px] sm:min-h-[480px] flex items-center`}>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
              className="grid md:grid-cols-2 gap-8 p-8 sm:p-12 items-center w-full"
            >
              {/* Content Side */}
              <div className="z-10 text-left">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
                  slide.colorCode === 'emerald'
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : slide.colorCode === 'amber'
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                    : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-950/60 dark:text-yellow-300'
                }`}>
                  <Zap className="w-3.5 h-3.5 fill-current" />
                  {slide.badge}
                </span>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-slate-900 dark:text-slate-100 tracking-tight mt-4 leading-tight">
                  {slide.title}
                </h1>

                <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-4 max-w-lg leading-relaxed font-normal">
                  {slide.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <button
                    onClick={onCtaClick}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-semibold shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20 transition-all hover:-translate-y-0.5"
                    id={`hero-cta-btn-${slide.id}`}
                  >
                    {slide.cta}
                  </button>
                  <button
                    onClick={onCtaClick}
                    className="px-6 py-3 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-750 font-semibold border border-slate-150 dark:border-slate-700 transition-all"
                  >
                    Browse Categories
                  </button>
                </div>
              </div>

              {/* Graphic/Image Side */}
              <div className="hidden md:flex relative justify-center h-[300px] lg:h-[350px]">
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-transparent rounded-full blur-2xl opacity-60" />
                <img
                  src={slide.illustration}
                  alt="QuickCart Groceries Offer"
                  className="rounded-2xl shadow-2xl object-cover h-full w-[85%] border-4 border-white dark:border-slate-800 rotate-1 hover:rotate-0 transition-transform duration-500"
                  id={`hero-banner-image-${slide.id}`}
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider Controls */}
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 dark:bg-slate-800/90 hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-150 dark:border-slate-700 shadow-md flex items-center justify-center transition-all z-20"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 dark:bg-slate-800/90 hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-150 dark:border-slate-700 shadow-md flex items-center justify-center transition-all z-20"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentSlide ? 'w-6 bg-emerald-500' : 'w-2 bg-slate-300 dark:bg-slate-700'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-8">
          <div className="flex items-center gap-4 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
              <Zap className="w-6 h-6 fill-current" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">Super-Speed 15m Delivery</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Dispatched from neighborhood micro-stores</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-950/40 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">Absolute Freshness Guarantee</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">100% organic farm stock refreshed daily</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/40 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
              <Gift className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">Eco-Friendly Packagings</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">No single-use plastics. Returnable glass bottles.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
