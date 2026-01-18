import { X, Star, TrendingUp, Users, ShieldCheck, DollarSign, TrendingDown } from 'lucide-react';
import { Advisor } from '../App';

interface CompareModalProps {
  advisors: Advisor[];
  onClose: () => void;
}

const imageMap: { [key: string]: string } = {
  'professional businessman': 'https://images.unsplash.com/photo-1601489865452-407a1b801dde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc21hbnxlbnwxfHx8fDE3Njg2NDU1NjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'professional businesswoman': 'https://images.unsplash.com/photo-1496180470114-6ef490f3ff22?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc3dvbWFufGVufDF8fHx8MTc2ODY0NTU2NXww&ixlib=rb-4.1.0&q=80&w=1080',
  'professional trader': 'https://images.unsplash.com/photo-1764389119308-4f3da576b9d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0cmFkZXJ8ZW58MXx8fHwxNzY4NjQ1NTY1fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'professional analyst': 'https://images.unsplash.com/photo-1716878906849-17ed9e9e6186?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhbmFseXN0fGVufDF8fHx8MTc2ODY0NTU2NXww&ixlib=rb-4.1.0&q=80&w=1080',
  'professional investor': 'https://images.unsplash.com/photo-1484981138541-3d074aa97716?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBpbnZlc3RvcnxlbnwxfHx8fDE3Njg2NDU1NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'professional forex trader': 'https://images.unsplash.com/photo-1660895897206-54f92c632506?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBmb3JleCUyMHRyYWRlcnxlbnwxfHx8fDE3Njg2NDU1NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'professional wealth advisor': 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGV4ZWN1dGl2ZXxlbnwxfHx8fDE3Njg2NDU1Njl8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'professional tech analyst': 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBhZHZpc29yfGVufDF8fHx8MTc2ODY0NTU2OXww&ixlib=rb-4.1.0&q=80&w=1080'
};

export function CompareModal({ advisors, onClose }: CompareModalProps) {
  const getBestValue = (key: keyof Advisor, isLowerBetter = false) => {
    if (key === 'riskLevel') {
      const riskScores = { 'Low': 1, 'Medium': 2, 'High': 3 };
      const values = advisors.map(a => riskScores[a.riskLevel as 'Low' | 'Medium' | 'High']);
      return isLowerBetter ? Math.min(...values) : Math.max(...values);
    }
    const values = advisors.map(a => a[key] as number);
    return isLowerBetter ? Math.min(...values) : Math.max(...values);
  };

  const isBest = (advisor: Advisor, key: keyof Advisor, isLowerBetter = false) => {
    if (key === 'riskLevel') {
      const riskScores = { 'Low': 1, 'Medium': 2, 'High': 3 };
      const advisorValue = riskScores[advisor.riskLevel];
      return advisorValue === getBestValue(key, isLowerBetter);
    }
    return advisor[key] === getBestValue(key, isLowerBetter);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-4 sm:px-8 py-4 sm:py-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-1">Compare Advisors</h2>
            <p className="text-sm sm:text-base text-blue-100">Side-by-side comparison of {advisors.length} advisors</p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 sm:w-10 sm:h-10 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-auto max-h-[calc(90vh-120px)]">
          <div className="p-4 sm:p-8">
            <div className="grid gap-4 sm:gap-6" style={{ gridTemplateColumns: `repeat(${advisors.length}, minmax(200px, 1fr))` }}>
              {/* Profile Images & Names */}
              {advisors.map(advisor => (
                <div key={advisor.id} className="text-center">
                  <div className="relative inline-block mb-3 sm:mb-4">
                    <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-4 border-slate-200 mx-auto">
                      <img
                        src={imageMap[advisor.image]}
                        alt={advisor.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {advisor.verified && (
                      <div className="absolute -top-2 -right-2 bg-green-500 text-white p-1.5 sm:p-2 rounded-lg shadow-lg">
                        <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                    )}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-1">{advisor.name}</h3>
                  <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-xs sm:text-sm font-medium">
                    {advisor.category}
                  </span>
                </div>
              ))}
            </div>

            {/* Comparison Table */}
            <div className="mt-6 sm:mt-8 space-y-1">
              {/* Ranking */}
              <div className="grid gap-4 sm:gap-6 bg-slate-50 rounded-xl p-3 sm:p-4" style={{ gridTemplateColumns: `repeat(${advisors.length}, minmax(200px, 1fr))` }}>
                {advisors.map(advisor => (
                  <div key={advisor.id} className="text-center">
                    <div className="text-xs sm:text-sm text-slate-600 mb-1">Ranking</div>
                    <div className={`text-xl sm:text-2xl font-bold ${isBest(advisor, 'ranking', true) ? 'text-green-600' : 'text-slate-900'}`}>
                      #{advisor.ranking}
                    </div>
                    {isBest(advisor, 'ranking', true) && (
                      <div className="text-xs text-green-600 font-medium mt-1">Top Ranked</div>
                    )}
                  </div>
                ))}
              </div>

              {/* Rating */}
              <div className="grid gap-4 sm:gap-6 bg-white rounded-xl p-3 sm:p-4" style={{ gridTemplateColumns: `repeat(${advisors.length}, minmax(200px, 1fr))` }}>
                {advisors.map(advisor => (
                  <div key={advisor.id} className="text-center">
                    <div className="text-xs sm:text-sm text-slate-600 mb-2">Rating</div>
                    <div className="flex items-center justify-center gap-1 mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 sm:w-5 sm:h-5 ${
                            i < Math.floor(advisor.rating)
                              ? 'text-yellow-500 fill-current'
                              : 'text-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                    <div className={`text-lg sm:text-xl font-bold ${isBest(advisor, 'rating') ? 'text-green-600' : 'text-slate-900'}`}>
                      {advisor.rating}/5.0
                    </div>
                  </div>
                ))}
              </div>

              {/* ROI */}
              <div className="grid gap-4 sm:gap-6 bg-slate-50 rounded-xl p-3 sm:p-4" style={{ gridTemplateColumns: `repeat(${advisors.length}, minmax(200px, 1fr))` }}>
                {advisors.map(advisor => (
                  <div key={advisor.id} className="text-center">
                    <div className="flex items-center justify-center gap-1 text-xs sm:text-sm text-slate-600 mb-1">
                      <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      ROI
                    </div>
                    <div className={`text-2xl sm:text-3xl font-bold ${isBest(advisor, 'roi') ? 'text-green-600' : 'text-slate-900'}`}>
                      +{advisor.roi}%
                    </div>
                    {isBest(advisor, 'roi') && (
                      <div className="text-xs text-green-600 font-medium mt-1">Highest ROI</div>
                    )}
                  </div>
                ))}
              </div>

              {/* Win Rate */}
              <div className="grid gap-4 sm:gap-6 bg-white rounded-xl p-3 sm:p-4" style={{ gridTemplateColumns: `repeat(${advisors.length}, minmax(200px, 1fr))` }}>
                {advisors.map(advisor => (
                  <div key={advisor.id} className="text-center">
                    <div className="text-xs sm:text-sm text-slate-600 mb-1">Win Rate</div>
                    <div className={`text-xl sm:text-2xl font-bold ${isBest(advisor, 'winRate') ? 'text-green-600' : 'text-slate-900'}`}>
                      {advisor.winRate}%
                    </div>
                    {isBest(advisor, 'winRate') && (
                      <div className="text-xs text-green-600 font-medium mt-1">Best Win Rate</div>
                    )}
                  </div>
                ))}
              </div>

              {/* Risk Level */}
              <div className="grid gap-4 sm:gap-6 bg-slate-50 rounded-xl p-3 sm:p-4" style={{ gridTemplateColumns: `repeat(${advisors.length}, minmax(200px, 1fr))` }}>
                {advisors.map(advisor => (
                  <div key={advisor.id} className="text-center">
                    <div className="flex items-center justify-center gap-1 text-xs sm:text-sm text-slate-600 mb-2">
                      <TrendingDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      Risk Level
                    </div>
                    <div className={`inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-base sm:text-lg font-bold ${
                      advisor.riskLevel === 'Low' ? 'bg-green-100 text-green-700' :
                      advisor.riskLevel === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      <span className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full ${
                        advisor.riskLevel === 'Low' ? 'bg-green-500' :
                        advisor.riskLevel === 'Medium' ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`} />
                      {advisor.riskLevel}
                    </div>
                  </div>
                ))}
              </div>

              {/* Experience */}
              <div className="grid gap-4 sm:gap-6 bg-white rounded-xl p-3 sm:p-4" style={{ gridTemplateColumns: `repeat(${advisors.length}, minmax(200px, 1fr))` }}>
                {advisors.map(advisor => (
                  <div key={advisor.id} className="text-center">
                    <div className="text-xs sm:text-sm text-slate-600 mb-1">Experience</div>
                    <div className={`text-xl sm:text-2xl font-bold ${isBest(advisor, 'experience') ? 'text-green-600' : 'text-slate-900'}`}>
                      {advisor.experience} years
                    </div>
                    {isBest(advisor, 'experience') && (
                      <div className="text-xs text-green-600 font-medium mt-1">Most Experienced</div>
                    )}
                  </div>
                ))}
              </div>

              {/* Followers */}
              <div className="grid gap-4 sm:gap-6 bg-slate-50 rounded-xl p-3 sm:p-4" style={{ gridTemplateColumns: `repeat(${advisors.length}, minmax(200px, 1fr))` }}>
                {advisors.map(advisor => (
                  <div key={advisor.id} className="text-center">
                    <div className="flex items-center justify-center gap-1 text-xs sm:text-sm text-slate-600 mb-1">
                      <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      Followers
                    </div>
                    <div className={`text-xl sm:text-2xl font-bold ${isBest(advisor, 'followers') ? 'text-green-600' : 'text-slate-900'}`}>
                      {advisor.followers.toLocaleString()}
                    </div>
                    {isBest(advisor, 'followers') && (
                      <div className="text-xs text-green-600 font-medium mt-1">Most Followers</div>
                    )}
                  </div>
                ))}
              </div>

              {/* Strategy Type */}
              <div className="grid gap-4 sm:gap-6 bg-white rounded-xl p-3 sm:p-4" style={{ gridTemplateColumns: `repeat(${advisors.length}, minmax(200px, 1fr))` }}>
                {advisors.map(advisor => (
                  <div key={advisor.id} className="text-center">
                    <div className="text-xs sm:text-sm text-slate-600 mb-2">Strategy Type</div>
                    <div className="text-sm sm:text-base font-medium text-slate-900">
                      {advisor.strategyType}
                    </div>
                  </div>
                ))}
              </div>

              {/* Subscription Fee */}
              <div className="grid gap-4 sm:gap-6 bg-slate-50 rounded-xl p-3 sm:p-4" style={{ gridTemplateColumns: `repeat(${advisors.length}, minmax(200px, 1fr))` }}>
                {advisors.map(advisor => (
                  <div key={advisor.id} className="text-center">
                    <div className="flex items-center justify-center gap-1 text-xs sm:text-sm text-slate-600 mb-1">
                      <DollarSign className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      Monthly Fee
                    </div>
                    <div className="text-xl sm:text-2xl font-bold text-slate-900">
                      ₹{advisor.subscriptionFee}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid gap-4 sm:gap-6 mt-6 sm:mt-8" style={{ gridTemplateColumns: `repeat(${advisors.length}, minmax(200px, 1fr))` }}>
              {advisors.map(advisor => (
                <button
                  key={advisor.id}
                  className="px-4 sm:px-6 py-2.5 sm:py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors shadow-lg shadow-blue-600/30 text-sm sm:text-base"
                >
                  Follow {advisor.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}