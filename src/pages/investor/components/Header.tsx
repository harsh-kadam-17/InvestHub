import { Search, User, TrendingUp, ArrowLeft, Menu } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onBack?: () => void;
  onOpenFilters?: () => void;
}

export function Header({ searchQuery, onSearchChange, onBack, onOpenFilters }: HeaderProps) {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Navigation */}
          <div className="flex items-center gap-4 sm:gap-12">
            {onBack ? (
              <button
                onClick={onBack}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="font-medium hidden sm:inline">Back</span>
              </button>
            ) : (
              <>
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/30">
                    <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                    InvestHub
                  </span>
                </div>
                
                <nav className="hidden lg:flex items-center gap-8">
                  <a href="#" className="text-slate-900 font-medium hover:text-blue-600 transition-colors">
                    Advisors
                  </a>
                  <a href="#" className="text-slate-600 hover:text-blue-600 transition-colors">
                    Rankings
                  </a>
                  <a href="#" className="text-slate-600 hover:text-blue-600 transition-colors">
                    Compare
                  </a>
                  <a href="#" className="text-slate-600 hover:text-blue-600 transition-colors">
                    Categories
                  </a>
                  <a href="#" className="text-slate-600 hover:text-blue-600 transition-colors">
                    About
                  </a>
                </nav>
              </>
            )}
          </div>

          {/* Search & Profile */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Mobile Filter Button */}
            {onOpenFilters && (
              <button
                onClick={onOpenFilters}
                className="lg:hidden w-10 h-10 bg-slate-100 hover:bg-slate-200 rounded-xl flex items-center justify-center transition-colors"
              >
                <Menu className="w-5 h-5 text-slate-600" />
              </button>
            )}

            {/* Search */}
            <div className="relative hidden sm:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search advisors by name or email"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-12 pr-4 py-2.5 w-64 lg:w-80 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-400"
              />
            </div>

            {/* Mobile Search Icon */}
            <button className="sm:hidden w-10 h-10 bg-slate-100 hover:bg-slate-200 rounded-xl flex items-center justify-center transition-colors">
              <Search className="w-5 h-5 text-slate-600" />
            </button>
            
            <button className="w-10 h-10 sm:w-11 sm:h-11 bg-slate-100 hover:bg-slate-200 rounded-xl flex items-center justify-center transition-colors group">
              <User className="w-5 h-5 text-slate-600 group-hover:text-slate-900" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}