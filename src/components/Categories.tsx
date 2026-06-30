import React from 'react';
import * as Icons from 'lucide-react';
import { Category } from '../types';

interface CategoriesProps {
  categories: Category[];
  selectedCategoryId: string;
  onCategorySelect: (id: string) => void;
}

// Helper to resolve icon from string
function resolveIcon(iconName: string): React.ComponentType<{ className?: string }> {
  const IconComponent = (Icons as any)[iconName];
  return IconComponent || Icons.HelpCircle;
}

export default function Categories({
  categories,
  selectedCategoryId,
  onCategorySelect
}: CategoriesProps) {
  return (
    <div className="py-6 sm:py-8 bg-[#F4F7F5] dark:bg-[#0b0f19] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800/80 shadow-xs">
          <div className="flex flex-col gap-2 text-left">
            <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-950 dark:text-slate-50">
              Browse Categories
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Select a category to filter through our instant shelf stock.
            </p>
          </div>

          {/* Scrollable Category Row / Grid on large screens */}
          <div className="mt-6 flex gap-4 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-4 lg:grid-cols-8 scroll-smooth">
            {categories.map((cat) => {
              const Icon = resolveIcon(cat.iconName);
              const isActive = selectedCategoryId === cat.id;
              
              return (
                <button
                  key={cat.id}
                  onClick={() => onCategorySelect(cat.id)}
                  className={`flex-none w-32 sm:w-auto p-4 rounded-2xl border transition-all duration-200 flex flex-col items-center justify-center text-center group cursor-pointer ${
                    isActive
                      ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/30 text-slate-950 dark:text-slate-50 shadow-sm'
                      : 'border-slate-200/60 dark:border-slate-800/80 bg-slate-50/40 dark:bg-slate-900/50 hover:bg-slate-100/40 dark:hover:bg-slate-900/80 text-slate-600 dark:text-slate-300 hover:-translate-y-0.5'
                  }`}
                  id={`category-btn-${cat.id}`}
                >
                  {/* Icon Wrapper */}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-tr ${cat.colorClass} mb-3 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 shrink-0" />
                  </div>

                  {/* Name */}
                  <span className="text-xs sm:text-sm font-bold tracking-tight line-clamp-2">
                    {cat.name}
                  </span>

                  {/* Tiny Badge or dot if active */}
                  {isActive && (
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
