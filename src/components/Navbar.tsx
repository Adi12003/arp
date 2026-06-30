import { useState } from 'react';
import { 
  ShoppingBag, 
  Search, 
  MapPin, 
  Sun, 
  Moon, 
  Heart, 
  ChevronDown, 
  X, 
  Menu,
  Zap
} from 'lucide-react';

interface NavbarProps {
  wishlistCount: number;
  cartItemCount: number;
  cartTotal: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onCartClick: () => void;
  onWishlistClick: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  selectedLocation: { name: string; address: string };
  setSelectedLocation: (loc: { name: string; address: string }) => void;
}

const POPULAR_LOCATIONS = [
  { name: 'Downtown Core', address: '455 Premium Retail Ave, Central District' },
  { name: 'Greenwood Suburbs', address: '12 Gardenia Lane, Sector 4' },
  { name: 'Westend Heights', address: 'Tower B, Skyrise Apartments, West Ridge' },
  { name: 'Sunset Valley', address: '88 Meadowbrook Road, Valley View' }
];

export default function Navbar({
  wishlistCount,
  cartItemCount,
  cartTotal,
  searchQuery,
  setSearchQuery,
  onCartClick,
  onWishlistClick,
  theme,
  toggleTheme,
  selectedLocation,
  setSelectedLocation
}: NavbarProps) {
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-6 shrink-0">
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); setSearchQuery(''); }}
              className="flex items-center gap-2 text-xl sm:text-2xl font-display font-bold text-emerald-600 dark:text-emerald-500 tracking-tight"
              id="navbar-logo"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white shadow-md shadow-emerald-500/20">
                <Zap className="w-5 h-5 sm:w-6 sm:h-6 fill-white stroke-none" />
              </div>
              <span>Quick<span className="text-slate-800 dark:text-slate-100 font-medium">Cart</span></span>
            </a>

            {/* Location Selector */}
            <button
              onClick={() => setIsLocationModalOpen(true)}
              className="hidden md:flex items-center gap-2 text-left hover:bg-slate-50 dark:hover:bg-slate-900 p-2 rounded-xl transition-all border border-transparent hover:border-slate-100 dark:hover:border-slate-800"
              id="location-selector-btn"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="max-w-[150px] lg:max-w-[200px]">
                <div className="flex items-center gap-1 font-semibold text-xs text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                  <span>Deliver in 15 mins</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </div>
                <div className="text-sm font-medium text-slate-700 dark:text-slate-300 truncate">
                  {selectedLocation.name}
                </div>
              </div>
            </button>
          </div>

          {/* Search Bar - Center */}
          <div className="hidden sm:flex flex-1 max-w-lg relative">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              placeholder='Search "fresh apples", "organic milk", "sourdough bread"...'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 dark:focus:border-emerald-400 text-sm transition-all shadow-inner"
              id="search-input-desktop"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            {/* Dark Mode */}
            <button
              onClick={toggleTheme}
              className="w-10 h-10 rounded-xl flex items-center justify-center border border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-950 transition-colors"
              aria-label="Toggle dark mode"
              id="theme-toggle-btn"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Wishlist Button */}
            <button
              onClick={onWishlistClick}
              className="w-10 h-10 rounded-xl flex items-center justify-center border border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-950 transition-colors relative"
              aria-label="View Wishlist"
              id="wishlist-toggle-btn"
            >
              <Heart className={`w-5 h-5 ${wishlistCount > 0 ? 'fill-rose-500 stroke-rose-500' : ''}`} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white dark:border-slate-950 animate-bounce">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={onCartClick}
              className="h-10 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-semibold flex items-center gap-2 shadow-md shadow-emerald-500/10 hover:shadow-emerald-500/20 transition-all hover:-translate-y-0.5"
              id="cart-summary-btn"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              <span className="text-sm hidden sm:inline">
                {cartItemCount > 0 ? `${cartItemCount} items` : 'My Cart'}
              </span>
              {cartItemCount > 0 && (
                <span className="pl-2 border-l border-white/20 text-xs sm:text-sm font-bold">
                  ${cartTotal.toFixed(2)}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-10 h-10 md:hidden rounded-xl flex items-center justify-center border border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-950"
              aria-label="Toggle mobile menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

        </div>

        {/* Mobile Search - Sticky under navbar on mobile */}
        <div className="px-4 pb-3 sm:hidden border-b border-slate-100 dark:border-slate-900 bg-white dark:bg-slate-950">
          <div className="relative">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder='Search groceries, bakery, personal care...'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-9 py-2 rounded-xl border border-slate-200 dark:border-slate-850 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-xs"
              id="search-input-mobile"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-3 flex items-center text-slate-400"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Location Modal */}
      {isLocationModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div 
            className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-200"
            id="location-picker-modal"
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-display font-bold text-slate-900 dark:text-slate-100">
                  Select Delivery Location
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  We currently offer high-speed delivery in these sectors.
                </p>
              </div>
              <button
                onClick={() => setIsLocationModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {POPULAR_LOCATIONS.map((loc) => (
                <button
                  key={loc.name}
                  onClick={() => {
                    setSelectedLocation(loc);
                    setIsLocationModalOpen(false);
                  }}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3 hover:bg-slate-50 dark:hover:bg-slate-950/50 ${
                    selectedLocation.name === loc.name
                      ? 'border-emerald-500 bg-emerald-50/20 dark:bg-emerald-950/20 text-slate-900 dark:text-slate-100'
                      : 'border-slate-150 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <MapPin className={`w-5 h-5 shrink-0 mt-0.5 ${
                    selectedLocation.name === loc.name ? 'text-emerald-500' : 'text-slate-400'
                  }`} />
                  <div>
                    <div className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                      {loc.name}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {loc.address}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 text-xs text-slate-500 dark:text-slate-400 text-center">
              📍 More neighborhoods and delivery coverage coming very soon!
            </div>
          </div>
        </div>
      )}

      {/* Mobile Sidebar Navigation */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex justify-end">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs" 
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Drawer content */}
          <div className="relative w-80 max-w-full bg-white dark:bg-slate-900 h-full p-6 flex flex-col justify-between shadow-2xl border-l border-slate-100 dark:border-slate-800">
            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="font-display font-bold text-lg text-emerald-600 dark:text-emerald-500">
                  QuickCart Settings
                </span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1 rounded-lg text-slate-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Delivery info in Sidebar */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 mb-6">
                <div className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-1">
                  Active Delivery Area
                </div>
                <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200">
                  <MapPin className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span className="text-sm font-semibold truncate">{selectedLocation.name}</span>
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 ml-6 truncate">
                  {selectedLocation.address}
                </div>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsLocationModalOpen(true);
                  }}
                  className="mt-3 text-xs text-emerald-600 dark:text-emerald-400 font-semibold hover:underline"
                >
                  Change Location
                </button>
              </div>

              {/* Navigation list */}
              <div className="space-y-4">
                <button
                  onClick={() => { setIsMobileMenuOpen(false); onWishlistClick(); }}
                  className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-950 flex items-center gap-3 text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  <Heart className="w-5 h-5 text-rose-500 shrink-0" />
                  <span>My Wishlist ({wishlistCount})</span>
                </button>
                <button
                  onClick={() => { setIsMobileMenuOpen(false); onCartClick(); }}
                  className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-950 flex items-center gap-3 text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  <ShoppingBag className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span>My Shopping Cart ({cartItemCount})</span>
                </button>
                <button
                  onClick={toggleTheme}
                  className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-950 flex items-center gap-3 text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="w-5 h-5 text-amber-500 shrink-0" />
                      <span>Switch to Light Mode</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-5 h-5 text-slate-500 shrink-0" />
                      <span>Switch to Dark Mode</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="text-center text-xs text-slate-400 dark:text-slate-500 border-t border-slate-100 dark:border-slate-800 pt-4">
              QuickCart Grocery Delivery v1.1.0
            </div>
          </div>
        </div>
      )}
    </>
  );
}
