import { SlidersHorizontal, X } from 'lucide-react';
import type { Filters } from '../types';

interface FilterPanelProps {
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
  'Futures',
  'Crypto',
  'Forex',
  'Long-term Investing'
];

const riskLevels = ['Low', 'Medium', 'High'];
const experienceRanges = ['0-2', '3-5', '5+'];

export function FilterPanel({ filters, onFiltersChange, sortBy, onSortChange, isMobile, onClose }: FilterPanelProps) {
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

  const toggleExperience = (range: string) => {
    const newRanges = filters.experienceRange.includes(range)
      ? filters.experienceRange.filter(r => r !== range)
      : [...filters.experienceRange, range];
    onFiltersChange({ ...filters, experienceRange: newRanges });
  };

  const clearFilters = () => {
    onFiltersChange({
      category: [],
      riskLevel: [],
      verified: false,
      experienceRange: [],
      roiMin: 0,
      roiMax: 300,
      winRateMin: 0,
      winRateMax: 100,
      subscriptionType: []
    });
  };

  const hasActiveFilters = 
    filters.category.length > 0 || 
    filters.riskLevel.length > 0 || 
    filters.experienceRange.length > 0 ||
    filters.roiMin > 0 ||
    filters.roiMax < 300 ||
    filters.winRateMin > 0 ||
    filters.winRateMax < 100;

  return (
    <div className={`${isMobile ? 'w-full' : 'w-64'} flex-shrink-0`}>
      {isMobile && (
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Filters</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>
      )}
      <div className={`bg-slate-900 border border-slate-800 rounded-2xl p-6 ${isMobile ? '' : ''}`}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-blue-400" />
            <h2 className="font-semibold text-white">Filters & Sort</h2>
          </div>
          <div className="flex items-center gap-2">
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="text-sm text-blue-400 hover:text-blue-300 font-medium transition-colors"
              >
                Reset
              </button>
            )}
            {isMobile && onClose && (
              <button
                onClick={onClose}
                className="w-8 h-8 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            )}
          </div>
        </div>

        {/* Sort */}
        <div className="mb-6 pb-6 border-b border-slate-800">
          <label className="block text-sm font-medium text-slate-300 mb-3">
            Sort By
          </label>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-white text-sm"
          >
            <option value="ranking">Top Ranked</option>
            <option value="rating">Highest Rated</option>
            <option value="roi-high">Highest ROI</option>
            <option value="roi-low">Lowest Risk</option>
            <option value="name-az">Name (A-Z)</option>
            <option value="name-za">Name (Z-A)</option>
          </select>
        </div>

        {/* Category */}
        <div className="mb-6 pb-6 border-b border-slate-800">
          <label className="block text-sm font-medium text-slate-300 mb-3">
            Trading Category
          </label>
          <div className="space-y-2">
            {categories.map(category => (
              <label key={category} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.category.includes(category)}
                  onChange={() => toggleCategory(category)}
                  className="w-4 h-4 text-blue-600 bg-slate-800 border-slate-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-sm text-slate-400 group-hover:text-slate-200 transition-colors">
                  {category}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Risk Level */}
        <div className="mb-6 pb-6 border-b border-slate-800">
          <label className="block text-sm font-medium text-slate-300 mb-3">
            Risk Level
          </label>
          <div className="space-y-2">
            {riskLevels.map(level => (
              <label key={level} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.riskLevel.includes(level)}
                  onChange={() => toggleRiskLevel(level)}
                  className="w-4 h-4 text-blue-600 bg-slate-800 border-slate-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-sm text-slate-400 group-hover:text-slate-200 transition-colors flex items-center gap-2">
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

        {/* Experience */}
        <div className="mb-6 pb-6 border-b border-slate-800">
          <label className="block text-sm font-medium text-slate-300 mb-3">
            Experience
          </label>
          <div className="space-y-2">
            {experienceRanges.map(range => (
              <label key={range} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.experienceRange.includes(range)}
                  onChange={() => toggleExperience(range)}
                  className="w-4 h-4 text-blue-600 bg-slate-800 border-slate-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-sm text-slate-400 group-hover:text-slate-200 transition-colors">
                  {range === '0-2' ? '0-2 years' : range === '3-5' ? '3-5 years' : '5+ years'}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* ROI Range */}
        <div className="mb-6 pb-6 border-b border-slate-800">
          <label className="block text-sm font-medium text-slate-300 mb-3">
            ROI Range: {filters.roiMin}% - {filters.roiMax}%
          </label>
          <div className="px-2">
            <input
              type="range"
              min="0"
              max="300"
              step="10"
              value={filters.roiMin}
              onChange={(e) => {
                const newMin = parseInt(e.target.value);
                onFiltersChange({ 
                  ...filters, 
                  roiMin: newMin,
                  roiMax: Math.max(newMin, filters.roiMax)
                });
              }}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600 mb-2"
            />
            <input
              type="range"
              min="0"
              max="300"
              step="10"
              value={filters.roiMax}
              onChange={(e) => {
                const newMax = parseInt(e.target.value);
                onFiltersChange({ 
                  ...filters, 
                  roiMin: Math.min(newMax, filters.roiMin),
                  roiMax: newMax
                });
              }}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>
        </div>

        {/* Win Rate Range */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-300 mb-3">
            Win Rate Range: {filters.winRateMin}% - {filters.winRateMax}%
          </label>
          <div className="px-2">
            <input
              type="range"
              min="0"
              max="100"
              value={filters.winRateMin}
              onChange={(e) => {
                const newMin = parseInt(e.target.value);
                onFiltersChange({ 
                  ...filters, 
                  winRateMin: newMin,
                  winRateMax: Math.max(newMin, filters.winRateMax)
                });
              }}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600 mb-2"
            />
            <input
              type="range"
              min="0"
              max="100"
              value={filters.winRateMax}
              onChange={(e) => {
                const newMax = parseInt(e.target.value);
                onFiltersChange({ 
                  ...filters, 
                  winRateMin: Math.min(newMax, filters.winRateMin),
                  winRateMax: newMax
                });
              }}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>
        </div>

        {/* Clear All Filters Button */}
        <button
          onClick={clearFilters}
          className="w-full px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors shadow-lg shadow-blue-600/30"
        >
          Clear All Filters
        </button>
      </div>
    </div>
  );
}