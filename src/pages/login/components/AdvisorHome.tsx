import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { 
  TrendingUp, 
  LogOut, 
  Plus,
  Award,
  BarChart3,
  Target,
  Users,
  TrendingDown,
  CheckCircle,
  XCircle,
  Clock,
  Calendar
} from "lucide-react";

interface Trade {
  id: number;
  symbol: string;
  type: "Long" | "Short";
  entryPrice: number;
  exitPrice: number | null;
  status: "Open" | "Closed" | "Win" | "Loss";
  market: string;
  date: string;
  returnPercent: number | null;
}

const AdvisorHome = () => {
  const navigate = useNavigate();
  const [showPostModal, setShowPostModal] = useState(false);

  const stats = {
    winRate: 87.5,
    totalTrades: 342,
    avgReturn: 23.4,
    followers: 12450,
    openTrades: 8,
    closedTrades: 334
  };

  const trades: Trade[] = [
    {
      id: 1,
      symbol: "AAPL",
      type: "Long",
      entryPrice: 182.50,
      exitPrice: 189.30,
      status: "Win",
      market: "Stocks",
      date: "2026-01-15",
      returnPercent: 3.7
    },
    {
      id: 2,
      symbol: "BTC/USD",
      type: "Long",
      entryPrice: 43250,
      exitPrice: 44890,
      status: "Win",
      market: "Crypto",
      date: "2026-01-14",
      returnPercent: 3.8
    },
    {
      id: 3,
      symbol: "TSLA",
      type: "Short",
      entryPrice: 245.80,
      exitPrice: 241.20,
      status: "Win",
      market: "Stocks",
      date: "2026-01-13",
      returnPercent: 1.9
    },
    {
      id: 4,
      symbol: "EUR/USD",
      type: "Long",
      entryPrice: 1.0892,
      exitPrice: null,
      status: "Open",
      market: "Forex",
      date: "2026-01-16",
      returnPercent: null
    },
    {
      id: 5,
      symbol: "NVDA",
      type: "Long",
      entryPrice: 525.30,
      exitPrice: 519.80,
      status: "Loss",
      market: "Stocks",
      date: "2026-01-12",
      returnPercent: -1.0
    },
    {
      id: 6,
      symbol: "ETH/USD",
      type: "Long",
      entryPrice: 2580,
      exitPrice: null,
      status: "Open",
      market: "Crypto",
      date: "2026-01-17",
      returnPercent: null
    }
  ];

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    navigate('/');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Win":
        return "bg-green-500/10 text-green-400 border-green-500/20";
      case "Loss":
        return "bg-red-500/10 text-red-400 border-red-500/20";
      case "Open":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      default:
        return "bg-slate-500/10 text-slate-400 border-slate-500/20";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Win":
        return <CheckCircle size={14} />;
      case "Loss":
        return <XCircle size={14} />;
      case "Open":
        return <Clock size={14} />;
      default:
        return null;
    }
  };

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
                <p className="text-xs text-slate-400">Advisor Dashboard</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowPostModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold rounded-lg shadow-lg shadow-blue-500/50 transition-all"
              >
                <Plus size={18} />
                <span className="hidden sm:inline">Post Trade</span>
              </button>
              <div className="hidden sm:flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold text-sm">
                  SM
                </div>
                <div className="text-sm">
                  <div className="flex items-center gap-1.5">
                    <p className="text-white font-medium">Sarah Mitchell</p>
                    <Award size={14} className="text-blue-400" />
                  </div>
                  <p className="text-xs text-slate-400">Verified Advisor</p>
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
          <h2 className="text-3xl font-bold text-white mb-2">Welcome Back, Sarah</h2>
          <p className="text-slate-400">Here's your trading performance overview</p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Win Rate */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
                <Target className="text-green-400" size={24} />
              </div>
              <span className="text-xs px-2.5 py-1 rounded-lg bg-green-500/10 text-green-400 font-semibold border border-green-500/20">
                +2.3%
              </span>
            </div>
            <h3 className="text-slate-400 text-sm font-medium mb-1">Accuracy Rate</h3>
            <p className="text-3xl font-bold text-white mb-1">{stats.winRate}%</p>
            <p className="text-xs text-slate-500">Last 30 days</p>
          </div>

          {/* Total Trades */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <BarChart3 className="text-blue-400" size={24} />
              </div>
              <span className="text-xs px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-400 font-semibold border border-blue-500/20">
                +18
              </span>
            </div>
            <h3 className="text-slate-400 text-sm font-medium mb-1">Total Trades</h3>
            <p className="text-3xl font-bold text-white mb-1">{stats.totalTrades}</p>
            <p className="text-xs text-slate-500">{stats.openTrades} currently open</p>
          </div>

          {/* Average Return */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                <TrendingUp className="text-cyan-400" size={24} />
              </div>
              <span className="text-xs px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 font-semibold border border-cyan-500/20">
                +5.1%
              </span>
            </div>
            <h3 className="text-slate-400 text-sm font-medium mb-1">Avg Return</h3>
            <p className="text-3xl font-bold text-white mb-1">+{stats.avgReturn}%</p>
            <p className="text-xs text-slate-500">Per closed trade</p>
          </div>

          {/* Followers */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center">
                <Users className="text-purple-400" size={24} />
              </div>
              <span className="text-xs px-2.5 py-1 rounded-lg bg-purple-500/10 text-purple-400 font-semibold border border-purple-500/20">
                +234
              </span>
            </div>
            <h3 className="text-slate-400 text-sm font-medium mb-1">Followers</h3>
            <p className="text-3xl font-bold text-white mb-1">{stats.followers.toLocaleString()}</p>
            <p className="text-xs text-slate-500">Active subscribers</p>
          </div>
        </div>

        {/* Trade History Section */}
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-xl overflow-hidden">
          <div className="p-6 border-b border-slate-800">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-white mb-1">Recent Trades</h3>
                <p className="text-sm text-slate-400">All trades are publicly verified and tracked</p>
              </div>
              <button className="text-sm text-blue-400 hover:text-blue-300 font-semibold transition-colors">
                View All
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-950/50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Symbol</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Entry</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Exit</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Return</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Market</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {trades.map((trade) => (
                  <tr key={trade.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-semibold text-white">{trade.symbol}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                        trade.type === "Long" 
                          ? "bg-green-500/10 text-green-400 border-green-500/20" 
                          : "bg-red-500/10 text-red-400 border-red-500/20"
                      }`}>
                        {trade.type === "Long" ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                        {trade.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-slate-300">
                      ${trade.entryPrice.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-slate-300">
                      {trade.exitPrice ? `$${trade.exitPrice.toLocaleString()}` : "—"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {trade.returnPercent !== null ? (
                        <span className={`font-semibold ${
                          trade.returnPercent > 0 ? "text-green-400" : "text-red-400"
                        }`}>
                          {trade.returnPercent > 0 ? "+" : ""}{trade.returnPercent}%
                        </span>
                      ) : (
                        <span className="text-slate-500">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-slate-400">{trade.market}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-1.5 text-sm text-slate-400">
                        <Calendar size={14} />
                        {new Date(trade.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border ${getStatusBadge(trade.status)}`}>
                        {getStatusIcon(trade.status)}
                        {trade.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Post Trade Modal */}
      {showPostModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-2">Post New Trade</h3>
            <p className="text-slate-400 text-sm mb-6">All trades are publicly verified</p>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-300 block mb-2">Symbol</label>
                <input
                  type="text"
                  placeholder="e.g., AAPL, BTC/USD"
                  className="w-full px-4 py-3 bg-slate-950/50 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-300 block mb-2">Type</label>
                  <select className="w-full px-4 py-3 bg-slate-950/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all">
                    <option>Long</option>
                    <option>Short</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-300 block mb-2">Market</label>
                  <select className="w-full px-4 py-3 bg-slate-950/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all">
                    <option>Stocks</option>
                    <option>Crypto</option>
                    <option>Forex</option>
                    <option>Options</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium text-slate-300 block mb-2">Entry Price</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  className="w-full px-4 py-3 bg-slate-950/50 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <button
                onClick={() => setShowPostModal(false)}
                className="flex-1 px-4 py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg transition-all"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowPostModal(false)}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold rounded-lg shadow-lg shadow-blue-500/50 transition-all"
              >
                Post Trade
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdvisorHome;
