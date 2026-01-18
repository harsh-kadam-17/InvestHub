import { Star, TrendingUp, Users, ShieldCheck, Mail, Award, Target, BarChart3, Clock, DollarSign, UserCheck, UserPlus } from 'lucide-react';
import { Advisor } from '../App';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface AdvisorProfileProps {
  advisor: Advisor;
  onBack: () => void;
  isFollowing: boolean;
  onFollow: () => void;
  onContact: () => void;
}

const imageMap: { [key: string]: string } = {
  'professional businessman': 'https://images.unsplash.com/photo-1601489865452-407a1b801dde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc21hbnxlbnwxfHx8fDE3Njg2NDU1NjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'professional businesswoman': 'https://images.unsplash.com/photo-1496180470114-6ef490f3ff22?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc3dvbWFufGVufDF8fHx8MTc2ODY0NTU2NXww&ixlib=rb-4.1.0&q=80&w=1080',
  'professional trader': 'https://images.unsplash.com/photo-1764389119308-4f3da576b9d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0cmFkZXJ8ZW58MXx8fHwxNzY4NjQ1NTY1fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'professional analyst': 'https://images.unsplash.com/photo-1716878906849-17ed9e9e6186?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhbmFseXN0fGVufDF8fHx8MTc2ODY0NTU2NXww&ixlib=rb-4.1.0&q=80&w=1080',
  'professional investor': 'https://images.unsplash.com/photo-1484981138541-3d074aa97716?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBpbnZlc3RvcnxlbnwxfHx8fDE3Njg2NDU1NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'professional forex trader': 'https://images.unsplash.com/photo-1660895897206-54f92c632506?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBmb3JleCUyMHRyYWRlcnxlbnwxfHx8fDE3Njg2NDU1NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'professional wealth advisor': 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGV4ZWN1dGl2ZXxlbnwxfHx8fDE3Njg2NDU1Njl8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'professional tech analyst': 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBhZHZpc29yfGVufDF8fHx8MTc2ODY0NTU2OXww&ixlib=rb-4.1.0&q=80&w=1080',
  'business professional portrait': 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGV4ZWN1dGl2ZXxlbnwxfHx8fDE3Njg2NDU1Njl8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'corporate executive': 'https://images.unsplash.com/photo-1758520144420-3e5b22e9b9a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBleGVjdXRpdmV8ZW58MXx8fHwxNzY4NjQ2MDQyfDA&ixlib=rb-4.1.0&q=80&w=1080',
  'professional woman': 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbnxlbnwxfHx8fDE3Njg1NTE2NzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'finance professional': 'https://images.unsplash.com/photo-1746221331496-a87689fc8eb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNlJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc2ODY0NjA0M3ww&ixlib=rb-4.1.0&q=80&w=1080',
  'business consultant': 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNvbnN1bHRhbnR8ZW58MXx8fHwxNzY4NjQ2MDQzfDA&ixlib=rb-4.1.0&q=80&w=1080',
  'professional advisor': 'https://images.unsplash.com/photo-1606471029913-9dbf1df2bd8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhZHZpc29yfGVufDF8fHx8MTc2ODY0MzA1M3ww&ixlib=rb-4.1.0&q=80&w=1080',
  'business person': 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBlcnNvbnxlbnwxfHx8fDE3Njg1NzM3NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'professional headshot': 'https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdHxlbnwxfHx8fDE3Njg2NDM2Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080'
};

// Mock performance data
const performanceData = [
  { month: 'Jan', roi: 8 },
  { month: 'Feb', roi: 15 },
  { month: 'Mar', roi: 22 },
  { month: 'Apr', roi: 18 },
  { month: 'May', roi: 28 },
  { month: 'Jun', roi: 35 },
  { month: 'Jul', roi: 42 },
  { month: 'Aug', roi: 38 },
  { month: 'Sep', roi: 48 },
  { month: 'Oct', roi: 55 },
  { month: 'Nov', roi: 62 },
  { month: 'Dec', roi: 68 }
];

const drawdownData = [
  { month: 'Jan', drawdown: -2 },
  { month: 'Feb', drawdown: -1.5 },
  { month: 'Mar', drawdown: -3 },
  { month: 'Apr', drawdown: -2.5 },
  { month: 'May', drawdown: -1 },
  { month: 'Jun', drawdown: -2 },
  { month: 'Jul', drawdown: -1.8 },
  { month: 'Aug', drawdown: -3.2 },
  { month: 'Sep', drawdown: -1.2 },
  { month: 'Oct', drawdown: -2.8 },
  { month: 'Nov', drawdown: -1.5 },
  { month: 'Dec', drawdown: -0.8 }
];

// Mock testimonials
const testimonials = [
  {
    name: 'John Anderson',
    role: 'Retail Investor',
    rating: 5,
    text: 'Following this advisor has completely transformed my trading approach. The consistency and transparency are unmatched.'
  },
  {
    name: 'Emily Roberts',
    role: 'Portfolio Manager',
    rating: 5,
    text: 'Professional insights and excellent risk management. I\'ve seen significant improvements in my portfolio returns.'
  },
  {
    name: 'Michael Chen',
    role: 'Day Trader',
    rating: 4,
    text: 'Great strategies and clear communication. The advisor provides detailed analysis for every trade recommendation.'
  }
];

export function AdvisorProfile({ advisor, isFollowing, onFollow, onContact }: AdvisorProfileProps) {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4 sm:py-8 pb-20">
      {/* Hero Section */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden mb-6 sm:mb-8">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 h-24 sm:h-32"></div>
        <div className="px-4 sm:px-8 pb-6 sm:pb-8">
          <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 -mt-12 sm:-mt-16">
            {/* Profile Image */}
            <div className="flex-shrink-0 mx-auto lg:mx-0">
              <div className="relative">
                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl overflow-hidden border-4 border-white shadow-xl">
                  <img
                    src={imageMap[advisor.image]}
                    alt={advisor.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {advisor.verified && (
                  <div className="absolute -bottom-2 -right-2 bg-green-500 text-white p-2 sm:p-3 rounded-xl shadow-lg">
                    <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                )}
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1 pt-0 sm:pt-4 text-center lg:text-left">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                <div>
                  <div className="flex flex-col sm:flex-row items-center lg:items-start gap-2 sm:gap-3 mb-2">
                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                      {advisor.name}
                    </h1>
                    <div className="flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-3 py-1.5 rounded-lg shadow-lg">
                      <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" />
                      <span className="text-sm sm:text-base font-semibold">#{advisor.ranking} Ranked</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3 mb-3">
                    <span className="inline-flex items-center px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm sm:text-base font-medium">
                      {advisor.category}
                    </span>
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium text-sm sm:text-base ${
                      advisor.riskLevel === 'Low' ? 'bg-green-50 text-green-700' :
                      advisor.riskLevel === 'Medium' ? 'bg-yellow-50 text-yellow-700' :
                      'bg-red-50 text-red-700'
                    }`}>
                      <span className={`w-2 h-2 rounded-full ${
                        advisor.riskLevel === 'Low' ? 'bg-green-500' :
                        advisor.riskLevel === 'Medium' ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`} />
                      {advisor.riskLevel} Risk
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 text-sm sm:text-base text-slate-600">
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

                <div className="flex flex-col sm:flex-row gap-3 mx-auto lg:mx-0">
                  <button 
                    onClick={onFollow}
                    className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-medium transition-colors shadow-lg flex items-center justify-center gap-2 text-sm sm:text-base ${
                      isFollowing
                        ? 'bg-green-100 text-green-700 shadow-green-600/20'
                        : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/30'
                    }`}
                  >
                    {isFollowing ? (
                      <>
                        <UserCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                        Following
                      </>
                    ) : (
                      <>
                        <UserPlus className="w-4 h-4 sm:w-5 sm:h-5" />
                        Follow Advisor
                      </>
                    )}
                  </button>
                  <button 
                    onClick={onContact}
                    className="px-4 sm:px-6 py-2.5 sm:py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 text-sm sm:text-base"
                  >
                    <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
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
                      className={`w-4 h-4 sm:w-5 sm:h-5 ${
                        i < Math.floor(advisor.rating)
                          ? 'text-yellow-500 fill-current'
                          : 'text-slate-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-lg sm:text-xl font-bold text-slate-900">{advisor.rating}</span>
                <span className="text-sm sm:text-base text-slate-500">out of 5</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-4 sm:p-6 border border-green-100 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
            <span className="text-xs sm:text-sm font-medium text-green-700">Total ROI</span>
          </div>
          <div className="text-2xl sm:text-4xl font-bold text-green-700 mb-1">+{advisor.roi}%</div>
          <div className="text-xs sm:text-sm text-green-600">Since inception</div>
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600" />
            <span className="text-xs sm:text-sm font-medium text-slate-700">Win Rate</span>
          </div>
          <div className="text-2xl sm:text-4xl font-bold text-slate-900 mb-1">{advisor.winRate}%</div>
          <div className="text-xs sm:text-sm text-slate-600">Successful trades</div>
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600" />
            <span className="text-xs sm:text-sm font-medium text-slate-700">Strategy</span>
          </div>
          <div className="text-base sm:text-xl font-bold text-slate-900 mb-1">{advisor.strategyType}</div>
          <div className="text-xs sm:text-sm text-slate-600">Primary approach</div>
        </div>

        <div className="bg-blue-50 rounded-2xl p-4 sm:p-6 border border-blue-100 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
            <span className="text-xs sm:text-sm font-medium text-blue-700">Monthly Fee</span>
          </div>
          <div className="text-2xl sm:text-4xl font-bold text-blue-700 mb-1">₹{advisor.subscriptionFee}</div>
          <div className="text-xs sm:text-sm text-blue-600">Subscription cost</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        {/* Left Column - About & Details */}
        <div className="lg:col-span-2 space-y-6 sm:space-y-8">
          {/* About */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4">About</h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">{advisor.about}</p>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-2">Markets Traded</h3>
                <div className="flex flex-wrap gap-2">
                  {advisor.markets.map(market => (
                    <span key={market} className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-xs sm:text-sm font-medium">
                      {market}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-2">Trading Strategy</h3>
                <p className="text-sm sm:text-base text-slate-600">{advisor.strategyType}</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-2">Risk Profile</h3>
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm sm:text-base ${
                  advisor.riskLevel === 'Low' ? 'bg-green-100 text-green-700' :
                  advisor.riskLevel === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  <span className={`w-2.5 h-2.5 rounded-full ${
                    advisor.riskLevel === 'Low' ? 'bg-green-500' :
                    advisor.riskLevel === 'Medium' ? 'bg-yellow-500' :
                    'bg-red-500'
                  }`} />
                  {advisor.riskLevel} Risk Tolerance
                </div>
              </div>
            </div>
          </div>

          {/* Performance Charts */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6">Performance</h2>
            
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-slate-700 mb-4">ROI Over Time</h3>
              <div className="w-full bg-slate-50/50 rounded-xl p-4" style={{ height: '300px' }}>
                <ResponsiveContainer width="100%" height="100%" minHeight={250}>
                  <AreaChart data={performanceData}>
                    <defs>
                      <linearGradient id="colorRoi" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" stroke="#64748b" style={{ fontSize: '12px' }} />
                    <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#fff', 
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        padding: '8px 12px',
                        fontSize: '14px'
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="roi" 
                      stroke="#10b981" 
                      strokeWidth={2}
                      fill="url(#colorRoi)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-700 mb-4">Drawdown Analysis</h3>
              <div className="w-full bg-slate-50/50 rounded-xl p-4" style={{ height: '300px' }}>
                <ResponsiveContainer width="100%" height="100%" minHeight={250}>
                  <LineChart data={drawdownData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" stroke="#64748b" style={{ fontSize: '12px' }} />
                    <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#fff', 
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        padding: '8px 12px',
                        fontSize: '14px'
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="drawdown" 
                      stroke="#ef4444" 
                      strokeWidth={2}
                      dot={{ fill: '#ef4444' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Testimonials */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6">Testimonials</h2>
            <div className="space-y-6">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="border-b border-slate-200 last:border-0 pb-6 last:pb-0">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="text-sm sm:text-base font-semibold text-slate-900">{testimonial.name}</h4>
                      <p className="text-xs sm:text-sm text-slate-600">{testimonial.role}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-500 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{testimonial.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Credentials & Contact */}
        <div className="space-y-6 sm:space-y-8">
          {/* Certifications */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">Certifications</h2>
            </div>
            <div className="space-y-3">
              {advisor.certifications.map(cert => (
                <div key={cert} className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                  <span className="text-sm sm:text-base font-medium text-slate-900">{cert}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-4">Contact Information</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600" />
                <span className="text-sm sm:text-base text-slate-700">
                  {advisor.email.split('@')[0].substring(0, 3)}***@{advisor.email.split('@')[1]}
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-4">
              Email address is masked for privacy. Follow this advisor to get full contact details.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl shadow-lg p-6 text-white">
            <h2 className="text-lg sm:text-xl font-bold mb-4">Quick Stats</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-blue-400">
                <span className="text-sm sm:text-base text-blue-100">Total Trades</span>
                <span className="text-xl sm:text-2xl font-bold">1,247</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-blue-400">
                <span className="text-sm sm:text-base text-blue-100">Avg. Return</span>
                <span className="text-xl sm:text-2xl font-bold">+12.3%</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-blue-400">
                <span className="text-sm sm:text-base text-blue-100">Max Drawdown</span>
                <span className="text-xl sm:text-2xl font-bold">-3.2%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm sm:text-base text-blue-100">Sharpe Ratio</span>
                <span className="text-xl sm:text-2xl font-bold">2.47</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}