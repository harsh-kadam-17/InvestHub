import { X, Bookmark, Eye, Trash2 } from 'lucide-react';
import type { Advisor } from '../types';

interface SavedAdvisorsModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedAdvisors: Advisor[];
  onViewProfile: (id: string) => void;
  onRemove: (id: string, name: string) => void;
}

export function SavedAdvisorsModal({ isOpen, onClose, savedAdvisors, onViewProfile, onRemove }: SavedAdvisorsModalProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop with blur */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100000]"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-[100001] p-4">
        <div className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[80vh] overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Bookmark className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Saved Advisors</h2>
                <p className="text-sm text-slate-400">
                  {savedAdvisors.length} advisor{savedAdvisors.length !== 1 ? 's' : ''} saved
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5 text-slate-300" />
            </button>
          </div>

          {/* Content */}
          <div className="overflow-y-auto max-h-[calc(80vh-88px)]">
            {savedAdvisors.length === 0 ? (
              <div className="p-12 text-center">
                <div className="w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Bookmark className="w-10 h-10 text-slate-600" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">No saved advisors yet</h3>
                <p className="text-slate-400 max-w-md mx-auto">
                  Start saving advisors to quickly access them later. Click the bookmark icon on any advisor card.
                </p>
              </div>
            ) : (
              <div className="p-6 space-y-4">
                {savedAdvisors.map(advisor => (
                  <div
                    key={advisor.id}
                    className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 hover:border-slate-600 transition-all"
                  >
                    <div className="flex items-start gap-4">
                      {/* Profile Image */}
                      <img
                        src={advisor.image}
                        alt={advisor.name}
                        className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                      />

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div>
                            <h3 className="text-lg font-bold text-white">{advisor.name}</h3>
                            <p className="text-sm text-slate-400">{advisor.category}</p>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <button
                              onClick={() => {
                                onViewProfile(advisor.id);
                                onClose();
                              }}
                              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5"
                            >
                              <Eye className="w-4 h-4" />
                              View
                            </button>
                            <button
                              onClick={() => onRemove(advisor.id, advisor.name)}
                              className="w-8 h-8 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 rounded-lg flex items-center justify-center transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* Metrics */}
                        <div className="grid grid-cols-3 gap-3">
                          <div className="bg-slate-900/50 rounded-lg p-2">
                            <p className="text-xs text-slate-500 mb-0.5">ROI</p>
                            <p className="text-sm font-bold text-green-400">{advisor.roi}%</p>
                          </div>
                          <div className="bg-slate-900/50 rounded-lg p-2">
                            <p className="text-xs text-slate-500 mb-0.5">Win Rate</p>
                            <p className="text-sm font-bold text-blue-400">{advisor.winRate}%</p>
                          </div>
                          <div className="bg-slate-900/50 rounded-lg p-2">
                            <p className="text-xs text-slate-500 mb-0.5">Ranking</p>
                            <p className="text-sm font-bold text-yellow-400">#{advisor.ranking}</p>
                          </div>
                        </div>

                        {/* Badges */}
                        <div className="flex items-center gap-2 mt-3">
                          <span className={`px-2 py-1 text-xs rounded-lg font-medium ${
                            advisor.riskLevel === 'Low' ? 'bg-green-500/10 text-green-400' :
                            advisor.riskLevel === 'Medium' ? 'bg-yellow-500/10 text-yellow-400' :
                            'bg-red-500/10 text-red-400'
                          }`}>
                            {advisor.riskLevel} Risk
                          </span>
                          {advisor.verified && (
                            <span className="px-2 py-1 bg-blue-500/10 text-blue-400 text-xs rounded-lg font-medium">
                              Verified
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
