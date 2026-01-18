import { useState } from 'react';
import { ArrowLeft, Star, TrendingUp, TrendingDown, Users, ShieldCheck, Mail, Award, Target, BarChart3, Clock, DollarSign, CreditCard, Bookmark, BookmarkCheck, CheckCircle } from 'lucide-react';
import { AreaChart, Area, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { Advisor } from '../types';

interface AdvisorProfilePageProps {
  advisor: Advisor;
  isFollowing: boolean;
  isFollowingAdvisor: boolean;
  isSaved: boolean;
  onFollow: () => void;
  onFollowAdvisor: () => void;
  onSave: () => void;
  onContact: () => void;
  onBack: () => void;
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

const performanceData = [
  { month: 'Jan', roi: 8 },
  { month: 'Feb', roi: 15 },
  { month: 'Mar', roi: 22 },
  { month: 'Apr', roi: 18 },
  { month: 'May', roi: 28 },
  { month: 'Jun', roi: 35 },
];

const drawdownData = [
  { month: 'Jan', drawdown: -2 },
  { month: 'Feb', drawdown: -1.5 },
  { month: 'Mar', drawdown: -3 },
  { month: 'Apr', drawdown: -2.5 },
  { month: 'May', drawdown: -1 },
  { month: 'Jun', drawdown: -2 },
];

export function AdvisorProfilePage({ advisor, isFollowing, isFollowingAdvisor, isSaved, onFollow, onFollowAdvisor, onSave, onContact, onBack }: AdvisorProfilePageProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'performance' | 'strategy' | 'reviews' | 'credentials'>('overview');

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'performance', label: 'Performance' },
    { id: 'strategy', label: 'Strategy' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'credentials', label: 'Credentials' }
  ];

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-6 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to advisors
      </button>

      {/* Hero Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden mb-8">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-32"></div>
        <div className="px-6 sm:px-8 pb-8">
          <div className="flex flex-col lg:flex-row gap-6 -mt-16">
            {/* Profile Image */}
            <div className="flex-shrink-0 mx-auto lg:mx-0">
              <div className="relative">
                <div className="w-32 h-32 rounded-2xl overflow-hidden border-4 border-slate-900 shadow-xl">
                  <img
                    src={imageMap[advisor.image]}
                    alt={advisor.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1 pt-32 lg:pt-20 text-center lg:text-left">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                <div>
                  <div className="flex flex-col sm:flex-row items-center lg:items-start gap-2 sm:gap-3 mb-2">
                    <h1 className="text-3xl font-bold text-white">
                      {advisor.name}
                    </h1>
                    <div className="flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-3 py-1.5 rounded-lg shadow-lg">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="font-semibold">#{advisor.ranking} Ranked</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-3">
                    <span className="px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-lg font-medium">
                      {advisor.category}
                    </span>
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium ${
                      advisor.riskLevel === 'Low' ? 'bg-green-500/10 border border-green-500/20 text-green-400' :
                      advisor.riskLevel === 'Medium' ? 'bg-yellow-500/10 border border-yellow-500/20 text-yellow-400' :
                      'bg-red-500/10 border border-red-500/20 text-red-400'
                    }`}>
                      <span className={`w-2 h-2 rounded-full ${
                        advisor.riskLevel === 'Low' ? 'bg-green-500' :
                        advisor.riskLevel === 'Medium' ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`} />
                      {advisor.riskLevel} Risk
                    </span>
                    {advisor.verified && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-500/10 border border-green-500/20 text-green-400 rounded-lg font-medium">
                        <ShieldCheck className="w-4 h-4" />
                        Verified Advisor
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      <span>{advisor.experience} years experience</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-4 h-4" />
                      <span>{advisor.followers.toLocaleString()} followers</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 justify-center lg:justify-end">
                  <button 
                    onClick={onFollow}
                    className={`px-4 py-2.5 rounded-xl font-medium transition-colors shadow-lg flex items-center gap-2 ${
                      isFollowing
                        ? 'bg-green-500/10 border-2 border-green-500/50 text-green-400'
                        : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/30'
                    }`}
                  >
                    {isFollowing ? <CreditCard className="w-4 h-4" /> : <CreditCard className="w-4 h-4" />}
                    {isFollowing ? 'Subscribed' : 'Subscribe'}
                  </button>
                  <button 
                    onClick={onFollowAdvisor}
                    className={`px-4 py-2.5 rounded-xl font-medium transition-colors flex items-center gap-2 border-2 ${
                      isFollowingAdvisor
                        ? 'bg-blue-500/10 border-blue-500/50 text-blue-400'
                        : 'bg-slate-800 border-slate-700 hover:border-blue-500/50 text-slate-300 hover:text-white'
                    }`}
                  >
                    <Users className="w-4 h-4" />
                    {isFollowingAdvisor ? 'Following' : 'Follow'}
                  </button>
                  <button 
                    onClick={onSave}
                    className={`px-4 py-2.5 rounded-xl font-medium transition-colors flex items-center gap-2 border-2 ${
                      isSaved
                        ? 'bg-yellow-500/10 border-yellow-500/50 text-yellow-400'
                        : 'bg-slate-800 border-slate-700 hover:border-yellow-500/50 text-slate-300 hover:text-yellow-400'
                    }`}
                  >
                    {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                    {isSaved ? 'Saved' : 'Save'}
                  </button>
                  <button 
                    onClick={onContact}
                    className="px-4 py-2.5 bg-slate-800 border-2 border-slate-700 hover:border-blue-500/50 text-slate-300 hover:text-white rounded-xl font-medium transition-colors flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    Contact
                  </button>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <div className="flex items-center gap-1">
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
                <span className="text-xl font-bold text-white">{advisor.rating}</span>
                <span className="text-slate-500">out of 5</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-green-400" />
            <span className="text-sm font-medium text-green-400">Total ROI</span>
          </div>
          <div className="text-4xl font-bold text-green-400 mb-1">+{advisor.roi}%</div>
          <div className="text-sm text-green-400/70">Since inception</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-5 h-5 text-slate-400" />
            <span className="text-sm font-medium text-slate-400">Win Rate</span>
          </div>
          <div className="text-4xl font-bold text-white mb-1">{advisor.winRate}%</div>
          <div className="text-sm text-slate-500">Successful trades</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-2">
            <BarChart3 className="w-5 h-5 text-slate-400" />
            <span className="text-sm font-medium text-slate-400">Strategy</span>
          </div>
          <div className="text-xl font-bold text-white mb-1">{advisor.strategyType}</div>
          <div className="text-sm text-slate-500">Primary approach</div>
        </div>

        <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <DollarSign className="w-5 h-5 text-blue-400" />
            <span className="text-sm font-medium text-blue-400">Monthly Fee</span>
          </div>
          <div className="text-4xl font-bold text-blue-400 mb-1">₹{advisor.subscriptionFee || 0}</div>
          <div className="text-sm text-blue-400/70">Subscription cost</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="border-b border-slate-800 flex overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-4 font-medium transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-8">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white mb-4">About</h3>
                <p className="text-slate-400 leading-relaxed">{advisor.about}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white mb-2">Markets Traded</h3>
                <div className="flex flex-wrap gap-2">
                  {advisor.markets.map(market => (
                    <span key={market} className="px-3 py-1.5 bg-slate-800 border border-slate-700 text-slate-300 rounded-lg text-sm font-medium">
                      {market}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white mb-2">Risk Profile</h3>
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium ${
                  advisor.riskLevel === 'Low' ? 'bg-green-500/10 border border-green-500/20 text-green-400' :
                  advisor.riskLevel === 'Medium' ? 'bg-yellow-500/10 border border-yellow-500/20 text-yellow-400' :
                  'bg-red-500/10 border border-red-500/20 text-red-400'
                }`}>
                  {advisor.riskLevel} Risk Tolerance
                </div>
              </div>
            </div>
          )}

          {activeTab === 'performance' && (
            <div className="space-y-8">
              <div>
                <h3 className="text-sm font-semibold text-slate-300 mb-4">ROI Over Time</h3>
                <div className="w-full bg-slate-800/50 rounded-xl p-4" style={{ height: '300px' }}>
                  <ResponsiveContainer width="100%" height="100%" minHeight={250}>
                    <AreaChart data={performanceData}>
                      <defs>
                        <linearGradient id="colorRoi" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="month" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }} />
                      <Area type="monotone" dataKey="roi" stroke="#10b981" strokeWidth={2} fill="url(#colorRoi)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-300 mb-4">Drawdown Analysis</h3>
                <div className="w-full bg-slate-800/50 rounded-xl p-4" style={{ height: '300px' }}>
                  <ResponsiveContainer width="100%" height="100%" minHeight={250}>
                    <LineChart data={drawdownData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="month" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }} />
                      <Line type="monotone" dataKey="drawdown" stroke="#ef4444" strokeWidth={2} dot={{ fill: '#ef4444' }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
              
              {/* Trade Signals History */}
              <div>
                <h3 className="text-sm font-semibold text-slate-300 mb-4">Recent Trade Signals</h3>
                <div className="bg-slate-800/50 rounded-xl p-4">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-slate-700">
                          <th className="text-left py-3 px-4 text-sm font-semibold text-slate-400">Asset</th>
                          <th className="text-left py-3 px-4 text-sm font-semibold text-slate-400">Action</th>
                          <th className="text-left py-3 px-4 text-sm font-semibold text-slate-400">Entry Price</th>
                          <th className="text-left py-3 px-4 text-sm font-semibold text-slate-400">Exit Price</th>
                          <th className="text-left py-3 px-4 text-sm font-semibold text-slate-400">P&L</th>
                          <th className="text-left py-3 px-4 text-sm font-semibold text-slate-400">Status</th>
                          <th className="text-left py-3 px-4 text-sm font-semibold text-slate-400">Timestamp</th>
                        </tr>
                      </thead>
                      <tbody>
                        {/* Most recent first - 2026-01-16 */}
                        <tr className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                          <td className="py-4 px-4">
                            <span className="font-semibold text-white">HDFC</span>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              <TrendingUp className="w-4 h-4 text-blue-400" />
                              <span className="text-blue-400 font-medium">Buy</span>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-slate-300">₹1,654.20</td>
                          <td className="py-4 px-4 text-slate-300">—</td>
                          <td className="py-4 px-4">
                            <span className="text-slate-500">—</span>
                          </td>
                          <td className="py-4 px-4">
                            <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-500/20 text-blue-400 border border-blue-500/30">
                              Open
                            </span>
                          </td>
                          <td className="py-4 px-4 text-sm text-slate-500">2026-01-16 14:30:12</td>
                        </tr>
                        {/* 2026-01-15 10:22:45 */}
                        <tr className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-white">TCS</span>
                              <CheckCircle className="w-4 h-4 text-blue-400" />
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              <TrendingDown className="w-4 h-4 text-orange-400" />
                              <span className="text-orange-400 font-medium">Sell</span>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-slate-300">₹3,842.30</td>
                          <td className="py-4 px-4 text-slate-300">₹3,798.90</td>
                          <td className="py-4 px-4">
                            <div>
                              <div className="font-semibold text-green-400">+₹4,340</div>
                              <div className="text-xs text-green-400">+1.13%</div>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-700/50 text-slate-400 border border-slate-600">
                              Closed
                            </span>
                          </td>
                          <td className="py-4 px-4 text-sm text-slate-500">2026-01-15 10:22:45</td>
                        </tr>
                        {/* 2026-01-15 09:15:23 */}
                        <tr className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-white">RELIANCE</span>
                              <CheckCircle className="w-4 h-4 text-blue-400" />
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              <TrendingUp className="w-4 h-4 text-blue-400" />
                              <span className="text-blue-400 font-medium">Buy</span>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-slate-300">₹2,456.80</td>
                          <td className="py-4 px-4 text-slate-300">₹2,589.50</td>
                          <td className="py-4 px-4">
                            <div>
                              <div className="font-semibold text-green-400">+₹113,270</div>
                              <div className="text-xs text-green-400">+5.40%</div>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-700/50 text-slate-400 border border-slate-600">
                              Closed
                            </span>
                          </td>
                          <td className="py-4 px-4 text-sm text-slate-500">2026-01-15 09:15:23</td>
                        </tr>
                        {/* 2026-01-14 */}
                        <tr className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-white">INFY</span>
                              <CheckCircle className="w-4 h-4 text-blue-400" />
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              <TrendingUp className="w-4 h-4 text-blue-400" />
                              <span className="text-blue-400 font-medium">Buy</span>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-slate-300">₹1,456.75</td>
                          <td className="py-4 px-4 text-slate-300">₹1,432.50</td>
                          <td className="py-4 px-4">
                            <div>
                              <div className="font-semibold text-red-400">-₹2,425</div>
                              <div className="text-xs text-red-400">-1.67%</div>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-700/50 text-slate-400 border border-slate-600">
                              Closed
                            </span>
                          </td>
                          <td className="py-4 px-4 text-sm text-slate-500">2026-01-14 11:45:33</td>
                        </tr>
                        {/* 2026-01-13 */}
                        <tr className="hover:bg-slate-700/30 transition-colors">
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-white">ICICIBANK</span>
                              <CheckCircle className="w-4 h-4 text-blue-400" />
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              <TrendingDown className="w-4 h-4 text-orange-400" />
                              <span className="text-orange-400 font-medium">Sell</span>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-slate-300">₹1,089.60</td>
                          <td className="py-4 px-4 text-slate-300">₹1,072.30</td>
                          <td className="py-4 px-4">
                            <div>
                              <div className="font-semibold text-green-400">+₹17,730</div>
                              <div className="text-xs text-green-400">-1.59%</div>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-700/50 text-slate-400 border border-slate-600">
                              Closed
                            </span>
                          </td>
                          <td className="py-4 px-4 text-sm text-slate-500">2026-01-13 15:18:54</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'strategy' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-white mb-2">Trading Methodology</h3>
                <p className="text-slate-400">{advisor.methodology || 'Methodology information not available'}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white mb-2">Time Horizon</h3>
                <p className="text-slate-400">{advisor.timeHorizon || 'Time horizon information not available'}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white mb-2">Instruments Used</h3>
                <div className="flex flex-wrap gap-2">
                  {advisor.instruments?.map(instrument => (
                    <span key={instrument} className="px-3 py-1.5 bg-slate-800 border border-slate-700 text-slate-300 rounded-lg text-sm">
                      {instrument}
                    </span>
                  )) || <p className="text-slate-500">Not specified</p>}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white mb-2">Risk Management</h3>
                <p className="text-slate-400">{advisor.riskManagement || 'Risk management information not available'}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white mb-2">Capital Requirement</h3>
                <p className="text-slate-400">{advisor.capitalRequirement || 'Capital requirement not specified'}</p>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-6">
              <div className="bg-slate-800/50 rounded-xl p-6">
                <h4 className="font-semibold text-white mb-2">John Investor</h4>
                <p className="text-sm text-slate-500 mb-2">Retail Investor</p>
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-slate-400">Following this advisor has transformed my trading approach. Consistent and transparent.</p>
              </div>
              <div className="bg-slate-800/50 rounded-xl p-6">
                <h4 className="font-semibold text-white mb-2">Emily Roberts</h4>
                <p className="text-sm text-slate-500 mb-2">Portfolio Manager</p>
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-slate-400">Professional insights and excellent risk management. Highly recommended.</p>
              </div>
            </div>
          )}

          {activeTab === 'credentials' && (
            <div className="space-y-6">
              {advisor.verified && (
                <div>
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-green-400" />
                    Verification Status
                  </h3>
                  <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-xl p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <ShieldCheck className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-green-400 mb-1">Verified Advisor</h4>
                        <p className="text-sm text-green-400/70">This advisor has been verified by our platform and meets all regulatory requirements.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div>
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-blue-400" />
                  Certifications
                </h3>
                <div className="space-y-3">
                  {advisor.certifications.map(cert => (
                    <div key={cert} className="flex items-center gap-3 p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg">
                      <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Award className="w-5 h-5 text-white" />
                      </div>
                      <span className="font-medium text-white">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-4">Contact Information</h3>
                <div className="bg-slate-800/50 rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-slate-400" />
                    <span className="text-slate-300">
                      {advisor.email.split('@')[0].substring(0, 3)}***@{advisor.email.split('@')[1]}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 mt-3">
                    Full contact details available after subscribing to this advisor.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}