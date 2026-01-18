import { useState } from 'react';
import { Trophy, TrendingUp, Star, Bookmark, Award } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

export function RankingsTab() {
  const [bookmarked, setBookmarked] = useState<number[]>([]);

  // Mock rankings data with the names from the reference
  const topAdvisors = [
    {
      rank: 1,
      name: 'Marcus Chen',
      category: 'Equity',
      riskLevel: 'Medium Risk',
      roi: '+127.5%',
      winRate: '78%',
      rating: 4.9,
      followers: 2840,
      rankBadge: 'Champion',
      badgeColor: 'bg-yellow-500'
    },
    {
      rank: 2,
      name: 'Sarah Williams',
      category: 'Crypto',
      riskLevel: 'High Risk',
      roi: '+215.3%',
      winRate: '72%',
      rating: 4.7,
      followers: 4521,
      rankBadge: '2nd Place',
      badgeColor: 'bg-gray-400'
    },
    {
      rank: 3,
      name: 'David Rodriguez',
      category: 'Intraday',
      riskLevel: 'High Risk',
      roi: '+89.2%',
      winRate: '68%',
      rating: 4.8,
      followers: 1923,
      rankBadge: '3rd Place',
      badgeColor: 'bg-orange-500'
    },
    {
      rank: 4,
      name: 'Emily Thompson',
      category: 'Options',
      riskLevel: 'Medium Risk',
      roi: '+64.8%',
      winRate: '81%',
      rating: 4.6,
      followers: 3104,
      rankBadge: 'Top 10',
      badgeColor: 'bg-blue-500'
    },
    {
      rank: 5,
      name: 'James Park',
      category: 'Swing Trading',
      riskLevel: 'Medium Risk',
      roi: '+98.7%',
      winRate: '74%',
      rating: 4.5,
      followers: 2567,
      rankBadge: 'Top 10',
      badgeColor: 'bg-blue-500'
    },
    {
      rank: 6,
      name: 'Alexandra Novak',
      category: 'Forex',
      riskLevel: 'High Risk',
      roi: '+156.4%',
      winRate: '69%',
      rating: 4.7,
      followers: 3890,
      rankBadge: 'Top 10',
      badgeColor: 'bg-blue-500'
    }
  ];

  const toggleBookmark = (rank: number) => {
    setBookmarked(prev => 
      prev.includes(rank) 
        ? prev.filter(r => r !== rank)
        : [...prev, rank]
    );
  };

  const getRiskLevelColor = (risk: string) => {
    if (risk === 'High Risk') return 'bg-red-500/10 text-red-400 border-red-500/30';
    if (risk === 'Medium Risk') return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30';
    return 'bg-green-500/10 text-green-400 border-green-500/30';
  };

  return (
    <div className="h-full px-4 sm:px-6 lg:px-8 py-8 overflow-y-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-2">
          <Trophy className="h-10 w-10 text-yellow-500" />
          <h1 className="text-4xl font-bold text-foreground">Advisor Rankings</h1>
        </div>
        <p className="text-muted-foreground">
          Top performing trading advisors ranked by overall performance
        </p>
      </div>

      {/* Filter Dropdowns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div>
          <label className="block text-sm text-muted-foreground mb-2">Time Period</label>
          <select className="w-full px-4 py-2.5 bg-[#0F172A] border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
            <option>Lifetime</option>
            <option>This Year</option>
            <option>This Month</option>
            <option>This Week</option>
          </select>
        </div>
        <div>
          <label className="block text-sm text-muted-foreground mb-2">Category</label>
          <select className="w-full px-4 py-2.5 bg-[#0F172A] border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
            <option>All Categories</option>
            <option>Equity</option>
            <option>Crypto</option>
            <option>Intraday</option>
            <option>Options</option>
            <option>Swing Trading</option>
            <option>Forex</option>
          </select>
        </div>
        <div>
          <label className="block text-sm text-muted-foreground mb-2">Risk Level</label>
          <select className="w-full px-4 py-2.5 bg-[#0F172A] border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
            <option>All Risk Levels</option>
            <option>Low Risk</option>
            <option>Medium Risk</option>
            <option>High Risk</option>
          </select>
        </div>
      </div>

      {/* Rankings List */}
      <div className="space-y-4">
        {topAdvisors.map((advisor) => (
          <div
            key={advisor.rank}
            className="bg-[#0F172A] border border-border rounded-xl p-6 hover:border-primary/50 transition-colors"
          >
            <div className="flex items-start justify-between">
              {/* Left Section - Avatar and Info */}
              <div className="flex items-start space-x-4">
                {/* Rank Badge */}
                <div className="relative">
                  <div className={`w-16 h-16 ${advisor.badgeColor} rounded-full flex items-center justify-center`}>
                    <Trophy className="h-8 w-8 text-white" />
                  </div>
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                    <span className="text-xs text-muted-foreground">{advisor.rankBadge}</span>
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 pt-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="text-xl font-semibold text-foreground">{advisor.name}</h3>
                  </div>
                  
                  <div className="flex items-center space-x-2 mb-4">
                    <Badge variant="outline" className="bg-blue-500/10 text-blue-400 border-blue-500/30">
                      {advisor.category}
                    </Badge>
                    <Badge variant="outline" className={getRiskLevelColor(advisor.riskLevel)}>
                      {advisor.riskLevel}
                    </Badge>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-4 gap-8">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">ROI</p>
                      <div className="flex items-center space-x-1">
                        <TrendingUp className="h-4 w-4 text-[#22C55E]" />
                        <span className="text-lg font-bold text-[#22C55E]">{advisor.roi}</span>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Win Rate</p>
                      <span className="text-lg font-semibold text-foreground">{advisor.winRate}</span>
                    </div>
                    
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Rating</p>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <span className="text-lg font-semibold text-foreground">{advisor.rating}</span>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Followers</p>
                      <span className="text-lg font-semibold text-foreground">{advisor.followers.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Section - Bookmark */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => toggleBookmark(advisor.rank)}
                className="text-muted-foreground hover:text-foreground"
              >
                <Bookmark 
                  className={`h-5 w-5 ${bookmarked.includes(advisor.rank) ? 'fill-primary text-primary' : ''}`}
                />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
