import { X, Star, TrendingUp, Users, ShieldCheck, DollarSign, TrendingDown, Target, BarChart3 } from 'lucide-react';
import type { Advisor } from '../types';

interface ComparisonPageProps {
  advisors: Advisor[];
  onClose: () => void;
}

const imageMap: { [key: string]: string } = {
  'professional businessman': 'https://images.unsplash.com/photo-1601489865452-407a1b801dde?w=400',
  'professional businesswoman': 'https://images.unsplash.com/photo-1496180470114-6ef490f3ff22?w=400',
  'professional trader': 'https://images.unsplash.com/photo-1764389119308-4f3da576b9d2?w=400',
  'professional analyst': 'https://images.unsplash.com/photo-1716878906849-17ed9e9e6186?w=400',
  'professional investor': 'https://images.unsplash.com/photo-1484981138541-3d074aa97716?w=400',
  'professional forex trader': 'https://images.unsplash.com/photo-1660895897206-54f92c632506?w=400',
  'professional wealth advisor': 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400',
  'professional tech analyst': 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400',
  'business professional portrait': 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?w=400',
  'corporate executive': 'https://images.unsplash.com/photo-1758520144420-3e5b22e9b9a4?w=400',
  'professional woman': 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
  'finance professional': 'https://images.unsplash.com/photo-1746221331496-a87689fc8eb9?w=400',
  'business consultant': 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400',
  'professional advisor': 'https://images.unsplash.com/photo-1606471029913-9dbf1df2bd8b?w=400',
  'business person': 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
  'professional headshot': 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400'
};

export function ComparisonPage({ advisors, onClose }: ComparisonPageProps) {
  const getBestValue = (key: keyof Advisor, isLowerBetter = false) => {
    const values = advisors.map(a => a[key] as number);
    return isLowerBetter ? Math.min(...values) : Math.max(...values);
  };

  const isBest = (advisor: Advisor, key: keyof Advisor, isLowerBetter = false) => {
    return advisor[key] === getBestValue(key, isLowerBetter);
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Advisor Comparison</h1>
          <p className="text-slate-400">Compare {advisors.length} advisors side-by-side</p>
        </div>
        <button
          onClick={onClose}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors flex items-center gap-2 border border-slate-700"
        >
          <X className="w-5 h-5" />
          Close
        </button>
      </div>

      {/* Comparison Grid */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        {/* Profile Headers */}
        <div className="grid gap-4 p-6 border-b border-slate-800" style={{ gridTemplateColumns: `repeat(${advisors.length}, minmax(250px, 1fr))` }}>
          {advisors.map(advisor => (
            <div key={advisor.id} className="text-center">
              <div className="relative inline-block mb-4">
                <div className="w-24 h-24 rounded-2xl overflow-hidden border-4 border-slate-800 mx-auto">
                  <img
                    src={imageMap[advisor.image]}
                    alt={advisor.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {advisor.verified && (
                  <div className="absolute -top-2 -right-2 bg-green-500 text-white p-2 rounded-lg shadow-lg">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                )}
              </div>
              <h3 className="text-lg font-bold text-white mb-1">{advisor.name}</h3>
              <span className="inline-block px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-lg text-sm font-medium">
                {advisor.category}
              </span>
            </div>
          ))}
        </div>

        {/* Comparison Rows */}
        <div className="divide-y divide-slate-800">
          {/* Ranking */}
          <div className="grid gap-4 p-6" style={{ gridTemplateColumns: `repeat(${advisors.length}, minmax(250px, 1fr))` }}>
            {advisors.map(advisor => (
              <div key={advisor.id} className="text-center">
                <div className="text-sm text-slate-500 mb-2">Ranking</div>
                <div className={`text-3xl font-bold ${isBest(advisor, 'ranking', true) ? 'text-yellow-400' : 'text-white'}`}>
                  #{advisor.ranking}
                </div>
                {isBest(advisor, 'ranking', true) && (
                  <div className="text-xs text-yellow-400 mt-1">★ Top Ranked</div>
                )}
              </div>
            ))}
          </div>

          {/* Rating */}
          <div className="grid gap-4 p-6 bg-slate-900/50" style={{ gridTemplateColumns: `repeat(${advisors.length}, minmax(250px, 1fr))` }}>
            {advisors.map(advisor => (
              <div key={advisor.id} className="text-center">
                <div className="text-sm text-slate-500 mb-2">Rating</div>
                <div className="flex items-center justify-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(advisor.rating)
                          ? 'text-yellow-500 fill-current'
                          : 'text-slate-700'
                      }`}
                    />
                  ))}
                </div>
                <div className={`text-2xl font-bold ${isBest(advisor, 'rating') ? 'text-yellow-400' : 'text-white'}`}>
                  {advisor.rating}/5.0
                </div>
              </div>
            ))}
          </div>

          {/* ROI */}
          <div className="grid gap-4 p-6" style={{ gridTemplateColumns: `repeat(${advisors.length}, minmax(250px, 1fr))` }}>
            {advisors.map(advisor => (
              <div key={advisor.id} className="text-center">
                <div className="flex items-center justify-center gap-1 text-sm text-slate-500 mb-2">
                  <TrendingUp className="w-4 h-4" />
                  Return on Investment
                </div>
                <div className={`text-4xl font-bold ${isBest(advisor, 'roi') ? 'text-green-400' : 'text-white'}`}>
                  +{advisor.roi}%
                </div>
                {isBest(advisor, 'roi') && (
                  <div className="text-xs text-green-400 mt-1">★ Highest ROI</div>
                )}
              </div>
            ))}
          </div>

          {/* Win Rate */}
          <div className="grid gap-4 p-6 bg-slate-900/50" style={{ gridTemplateColumns: `repeat(${advisors.length}, minmax(250px, 1fr))` }}>
            {advisors.map(advisor => (
              <div key={advisor.id} className="text-center">
                <div className="text-sm text-slate-500 mb-2">Win Rate</div>
                <div className={`text-3xl font-bold ${isBest(advisor, 'winRate') ? 'text-green-400' : 'text-white'}`}>
                  {advisor.winRate}%
                </div>
                {isBest(advisor, 'winRate') && (
                  <div className="text-xs text-green-400 mt-1">★ Best Win Rate</div>
                )}
              </div>
            ))}
          </div>

          {/* Risk Level */}
          <div className="grid gap-4 p-6" style={{ gridTemplateColumns: `repeat(${advisors.length}, minmax(250px, 1fr))` }}>
            {advisors.map(advisor => (
              <div key={advisor.id} className="text-center">
                <div className="flex items-center justify-center gap-1 text-sm text-slate-500 mb-2">
                  <TrendingDown className="w-4 h-4" />
                  Risk Level
                </div>
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-lg font-bold ${
                  advisor.riskLevel === 'Low' ? 'bg-green-500/10 border border-green-500/20 text-green-400' :
                  advisor.riskLevel === 'Medium' ? 'bg-yellow-500/10 border border-yellow-500/20 text-yellow-400' :
                  'bg-red-500/10 border border-red-500/20 text-red-400'
                }`}>
                  {advisor.riskLevel}
                </div>
              </div>
            ))}
          </div>

          {/* Experience */}
          <div className="grid gap-4 p-6 bg-slate-900/50" style={{ gridTemplateColumns: `repeat(${advisors.length}, minmax(250px, 1fr))` }}>
            {advisors.map(advisor => (
              <div key={advisor.id} className="text-center">
                <div className="text-sm text-slate-500 mb-2">Experience</div>
                <div className={`text-3xl font-bold ${isBest(advisor, 'experience') ? 'text-blue-400' : 'text-white'}`}>
                  {advisor.experience} years
                </div>
                {isBest(advisor, 'experience') && (
                  <div className="text-xs text-blue-400 mt-1">★ Most Experienced</div>
                )}
              </div>
            ))}
          </div>

          {/* Followers */}
          <div className="grid gap-4 p-6" style={{ gridTemplateColumns: `repeat(${advisors.length}, minmax(250px, 1fr))` }}>
            {advisors.map(advisor => (
              <div key={advisor.id} className="text-center">
                <div className="flex items-center justify-center gap-1 text-sm text-slate-500 mb-2">
                  <Users className="w-4 h-4" />
                  Followers
                </div>
                <div className={`text-3xl font-bold ${isBest(advisor, 'followers') ? 'text-blue-400' : 'text-white'}`}>
                  {advisor.followers.toLocaleString()}
                </div>
                {isBest(advisor, 'followers') && (
                  <div className="text-xs text-blue-400 mt-1">★ Most Followers</div>
                )}
              </div>
            ))}
          </div>

          {/* Strategy Type */}
          <div className="grid gap-4 p-6 bg-slate-900/50" style={{ gridTemplateColumns: `repeat(${advisors.length}, minmax(250px, 1fr))` }}>
            {advisors.map(advisor => (
              <div key={advisor.id} className="text-center">
                <div className="text-sm text-slate-500 mb-2">Strategy Type</div>
                <div className="text-base font-medium text-white">
                  {advisor.strategyType}
                </div>
              </div>
            ))}
          </div>

          {/* Subscription Fee */}
          <div className="grid gap-4 p-6" style={{ gridTemplateColumns: `repeat(${advisors.length}, minmax(250px, 1fr))` }}>
            {advisors.map(advisor => (
              <div key={advisor.id} className="text-center">
                <div className="flex items-center justify-center gap-1 text-sm text-slate-500 mb-2">
                  <DollarSign className="w-4 h-4" />
                  Monthly Fee
                </div>
                <div className="text-3xl font-bold text-white">
                  ₹{advisor.subscriptionFee || 0}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid gap-4 p-6 border-t border-slate-800" style={{ gridTemplateColumns: `repeat(${advisors.length}, minmax(250px, 1fr))` }}>
          {advisors.map(advisor => (
            <button
              key={advisor.id}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors shadow-lg shadow-blue-600/30"
            >
              Follow {advisor.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}