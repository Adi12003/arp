import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { FAQItem } from '../types';

interface FAQsProps {
  faqs: FAQItem[];
}

export default function FAQs({ faqs }: FAQsProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="py-12 sm:py-16 bg-[#F4F7F5] dark:bg-[#0b0f19] transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        
        <div className="text-center max-w-xl mx-auto mb-10 sm:mb-12">
          <span className="text-xs font-bold text-teal-600 dark:text-teal-400 bg-teal-100/60 dark:bg-teal-950/40 px-3 py-1 rounded-full uppercase tracking-wider">
            Clear Explanations
          </span>
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-slate-100 tracking-tight mt-3">
            Frequently Asked Questions
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            Have questions about dark stores, shipping rates, freshness guarantees, or delivery coverage?
          </p>
        </div>

        {/* Accordions Container */}
        <div className="space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-150/80 dark:border-slate-850 hover:border-emerald-500/10 dark:hover:border-emerald-500/15 shadow-xs transition-colors overflow-hidden"
                id={`faq-item-${idx}`}
              >
                {/* Trigger Button Header */}
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left font-semibold text-sm sm:text-base text-slate-900 dark:text-slate-100 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                    <span>{faq.question}</span>
                  </div>
                  <span className="text-slate-400 shrink-0">
                    {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </span>
                </button>

                {/* Animated content body panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-5 pb-5 pt-1 text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed border-t border-slate-100 dark:border-slate-850">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
