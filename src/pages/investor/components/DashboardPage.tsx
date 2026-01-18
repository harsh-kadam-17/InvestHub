import { TrendingUp, TrendingDown, Users, Target, Activity, Clock, CheckCircle, XCircle, MessageSquare, ThumbsUp, Bookmark } from 'lucide-react';
import type { Advisor, Subscription, TradeSignal } from '../types';
import { useState } from 'react';
import { PostModal, type Post } from './PostModal';
import { mockPosts } from '../data/posts';
import { toast } from 'sonner';

interface DashboardPageProps {
  subscriptions: Subscription[];
  advisors: Advisor[];
  trades: TradeSignal[];
  onViewAdvisor: (id: string) => void;
  followedAdvisors: string[];
  onExecuteTrade: (tradeId: string) => void;
}

export function DashboardPage({ subscriptions, advisors, trades, onViewAdvisor, followedAdvisors, onExecuteTrade }: DashboardPageProps) {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const activeTrades = trades.filter(t => t.status === 'active');
  const completedTrades = trades
    .filter(t => t.status === 'completed')
    .sort((a, b) => new Date(b.exitDate || b.timestamp).getTime() - new Date(a.exitDate || a.timestamp).getTime());
  
  const totalPnL = completedTrades.reduce((sum, trade) => sum + (trade.pnl || 0), 0);
  const avgPnLPercentage = completedTrades.length > 0
    ? completedTrades.reduce((sum, trade) => sum + (trade.pnlPercentage || 0), 0) / completedTrades.length
    : 0;

  const winningTrades = completedTrades.filter(t => (t.pnlPercentage || 0) > 0).length;
  const winRate = completedTrades.length > 0 ? (winningTrades / completedTrades.length) * 100 : 0;

  // Filter posts from followed advisors
  const followedPosts = mockPosts.filter(post => 
    followedAdvisors.includes(post.advisorId)
  );

  const handleTrade = (trade: TradeSignal) => {
    const tradeAction = trade.action === 'LONG' ? 'BUY' : 'SELL';
    toast.success(`${tradeAction} order placed for ${trade.symbol}`, {
      description: `Entry: ₹${trade.entryPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })} | Target: ₹${trade.targetPrice?.toLocaleString('en-IN', { minimumFractionDigits: 2 }) || '—'}`
    });
    onExecuteTrade(trade.id);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Investor Dashboard</h1>
        <p className="text-slate-400">
          Track your subscriptions, active trades, and portfolio performance
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total P&L */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              {totalPnL >= 0 ? (
                <TrendingUp className="w-5 h-5 text-green-400" />
              ) : (
                <TrendingDown className="w-5 h-5 text-red-400" />
              )}
              <span className="text-sm text-slate-400 font-medium">Total P&L</span>
            </div>
          </div>
          <div className={`text-2xl font-bold ${totalPnL >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {totalPnL >= 0 ? '+' : ''}₹{totalPnL.toFixed(2)}
          </div>
          <div className="mt-2 text-xs text-slate-500">
            Avg {avgPnLPercentage >= 0 ? '+' : ''}{avgPnLPercentage.toFixed(2)}% per trade
          </div>
        </div>

        {/* Active Subscriptions */}
        <div className="bg-gradient-to-br from-blue-900/20 to-blue-800/20 border border-blue-500/20 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-400" />
              <span className="text-sm text-slate-400 font-medium">Subscriptions</span>
            </div>
          </div>
          <div className="text-2xl font-bold text-white">
            {subscriptions.filter(s => s.status === 'active').length}
          </div>
          <div className="mt-2 text-xs text-slate-500">
            Active advisors
          </div>
        </div>

        {/* Active Trades */}
        <div className="bg-gradient-to-br from-yellow-900/20 to-yellow-800/20 border border-yellow-500/20 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-yellow-400" />
              <span className="text-sm text-slate-400 font-medium">Active Trades</span>
            </div>
          </div>
          <div className="text-2xl font-bold text-white">
            {activeTrades.length}
          </div>
          <div className="mt-2 text-xs text-slate-500">
            Open positions
          </div>
        </div>

        {/* Win Rate */}
        <div className="bg-gradient-to-br from-green-900/20 to-green-800/20 border border-green-500/20 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-green-400" />
              <span className="text-sm text-slate-400 font-medium">Win Rate</span>
            </div>
          </div>
          <div className="text-2xl font-bold text-white">
            {winRate.toFixed(1)}%
          </div>
          <div className="mt-2 text-xs text-slate-500">
            {winningTrades}/{completedTrades.length} trades won
          </div>
        </div>
      </div>

      {/* Followed Advisor Posts */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Followed Advisor Posts</h2>
          <span className="text-sm text-slate-400">{followedPosts.length} posts</span>
        </div>
        
        {followedPosts.length === 0 ? (
          <div className="text-center py-12">
            <MessageSquare className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400 mb-2">No posts from followed advisors</p>
            <p className="text-sm text-slate-500">
              Follow advisors to see their latest posts
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {followedPosts.slice(0, 6).map(post => (
              <div 
                key={post.id} 
                className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 hover:border-blue-500/50 transition-all cursor-pointer group"
                onClick={() => setSelectedPost(post)}
              >
                {/* Author Info */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-slate-700">
                    <img 
                      src={post.advisorImage} 
                      alt={post.advisorName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-white text-sm">{post.advisorName}</h3>
                    <p className="text-xs text-slate-400">{post.timestamp}</p>
                  </div>
                </div>
                
                {/* Post Content Preview */}
                <p className="text-sm text-slate-300 line-clamp-3 mb-3">
                  {post.content}
                </p>
                
                {/* Post Image Preview */}
                {post.image && (
                  <div className="mb-3 rounded-lg overflow-hidden border border-slate-700">
                    <img 
                      src={post.image} 
                      alt="Post"
                      className="w-full h-32 object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                )}
                
                {/* Engagement Stats */}
                <div className="flex items-center gap-4 text-sm text-slate-400 pt-3 border-t border-slate-700">
                  <div className="flex items-center gap-1.5">
                    <ThumbsUp className="w-4 h-4" />
                    <span>{post.likes}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MessageSquare className="w-4 h-4" />
                    <span>{post.comments}</span>
                  </div>
                  {post.isSaved && (
                    <div className="ml-auto">
                      <Bookmark className="w-4 h-4 text-yellow-400 fill-current" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Active Trades */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-white">Active Trades</h2>
            <p className="text-sm text-slate-400 mt-1">
              {followedAdvisors.length > 0 
                ? `From ${followedAdvisors.length} followed advisor${followedAdvisors.length > 1 ? 's' : ''}`
                : 'Recommended advisors'}
            </p>
          </div>
          <span className="text-sm text-slate-400">{activeTrades.length} open</span>
        </div>
        
        {activeTrades.length === 0 ? (
          <div className="text-center py-12">
            <Activity className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400 mb-2">No active trades</p>
            <p className="text-sm text-slate-500">
              {followedAdvisors.length > 0 
                ? 'Your followed advisors have no active trades at the moment'
                : 'Follow advisors to see their active trade signals'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {activeTrades.slice(0, 6).map(trade => {
              const advisor = advisors.find(a => a.id === trade.advisorId);
              return (
                <div key={trade.id} className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 hover:border-blue-500/50 transition-all">
                  {/* Advisor Info Header */}
                  <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-700">
                    <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-slate-700">
                      <img 
                        src={`https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400`}
                        alt={trade.advisorName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-white text-sm">{trade.advisorName}</h3>
                        {advisor?.verified && (
                          <CheckCircle className="w-4 h-4 text-blue-400" />
                        )}
                      </div>
                      <p className="text-xs text-slate-400">{advisor?.category || 'Trading Advisor'}</p>
                    </div>
                    <button 
                      onClick={() => handleTrade(trade)}
                      className={`text-xs px-4 py-1.5 rounded-lg font-semibold transition-colors ${
                        trade.action === 'LONG' 
                          ? 'bg-green-600 hover:bg-green-700 text-white' 
                          : 'bg-red-600 hover:bg-red-700 text-white'
                      }`}
                    >
                      {trade.action === 'LONG' ? 'BUY' : 'SELL'}
                    </button>
                  </div>

                  {/* Trade Details */}
                  <div className="space-y-3">
                    {/* Symbol and Action */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-white">{trade.symbol}</span>
                        {trade.verified && (
                          <CheckCircle className="w-4 h-4 text-blue-400" />
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        {trade.action === 'LONG' ? (
                          <>
                            <TrendingUp className="w-4 h-4 text-green-400" />
                            <span className="text-sm font-semibold text-green-400">LONG</span>
                          </>
                        ) : (
                          <>
                            <TrendingDown className="w-4 h-4 text-red-400" />
                            <span className="text-sm font-semibold text-red-400">SHORT</span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Price Levels - 3 columns */}
                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700">
                        <div className="text-xs text-slate-500 mb-1">Entry</div>
                        <div className="font-semibold text-white">₹{trade.entryPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
                      </div>
                      <div className="bg-slate-900/50 rounded-lg p-3 border border-green-500/20">
                        <div className="text-xs text-slate-500 mb-1">Target</div>
                        <div className="font-semibold text-green-400">₹{trade.targetPrice?.toLocaleString('en-IN', { minimumFractionDigits: 2 }) || '—'}</div>
                      </div>
                      <div className="bg-slate-900/50 rounded-lg p-3 border border-red-500/20">
                        <div className="text-xs text-slate-500 mb-1">Stop Loss</div>
                        <div className="font-semibold text-red-400">₹{trade.stopLoss?.toLocaleString('en-IN', { minimumFractionDigits: 2 }) || '—'}</div>
                      </div>
                    </div>

                    {/* Additional Details - 2 columns */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700">
                        <div className="text-xs text-slate-500 mb-1">Quantity / Lot</div>
                        <div className="font-semibold text-white">
                          {trade.quantity ? `${trade.quantity} units` : trade.lotSize ? `${trade.lotSize} lots` : '—'}
                        </div>
                      </div>
                      <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700">
                        <div className="text-xs text-slate-500 mb-1">Risk Level</div>
                        <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-semibold ${
                          trade.riskLevel === 'Low' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                          trade.riskLevel === 'Medium' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                          'bg-red-500/20 text-red-400 border border-red-500/30'
                        }`}>
                          <Target className="w-3 h-3" />
                          {trade.riskLevel || 'Medium'}
                        </div>
                      </div>
                    </div>

                    {/* Duration and Date */}
                    <div className="flex items-center justify-between pt-3 border-t border-slate-700">
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{trade.tradeDuration || trade.timeframe || 'Short-term'}</span>
                      </div>
                      <div className="text-xs text-slate-500">
                        {new Date(trade.timestamp || trade.signalDate).toLocaleDateString('en-IN')}
                      </div>
                    </div>

                    {/* Notes if available */}
                    {trade.notes && (
                      <div className="bg-blue-500/5 border border-blue-500/20 rounded-lg p-3">
                        <p className="text-xs text-slate-300 italic">{trade.notes}</p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
        
        {activeTrades.length > 6 && (
          <div className="text-center pt-4 mt-4 border-t border-slate-800">
            <button className="text-sm text-blue-400 hover:text-blue-300 transition-colors font-medium">
              View all {activeTrades.length} active trades →
            </button>
          </div>
        )}
      </div>

      {/* Recent Completed Trades */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Recent Completed Trades</h2>
          <span className="text-sm text-slate-400">{completedTrades.length} total</span>
        </div>
        
        {completedTrades.length === 0 ? (
          <div className="text-center py-12">
            <CheckCircle className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400 mb-2">No completed trades yet</p>
            <p className="text-sm text-slate-500">
              Your trade history will appear here
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {completedTrades.slice(0, 5).map(trade => {
              const pnl = trade.pnl || 0;
              const pnlPercentage = trade.pnlPercentage || 0;
              const isProfit = pnl > 0;
              
              return (
                <div key={trade.id} className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-white">{trade.symbol}</span>
                        <span className={`text-xs px-2 py-0.5 rounded ${
                          trade.type === 'BUY' 
                            ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                            : 'bg-red-500/10 text-red-400 border border-red-500/20'
                        }`}>
                          {trade.type}
                        </span>
                        {isProfit ? (
                          <CheckCircle className="w-4 h-4 text-green-400" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-400" />
                        )}
                      </div>
                      <p className="text-xs text-slate-400">by {trade.advisorName}</p>
                    </div>
                    <div className="text-right">
                      <div className={`text-sm font-semibold ${isProfit ? 'text-green-400' : 'text-red-400'}`}>
                        {isProfit ? '+' : ''}₹{pnl.toFixed(2)}
                      </div>
                      <div className={`text-xs ${isProfit ? 'text-green-400' : 'text-red-400'}`}>
                        {isProfit ? '+' : ''}{pnlPercentage.toFixed(2)}%
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-3 text-sm">
                    <div>
                      <div className="text-xs text-slate-500 mb-1">Entry</div>
                      <div className="font-semibold text-white">₹{trade.entryPrice.toFixed(2)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 mb-1">Exit</div>
                      <div className={`font-semibold ${isProfit ? 'text-green-400' : 'text-red-400'}`}>
                        ₹{trade.exitPrice?.toFixed(2)}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 mb-1">Qty</div>
                      <div className="font-semibold text-white">{trade.quantity}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-700">
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <Clock className="w-3 h-3" />
                      {new Date(trade.exitDate || '').toLocaleDateString()}
                    </div>
                    {trade.timeframe && (
                      <div className="text-xs text-slate-500">{trade.timeframe}</div>
                    )}
                  </div>
                </div>
              );
            })}
            
            {completedTrades.length > 5 && (
              <div className="text-center pt-2">
                <button className="text-sm text-blue-400 hover:text-blue-300 transition-colors">
                  View all {completedTrades.length} completed trades →
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Post Modal */}
      {selectedPost && (
        <PostModal 
          isOpen={true}
          post={selectedPost} 
          onClose={() => setSelectedPost(null)} 
        />
      )}
    </div>
  );
}