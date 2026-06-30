import { Zap, Mail, Phone, MapPin, Twitter, Instagram, Facebook, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onCategorySelect: (id: string) => void;
}

export default function Footer({ onCategorySelect }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        
        {/* Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 sm:gap-10 text-left">
          
          {/* Logo & Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xl font-display font-bold text-white tracking-tight">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white shadow-md">
                <Zap className="w-4.5 h-4.5 fill-white stroke-none" />
              </div>
              <span>Quick<span className="text-emerald-500 font-medium">Cart</span></span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              QuickCart is your neighborhood's high-efficiency instant grocery marketplace. We stock premium fresh produce, daily dairy essentials, artisanal baking, and green household goods. Prepared in under 3 minutes, dispatched instantly to your door.
            </p>
            <div className="flex gap-3.5 pt-2">
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-emerald-600 hover:text-white transition-colors flex items-center justify-center text-slate-400" aria-label="Twitter handle">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-emerald-600 hover:text-white transition-colors flex items-center justify-center text-slate-400" aria-label="Instagram handle">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-emerald-600 hover:text-white transition-colors flex items-center justify-center text-slate-400" aria-label="Facebook handle">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Categories Quick Links */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-4 font-display">
              Popular Aisles
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button onClick={() => onCategorySelect('fruits-veg')} className="hover:text-emerald-400 transition-colors">
                  Fresh Fruits & Vegetables
                </button>
              </li>
              <li>
                <button onClick={() => onCategorySelect('dairy-eggs')} className="hover:text-emerald-400 transition-colors">
                  Dairy, Bread & Farm Eggs
                </button>
              </li>
              <li>
                <button onClick={() => onCategorySelect('snacks-munchies')} className="hover:text-emerald-400 transition-colors">
                  Snacks & Crunchy Munchies
                </button>
              </li>
              <li>
                <button onClick={() => onCategorySelect('beverages')} className="hover:text-emerald-400 transition-colors">
                  Cold Brews & Soda Beverages
                </button>
              </li>
              <li>
                <button onClick={() => onCategorySelect('bakery')} className="hover:text-emerald-400 transition-colors">
                  Artisanal Warm Bakeries
                </button>
              </li>
            </ul>
          </div>

          {/* Corporate Support */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-4 font-display">
              Corporate Support
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Fulfillment Support Center</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Freshness Refund Guarantee</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Micro-Store Neighborhood Mapping</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Fulfillment Courier Careers</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Terms of Secure Service</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-4 font-display">
              Fulfillment Central
            </h4>
            <ul className="space-y-3.5 text-xs text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>QuickCart HQ Darkstore #1, 105 Premium Logistics Avenue, Central District, 10001</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-teal-500 shrink-0" />
                <a href="mailto:support@quickcart-groceries.com" className="hover:text-emerald-400 transition-colors">
                  support@quickcart-groceries.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <a href="tel:+15550199" className="hover:text-emerald-400 transition-colors">
                  +1 (555) 0199 (Support Hotline)
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} QuickCart Logistics Inc. Prepared in 3 minutes, arrived in 15.
          </div>
          
          <div className="flex items-center gap-1.5 bg-slate-950 p-2 rounded-xl border border-slate-800">
            <ShieldCheck className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
            <span className="text-[10px] tracking-wide text-slate-450 uppercase font-bold">
              PCI-DSS Security Audited
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
