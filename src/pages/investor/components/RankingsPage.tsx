import { useState } from 'react';
import { Star, TrendingUp, Trophy, Award, Bookmark, BookmarkCheck } from 'lucide-react';
import type { Advisor } from '../types';

interface RankingsPageProps {
  advisors: Advisor[];
  onViewProfile: (id: string) => void;
  savedAdvisors: string[];
  onSaveToggle: (id: string, name: string) => void;
}

export function RankingsPage({ advisors, onViewProfile, savedAdvisors, onSaveToggle }: RankingsPageProps) {
  const [timeFilter, setTimeFilter] = useState('lifetime');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [riskFilter, setRiskFilter] = useState('all');

  const filteredAdvisors = advisors
    .filter(a => categoryFilter === 'all' || a.category === categoryFilter)
    .filter(a => riskFilter === 'all' || a.riskLevel === riskFilter)
    .sort((a, b) => a.ranking - b.ranking);

  const getBadge = (ranking: number) => {
    if (ranking === 1) return { icon: Trophy, color: 'from-yellow-400 to-yellow-600', text: 'Champion' };
    if (ranking === 2) return { icon: Trophy, color: 'from-slate-400 to-slate-600', text: '2nd Place' };
    if (ranking === 3) return { icon: Trophy, color: 'from-amber-600 to-amber-800', text: '3rd Place' };
    if (ranking <= 10) return { icon: Award, color: 'from-blue-500 to-blue-700', text: 'Top 10' };
    return null;
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <Trophy className="w-8 h-8 text-yellow-500" />
          Advisor Rankings
        </h1>
        <p className="text-slate-400">Top performing trading advisors ranked by overall performance</p>
      </div>

      {/* Filters */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Time Period</label>
            <select
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 transition-all"
            >
              <option value="lifetime">Lifetime</option>
              <option value="1y">Past Year</option>
              <option value="6m">Past 6 Months</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Category</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 transition-all"
            >
              <option value="all">All Categories</option>
              <option value="Equity">Equity</option>
              <option value="Crypto">Crypto</option>
              <option value="Options">Options</option>
              <option value="Forex">Forex</option>
              <option value="Intraday">Intraday</option>
              <option value="Swing Trading">Swing Trading</option>
              <option value="Long-term Investing">Long-term Investing</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Risk Level</label>
            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 transition-all"
            >
              <option value="all">All Risk Levels</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="space-y-4">
        {filteredAdvisors.map((advisor, index) => {
          const badge = getBadge(advisor.ranking);
          const isSaved = savedAdvisors.includes(advisor.id);

          return (
            <div
              key={advisor.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500/50 transition-all duration-300 group cursor-pointer"
              onClick={() => onViewProfile(advisor.id)}
            >
              <div className="flex items-center gap-6">
                {/* Rank */}
                <div className="flex-shrink-0 text-center">
                  {badge ? (
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${badge.color} flex items-center justify-center shadow-lg`}>
                      <badge.icon className="w-8 h-8 text-white" />
                    </div>
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center border-2 border-slate-700">
                      <span className="text-2xl font-bold text-slate-400">#{advisor.ranking}</span>
                    </div>
                  )}
                  {badge && (
                    <span className="text-xs text-slate-500 mt-1 block">{badge.text}</span>
                  )}
                </div>

                {/* Advisor Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors mb-1">
                        {advisor.name}
                      </h3>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2.5 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-lg text-xs font-medium">
                          {advisor.category}
                        </span>
                        <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                          advisor.riskLevel === 'Low' ? 'bg-green-500/10 border border-green-500/20 text-green-400' :
                          advisor.riskLevel === 'Medium' ? 'bg-yellow-500/10 border border-yellow-500/20 text-yellow-400' :
                          'bg-red-500/10 border border-red-500/20 text-red-400'
                        }`}>
                          {advisor.riskLevel} Risk
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSaveToggle(advisor.id, advisor.name);
                      }}
                      className={`p-2 rounded-lg transition-colors ${
                        isSaved
                          ? 'bg-yellow-500/20 text-yellow-400'
                          : 'bg-slate-800 text-slate-400 hover:bg-yellow-500/20 hover:text-yellow-400'
                      }`}
                    >
                      {isSaved ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
                    </button>
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <div className="text-xs text-slate-500 mb-1">ROI</div>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-green-400" />
                        <span className="text-lg font-bold text-green-400">+{advisor.roi}%</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 mb-1">Win Rate</div>
                      <span className="text-lg font-bold text-white">{advisor.winRate}%</span>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 mb-1">Rating</div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="text-lg font-bold text-white">{advisor.rating}</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 mb-1">Followers</div>
                      <span className="text-lg font-bold text-white">{advisor.followers.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
