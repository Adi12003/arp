import { Star } from 'lucide-react';
import { Review } from '../types';

interface ReviewsProps {
  reviews: Review[];
}

export default function Reviews({ reviews }: ReviewsProps) {
  return (
    <section className="py-12 sm:py-16 bg-[#F4F7F5] dark:bg-[#0b0f19] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-xl mx-auto mb-10 sm:mb-12">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-100/60 dark:bg-emerald-950/40 px-3 py-1 rounded-full uppercase tracking-wider">
            Verified Experiences
          </span>
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-slate-100 tracking-tight mt-3">
            Audited Customer Reviews
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            See why over 10,000 households choose QuickCart for their daily pantry requirements.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 shadow-xs hover:shadow-sm transition-shadow flex flex-col justify-between text-left"
              id={`review-card-${rev.id}`}
            >
              <div>
                {/* Rating */}
                <div className="flex text-amber-500 gap-0.5 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < rev.rating ? 'fill-current' : 'opacity-20'
                      }`}
                    />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-sm text-slate-500 dark:text-slate-400 italic leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>

              {/* Profile info */}
              <div className="flex items-center gap-3.5 mt-6 pt-4 border-t border-slate-100 dark:border-slate-850">
                <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 bg-slate-100 border border-slate-100 dark:border-slate-800">
                  <img
                    src={rev.avatar}
                    alt={rev.userName}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-900 dark:text-slate-100">
                    {rev.userName}
                  </h4>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500">
                    {rev.date} &bull; Verified QuickCart Patron
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
