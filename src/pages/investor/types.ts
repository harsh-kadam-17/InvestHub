export interface Advisor {
  id: string;
  name: string;
  email: string;
  category: string;
  bio: string;
  rating: number;
  roi: number;
  roi6M?: number;
  roi1Y?: number;
  winRate: number;
  followers: number;
  verified: boolean;
  riskLevel: 'Low' | 'Medium' | 'High';
  riskScore?: number;
  experience: number;
  image: string;
  ranking: number;
  strategyType: string;
  subscriptionFee?: number;
  about: string;
  markets: string[];
  certifications: string[];
  methodology?: string;
  timeHorizon?: string;
  instruments?: string[];
  riskManagement?: string;
  capitalRequirement?: string;
  maxDrawdown?: number;
  sharpeRatio?: number;
  totalTrades?: number;
  avgReturn?: number;
  trustScore?: number;
  trustScoreBreakdown?: {
    accuracy: number;
    risk: number;
    consistency: number;
  };
}

export interface Filters {
  category: string[];
  riskLevel: string[];
  verified: boolean;
  experienceRange: string[];
  roiMin: number;
  roiMax: number;
  winRateMin: number;
  winRateMax: number;
  subscriptionType: string[];
}

export interface Subscription {
  advisorId: string;
  planType: 'free' | 'basic' | 'premium';
  startDate: string;
  status: 'active' | 'expired' | 'cancelled';
  price: number;
}

export interface TradeSignal {
  id: string;
  advisorId: string;
  advisorName: string;
  symbol: string;
  type: 'BUY' | 'SELL';
  action: 'LONG' | 'SHORT';
  entryPrice: number;
  targetPrice?: number;
  stopLoss?: number;
  quantity?: number;
  lotSize?: number;
  riskLevel?: 'Low' | 'Medium' | 'High';
  tradeDuration?: string;
  status: 'active' | 'completed' | 'cancelled';
  signalDate: string;
  exitDate?: string;
  exitPrice?: number;
  pnl?: number;
  pnlPercentage?: number;
  notes?: string;
  timeframe?: string;
  confidence?: number;
  verified?: boolean;
  timestamp: string;
}

export interface InvestorState {
  subscriptions: Subscription[];
  trades: TradeSignal[];
  totalPnL: number;
}