import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { 
  Shield, 
  BarChart3, 
  TrendingUp, 
  CheckCircle2, 
  Award, 
  Activity, 
  Send, 
  Edit, 
  Lock,
  Clock,
  AlertCircle,
  Eye,
  Users,
  Signal,
  Info
} from 'lucide-react';
import { TradeSignalForm } from './TradeSignalForm';
import { TradeHistoryTable } from './TradeHistoryTable';
import { PerformanceCharts } from './PerformanceCharts';
import { TrustScoreBreakdown } from './TrustScoreBreakdown';
import { SEBIVerificationCard } from './SEBIVerificationCard';
import { TradeIntegrityBanner } from './TradeIntegrityBanner';
import { TrustScoreModal } from './TrustScoreModal';
import { InvestorParityNotice } from './InvestorParityNotice';

export function AdvisorDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [showTrustScoreModal, setShowTrustScoreModal] = useState(false);

  // Mock advisor data
  const advisorData = {
    name: 'Rajesh Kumar',
    registrationId: 'INV000012345',
    yearsOfExperience: 8,
    marketType: 'Equity & F&O',
    trustScore: 87,
    profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh',
    verified: true
  };

  const transparencyStats = [
    {
      icon: CheckCircle2,
      title: 'API Price Verified Trades',
      value: '100%',
      description: 'All trades verified with exchange APIs',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      icon: Lock,
      title: 'Trade History Locked',
      value: 'Immutable',
      description: 'No edit or delete allowed',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      icon: Clock,
      title: 'Exchange Timestamped',
      value: 'Real-time',
      description: 'Execution timestamped at source',
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10'
    }
  ];

  const performanceMetrics = [
    { label: 'Total Trades', value: '342', trend: '+12%' },
    { label: 'Win Rate', value: '68.5%', trend: '+3.2%' },
    { label: 'Avg Return', value: '4.2%', trend: '+0.8%' },
    { label: 'Max Drawdown', value: '-12.3%', trend: 'Improved' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-xl font-semibold text-foreground">RA Hub</h1>
                <p className="text-sm text-muted-foreground">Registered Advisor Dashboard</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" className="border-border hover:bg-secondary">
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </Button>
              <Avatar className="border-2 border-primary/30">
                <AvatarImage src={advisorData.profileImage} />
                <AvatarFallback>RK</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Advisor Profile Card */}
        <Card className="mb-8 bg-card border-border">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
              <div className="flex items-start space-x-4">
                <Avatar className="h-20 w-20 border-4 border-primary/20 shadow-lg">
                  <AvatarImage src={advisorData.profileImage} />
                  <AvatarFallback className="text-2xl bg-primary/10 text-primary">RK</AvatarFallback>
                </Avatar>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <h2 className="text-2xl font-semibold text-foreground">{advisorData.name}</h2>
                    {advisorData.verified && (
                      <Badge variant="default" className="bg-primary">
                        <CheckCircle2 className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Shield className="h-4 w-4 mr-1" />
                      <span>Registration ID: {advisorData.registrationId}</span>
                    </div>
                    <div className="flex items-center">
                      <Award className="h-4 w-4 mr-1" />
                      <span>{advisorData.yearsOfExperience} Years Experience</span>
                    </div>
                    <div className="flex items-center">
                      <Activity className="h-4 w-4 mr-1" />
                      <span>{advisorData.marketType}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trust Score - Prominent - Clickable */}
              <div 
                className="flex flex-col items-center md:items-end space-y-2 cursor-pointer hover:opacity-80 transition-opacity"
                onClick={() => setShowTrustScoreModal(true)}
              >
                <div className="text-center md:text-right">
                  <div className="flex items-center gap-1 mb-1">
                    <p className="text-sm text-muted-foreground">Trust Score</p>
                    <Info className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-5xl font-bold text-[#22C55E]">{advisorData.trustScore}</div>
                    <div className="text-2xl text-muted-foreground">/100</div>
                  </div>
                  <Badge variant="outline" className="mt-2 border-[#22C55E] text-[#22C55E]">
                    Excellent
                  </Badge>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mt-6">
              <Button className="bg-primary hover:bg-primary/90">
                <Send className="h-4 w-4 mr-2" />
                Post Trade Signal
              </Button>
              <Button variant="outline" className="border-border hover:bg-secondary">
                <Edit className="h-4 w-4 mr-2" />
                Edit Profile
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* SEBI Verification Card */}
        <div className="mb-8">
          <SEBIVerificationCard />
        </div>

        {/* Transparency Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {transparencyStats.map((stat, index) => (
            <Card 
              key={index} 
              className="hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer border-border hover:border-primary/50"
            >
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg ${stat.bgColor} ${stat.color} transition-all duration-300 hover:scale-110`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
                <h3 className="font-semibold mb-1 text-foreground">{stat.title}</h3>
                <p className="text-2xl font-bold mb-2 text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Helper Text */}
        <Card className="mb-8 bg-primary/5 border-primary/20">
          <CardContent className="pt-4 pb-4">
            <div className="flex items-start space-x-3">
              <AlertCircle className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground">
                  Advisors are held accountable for every trade
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  All trade signals are immutably recorded and verified through exchange APIs. Your credibility is built on transparent, tamper-proof performance.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="signal">Post Signal</TabsTrigger>
            <TabsTrigger value="trades">Trade History</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Performance Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {performanceMetrics.map((metric, index) => (
                <Card 
                  key={index}
                  className="hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer border-border hover:border-primary/50"
                >
                  <CardContent className="pt-6">
                    <p className="text-sm text-muted-foreground mb-1">{metric.label}</p>
                    <p className="text-2xl font-bold mb-1 text-foreground">{metric.value}</p>
                    <div className="flex items-center text-sm text-green-600">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      {metric.trend}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Charts */}
            <PerformanceCharts />

            {/* Recent Trades */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Trade Signals</CardTitle>
                <CardDescription>Latest 5 trade signals posted</CardDescription>
              </CardHeader>
              <CardContent>
                <TradeHistoryTable limit={5} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Post Signal Tab */}
          <TabsContent value="signal" className="space-y-6">
            {/* Trade Integrity Banner */}
            <TradeIntegrityBanner />
            
            <Card>
              <CardHeader>
                <CardTitle>Share Trade Signal</CardTitle>
                <CardDescription>
                  Post a verified trade signal. Entry prices are auto-fetched and locked.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <TradeSignalForm />
                <Separator className="my-6" />
                <div className="flex items-start space-x-2 text-sm text-muted-foreground">
                  <Lock className="h-4 w-4 mt-0.5" />
                  <p>No manipulation of trade history allowed. All signals are permanently recorded and verified.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Trades Tab */}
          <TabsContent value="trades">
            <Card>
              <CardHeader>
                <CardTitle>Trade History</CardTitle>
                <CardDescription>
                  Complete history of all trade signals with verified execution data
                </CardDescription>
              </CardHeader>
              <CardContent>
                <TradeHistoryTable />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <PerformanceCharts />
            <TrustScoreBreakdown trustScore={advisorData.trustScore} />
            
            {/* Investor Parity Notice */}
            <InvestorParityNotice />
          </TabsContent>
        </Tabs>

        {/* Trust Score Modal */}
        <TrustScoreModal 
          open={showTrustScoreModal}
          onOpenChange={setShowTrustScoreModal}
          trustScore={advisorData.trustScore}
        />
      </div>
    </div>
  );
}