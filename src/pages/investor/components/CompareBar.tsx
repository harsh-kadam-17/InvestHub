import { X, ArrowRight } from 'lucide-react';
import type { Advisor } from '../types';

interface CompareBarProps {
  selectedAdvisors: Advisor[];
  onRemove: (id: string) => void;
  onClear: () => void;
  onCompare: () => void;
}

export function CompareBar({ selectedAdvisors, onRemove, onClear, onCompare }: CompareBarProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-lg border-t-2 border-blue-600 shadow-2xl z-40">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-6">
            <div>
              <h3 className="font-semibold text-white">
                Compare Advisors
              </h3>
              <p className="text-sm text-slate-400">
                {selectedAdvisors.length} selected {selectedAdvisors.length < 2 && '(minimum 2 required)'}
              </p>
            </div>

            <div className="hidden sm:flex items-center gap-3 flex-wrap">
              {selectedAdvisors.map(advisor => (
                <div
                  key={advisor.id}
                  className="flex items-center gap-2 bg-slate-800 rounded-lg pl-3 pr-2 py-2 group hover:bg-slate-750 transition-colors border border-slate-700"
                >
                  <span className="text-sm font-medium text-white">
                    {advisor.name}
                  </span>
                  <button
                    onClick={() => onRemove(advisor.id)}
                    className="w-6 h-6 bg-slate-700 hover:bg-red-500 hover:text-white rounded-md flex items-center justify-center transition-colors text-slate-400"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <button
              onClick={onClear}
              className="px-4 py-2.5 text-slate-300 hover:bg-slate-800 rounded-lg transition-colors font-medium text-sm border border-slate-700 hover:border-slate-600"
            >
              Clear
            </button>
            <button
              onClick={onCompare}
              disabled={selectedAdvisors.length < 2}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-blue-600 shadow-lg shadow-blue-600/30 text-sm"
            >
              Compare Now
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
