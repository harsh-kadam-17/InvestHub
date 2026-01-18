import { SlidersHorizontal, X } from 'lucide-react';

interface Filters {
  category: string[];
  riskLevel: string[];
  verified: boolean;
  experienceMin: number;
  roiMin: number;
}

interface FilterSidebarProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  isMobile?: boolean;
  onClose?: () => void;
}

const categories = [
  'Equity',
  'Intraday',
  'Swing Trading',
  'Options',
  'Crypto',
  'Forex',
  'Long-term Investing'
];

const riskLevels = ['Low', 'Medium', 'High'];

export function FilterSidebar({ filters, onFiltersChange, sortBy, onSortChange, isMobile, onClose }: FilterSidebarProps) {
  const toggleCategory = (category: string) => {
    const newCategories = filters.category.includes(category)
      ? filters.category.filter(c => c !== category)
      : [...filters.category, category];
    onFiltersChange({ ...filters, category: newCategories });
  };

  const toggleRiskLevel = (level: string) => {
    const newLevels = filters.riskLevel.includes(level)
      ? filters.riskLevel.filter(l => l !== level)
      : [...filters.riskLevel, level];
    onFiltersChange({ ...filters, riskLevel: newLevels });
  };

  const clearFilters = () => {
    onFiltersChange({
      category: [],
      riskLevel: [],
      verified: false,
      experienceMin: 0,
      roiMin: 0
    });
  };

  const hasActiveFilters = 
    filters.category.length > 0 || 
    filters.riskLevel.length > 0 || 
    filters.verified || 
    filters.experienceMin > 0 || 
    filters.roiMin > 0;

  return (
    <aside className={isMobile ? 'w-full' : 'w-80 flex-shrink-0'}>
      <div className={`bg-white rounded-2xl shadow-sm border border-slate-200 p-6 ${isMobile ? '' : 'sticky top-28'}`}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-slate-600" />
            <h2 className="font-semibold text-slate-900">Filters & Sort</h2>
          </div>
          <div className="flex items-center gap-2">
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
              >
                Clear all
              </button>
            )}
            {isMobile && onClose && (
              <button
                onClick={onClose}
                className="w-8 h-8 bg-slate-100 hover:bg-slate-200 rounded-lg flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            )}
          </div>
        </div>

        {/* Sort Options */}
        <div className="mb-6 pb-6 border-b border-slate-200">
          <label className="block text-sm font-medium text-slate-700 mb-3">
            Sort By
          </label>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          >
            <option value="ranking">Top Ranked</option>
            <option value="rating">Highest Rated</option>
            <option value="roi-high">Highest ROI</option>
            <option value="roi-low">Lowest Risk</option>
            <option value="name-az">Name (A-Z)</option>
            <option value="name-za">Name (Z-A)</option>
          </select>
        </div>

        {/* Category Filter */}
        <div className="mb-6 pb-6 border-b border-slate-200">
          <label className="block text-sm font-medium text-slate-700 mb-3">
            Trading Category
          </label>
          <div className="space-y-2">
            {categories.map(category => (
              <label key={category} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.category.includes(category)}
                  onChange={() => toggleCategory(category)}
                  className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-sm text-slate-700 group-hover:text-slate-900 transition-colors">
                  {category}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Risk Level Filter */}
        <div className="mb-6 pb-6 border-b border-slate-200">
          <label className="block text-sm font-medium text-slate-700 mb-3">
            Risk Level
          </label>
          <div className="space-y-2">
            {riskLevels.map(level => (
              <label key={level} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.riskLevel.includes(level)}
                  onChange={() => toggleRiskLevel(level)}
                  className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-sm text-slate-700 group-hover:text-slate-900 transition-colors flex items-center gap-2">
                  {level}
                  <span className={`w-2 h-2 rounded-full ${
                    level === 'Low' ? 'bg-green-500' :
                    level === 'Medium' ? 'bg-yellow-500' :
                    'bg-red-500'
                  }`} />
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Experience Filter */}
        <div className="mb-6 pb-6 border-b border-slate-200">
          <label className="block text-sm font-medium text-slate-700 mb-3">
            Minimum Experience
          </label>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min="0"
              max="20"
              step="1"
              value={filters.experienceMin}
              onChange={(e) => onFiltersChange({ ...filters, experienceMin: parseInt(e.target.value) })}
              className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <span className="text-sm font-medium text-slate-900 w-12 text-right">
              {filters.experienceMin}+ yrs
            </span>
          </div>
        </div>

        {/* ROI Filter */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-3">
            Minimum ROI
          </label>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min="0"
              max="200"
              step="10"
              value={filters.roiMin}
              onChange={(e) => onFiltersChange({ ...filters, roiMin: parseInt(e.target.value) })}
              className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <span className="text-sm font-medium text-slate-900 w-12 text-right">
              {filters.roiMin}%
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}