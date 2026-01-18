import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { 
  TrendingUp, 
  LogOut, 
  Search, 
  Filter, 
  Star, 
  TrendingDown,
  Users,
  Award,
  BarChart3,
  ChevronRight
} from "lucide-react";

interface Advisor {
  id: number;
  name: string;
  avatar: string;
  verified: boolean;
  winRate: number;
  totalTrades: number;
  followers: number;
  riskLevel: "Low" | "Medium" | "High";
  markets: string[];
  avgReturn: number;
  bio: string;
}

const InvestorHome = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRiskLevel, setSelectedRiskLevel] = useState<string>("All");
  const [selectedMarket, setSelectedMarket] = useState<string>("All");

  const advisors: Advisor[] = [
    {
      id: 1,
      name: "Sarah Mitchell",
      avatar: "SM",
      verified: true,
      winRate: 87.5,
      totalTrades: 342,
      followers: 12450,
      riskLevel: "Medium",
      markets: ["Stocks", "Options"],
      avgReturn: 23.4,
      bio: "15+ years in equity markets. Focus on tech sector momentum trades."
    },
    {
      id: 2,
      name: "Alex Chen",
      avatar: "AC",
      verified: true,
      winRate: 92.3,
      totalTrades: 189,
      followers: 8920,
      riskLevel: "Low",
      markets: ["Forex", "Commodities"],
      avgReturn: 18.7,
      bio: "Conservative forex trader. Risk-adjusted returns specialist."
    },
    {
      id: 3,
      name: "Priya Sharma",
      avatar: "PS",
      verified: true,
      winRate: 79.8,
      totalTrades: 567,
      followers: 15230,
      riskLevel: "High",
      markets: ["Crypto", "Options"],
      avgReturn: 45.2,
      bio: "Crypto derivatives expert. High-risk, high-reward strategies."
    },
    {
      id: 4,
      name: "Michael Torres",
      avatar: "MT",
      verified: true,
      winRate: 84.1,
      totalTrades: 421,
      followers: 10340,
      riskLevel: "Medium",
      markets: ["Stocks", "Commodities"],
      avgReturn: 28.9,
      bio: "Value investing with swing trading tactics. Long-term growth focus."
    },
    {
      id: 5,
      name: "Emma Johnson",
      avatar: "EJ",
      verified: true,
      winRate: 88.6,
      totalTrades: 298,
      followers: 9875,
      riskLevel: "Low",
      markets: ["Stocks"],
      avgReturn: 21.3,
      bio: "Dividend growth and blue-chip momentum. Conservative approach."
    },
    {
      id: 6,
      name: "Raj Patel",
      avatar: "RP",
      verified: true,
      winRate: 76.4,
      totalTrades: 634,
      followers: 18560,
      riskLevel: "High",
      markets: ["Crypto", "Forex"],
      avgReturn: 52.1,
      bio: "Day trader specializing in volatile markets. Quick exits, high volume."
    }
  ];

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    navigate('/');
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Low": return "text-green-400 bg-green-500/10 border-green-500/20";
      case "Medium": return "text-yellow-400 bg-yellow-500/10 border-yellow-500/20";
      case "High": return "text-red-400 bg-red-500/10 border-red-500/20";
      default: return "text-slate-400 bg-slate-500/10 border-slate-500/20";
    }
  };

  const filteredAdvisors = advisors.filter(advisor => {
    const matchesSearch = advisor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         advisor.bio.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRisk = selectedRiskLevel === "All" || advisor.riskLevel === selectedRiskLevel;
    const matchesMarket = selectedMarket === "All" || advisor.markets.includes(selectedMarket);
    return matchesSearch && matchesRisk && matchesMarket;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      
      {/* Header */}
      <header className="bg-slate-900/50 backdrop-blur-xl border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/50">
                <TrendingUp size={20} className="text-white" strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">RA Hub</h1>
                <p className="text-xs text-slate-400">Investor Dashboard</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold text-sm">
                  JD
                </div>
                <div className="text-sm">
                  <p className="text-white font-medium">John Doe</p>
                  <p className="text-xs text-slate-400">Investor</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Discover Top Advisors</h2>
          <p className="text-slate-400">Find verified traders and subscribe to their trade calls</p>
        </div>

        {/* Search & Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search advisors by name or expertise..."
                className="w-full pl-11 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <Filter size={16} />
              <span className="font-medium">Filters:</span>
            </div>
            
            {/* Risk Level Filter */}
            <div className="flex gap-2">
              {["All", "Low", "Medium", "High"].map((risk) => (
                <button
                  key={risk}
                  onClick={() => setSelectedRiskLevel(risk)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    selectedRiskLevel === risk
                      ? "bg-blue-500 text-white border border-blue-400"
                      : "bg-slate-900/50 text-slate-400 border border-slate-700 hover:border-slate-600"
                  }`}
                >
                  {risk} Risk
                </button>
              ))}
            </div>

            {/* Market Filter */}
            <div className="flex gap-2">
              {["All", "Stocks", "Crypto", "Forex", "Options", "Commodities"].map((market) => (
                <button
                  key={market}
                  onClick={() => setSelectedMarket(market)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    selectedMarket === market
                      ? "bg-blue-500 text-white border border-blue-400"
                      : "bg-slate-900/50 text-slate-400 border border-slate-700 hover:border-slate-600"
                  }`}
                >
                  {market}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Advisors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAdvisors.map((advisor) => (
            <div
              key={advisor.id}
              className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-all group"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold">
                    {advisor.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-white">{advisor.name}</h3>
                      {advisor.verified && (
                        <Award size={14} className="text-blue-400" />
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {advisor.markets.map((market) => (
                        <span
                          key={market}
                          className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300"
                        >
                          {market}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <button className="text-slate-400 hover:text-yellow-400 transition-colors">
                  <Star size={18} />
                </button>
              </div>

              {/* Bio */}
              <p className="text-sm text-slate-400 mb-4 line-clamp-2">{advisor.bio}</p>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-slate-950/50 rounded-lg p-3 border border-slate-800">
                  <div className="flex items-center gap-2 text-green-400 mb-1">
                    <TrendingUp size={14} />
                    <span className="text-xs font-medium">Win Rate</span>
                  </div>
                  <p className="text-xl font-bold text-white">{advisor.winRate}%</p>
                </div>
                <div className="bg-slate-950/50 rounded-lg p-3 border border-slate-800">
                  <div className="flex items-center gap-2 text-blue-400 mb-1">
                    <BarChart3 size={14} />
                    <span className="text-xs font-medium">Avg Return</span>
                  </div>
                  <p className="text-xl font-bold text-white">+{advisor.avgReturn}%</p>
                </div>
              </div>

              {/* Additional Info */}
              <div className="flex items-center justify-between mb-4 text-sm">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Users size={14} />
                  <span>{advisor.followers.toLocaleString()} followers</span>
                </div>
                <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${getRiskColor(advisor.riskLevel)}`}>
                  {advisor.riskLevel} Risk
                </span>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button className="flex-1 py-2.5 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-all shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50">
                  Subscribe
                </button>
                <button className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-all flex items-center gap-1">
                  View
                  <ChevronRight size={16} />
                </button>
              </div>

              {/* Trade Count */}
              <p className="text-xs text-slate-500 text-center mt-3">
                {advisor.totalTrades} verified trades
              </p>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredAdvisors.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-4">
              <Search size={24} className="text-slate-500" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No advisors found</h3>
            <p className="text-slate-400">Try adjusting your search or filters</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default InvestorHome;
