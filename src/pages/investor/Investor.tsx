import { useState } from 'react';
import { Toaster, toast } from 'sonner';
import { TopNav } from './components/TopNav';
import { FilterPanel } from './components/FilterPanel';
import { AdvisorCard } from './components/AdvisorCard';
import { CompareBar } from './components/CompareBar';
import { AdvisorProfilePage } from './components/AdvisorProfilePage';
import { RankingsPage } from './components/RankingsPage';
import { ComparisonPage } from './components/ComparisonPage';
import { DashboardPage } from './components/DashboardPage';
import { ChatPage } from './components/ChatPage';
import { Footer } from './components/Footer';
import { SavedAdvisorsModal } from './components/SavedAdvisorsModal';
import { NotificationsModal } from './components/NotificationsModal';
import { ProfileModal } from './components/ProfileModal';
import { SettingsModal } from './components/SettingsModal';
import { advisors } from './data/advisors';
import { mockTradeSignals } from './data/tradeSignals';
import type { Advisor, Filters, Subscription, TradeSignal } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'advisors' | 'rankings' | 'chat' | 'compare' | 'profile'>('advisors');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('ranking');
  const [filters, setFilters] = useState<Filters>({
    category: [],
    riskLevel: [],
    verified: false,
    experienceRange: [],
    roiMin: 0,
    roiMax: 300,
    winRateMin: 0,
    winRateMax: 100,
    subscriptionType: []
  });
  const [selectedAdvisors, setSelectedAdvisors] = useState<string[]>([]);
  const [savedAdvisors, setSavedAdvisors] = useState<string[]>([]);
  const [followedAdvisors, setFollowedAdvisors] = useState<string[]>([]);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [trades, setTrades] = useState<TradeSignal[]>(mockTradeSignals);
  const [viewingProfile, setViewingProfile] = useState<string | null>(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [viewedChats, setViewedChats] = useState<string[]>([]);
  const [showSavedModal, setShowSavedModal] = useState(false);
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'Marcus Chen posted a new trading update', time: '5m ago', unread: true, type: 'update' as const },
    { id: 2, text: 'Your saved advisor Sarah Williams updated strategy', time: '2h ago', unread: true, type: 'message' as const },
    { id: 3, text: 'New top performer in Crypto category', time: '1d ago', unread: false, type: 'alert' as const },
    { id: 4, text: 'David Kim achieved 85% win rate this month', time: '2d ago', unread: false, type: 'performance' as const },
    { id: 5, text: 'Your subscription to Marcus Chen will renew in 3 days', time: '3d ago', unread: true, type: 'alert' as const },
  ]);

  // Filter and sort advisors
  const filteredAdvisors = advisors.filter(advisor => {
    const matchesSearch = 
      advisor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      advisor.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      advisor.strategyType.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = filters.category.length === 0 || filters.category.includes(advisor.category);
    const matchesRisk = filters.riskLevel.length === 0 || filters.riskLevel.includes(advisor.riskLevel);
    const matchesVerified = !filters.verified || advisor.verified;
    
    const matchesExperience = filters.experienceRange.length === 0 || 
      filters.experienceRange.some(range => {
        if (range === '0-2') return advisor.experience <= 2;
        if (range === '3-5') return advisor.experience >= 3 && advisor.experience <= 5;
        if (range === '5+') return advisor.experience > 5;
        return false;
      });
    
    const matchesROI = advisor.roi >= filters.roiMin && advisor.roi <= filters.roiMax;
    const matchesWinRate = advisor.winRate >= filters.winRateMin && advisor.winRate <= filters.winRateMax;
    
    const matchesSubscription = filters.subscriptionType.length === 0 ||
      (filters.subscriptionType.includes('free') && !advisor.subscriptionFee) ||
      (filters.subscriptionType.includes('paid') && advisor.subscriptionFee);

    return matchesSearch && matchesCategory && matchesRisk && matchesVerified && 
           matchesExperience && matchesROI && matchesWinRate && matchesSubscription;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'ranking': return a.ranking - b.ranking;
      case 'roi-high': return b.roi - a.roi;
      case 'roi-low': return a.roi - b.roi;
      case 'name-az': return a.name.localeCompare(b.name);
      case 'name-za': return b.name.localeCompare(a.name);
      case 'rating': return b.rating - a.rating;
      default: return 0;
    }
  });

  const handleCompareToggle = (id: string) => {
    setSelectedAdvisors(prev => 
      prev.includes(id) 
        ? prev.filter(advisorId => advisorId !== id)
        : prev.length < 3 
          ? [...prev, id]
          : (toast.error('You can only compare up to 3 advisors'), prev)
    );
  };

  const handleSaveToggle = (id: string, name: string) => {
    if (savedAdvisors.includes(id)) {
      setSavedAdvisors(prev => prev.filter(advisorId => advisorId !== id));
      toast.success(`Removed ${name} from saved advisors`);
    } else {
      setSavedAdvisors(prev => [...prev, id]);
      toast.success(`${name} saved to your list`);
    }
  };

  const handleFollow = (id: string, name: string) => {
    if (followedAdvisors.includes(id)) {
      setFollowedAdvisors(prev => prev.filter(advisorId => advisorId !== id));
      toast.success(`Unfollowed ${name}`);
    } else {
      setFollowedAdvisors(prev => [...prev, id]);
      toast.success(`Now following ${name}!`);
    }
  };

  const handleContact = (name: string) => {
    toast.success(`Contact request sent to ${name}`, {
      description: 'The advisor will receive your contact details'
    });
  };

  const handleSubscribe = (id: string, name: string, price: number) => {
    const existing = subscriptions.find(sub => sub.advisorId === id);
    
    if (existing) {
      // Unsubscribe
      setSubscriptions(prev => prev.filter(sub => sub.advisorId !== id));
      toast.success(`Unsubscribed from ${name}`, {
        description: 'Your subscription has been cancelled'
      });
    } else {
      // Subscribe
      const newSubscription: Subscription = {
        advisorId: id,
        planType: 'premium',
        startDate: new Date().toISOString(),
        status: 'active',
        price: price
      };
      setSubscriptions(prev => [...prev, newSubscription]);
      toast.success(`Subscribed to ${name}!`, {
        description: `You now have access to all signals for ₹${price}/month`
      });
    }
  };

  const handleViewProfile = (id: string) => {
    setViewingProfile(id);
    setCurrentPage('profile');
  };

  const handleNavigate = (page: 'dashboard' | 'advisors' | 'rankings' | 'chat' | 'compare' | 'profile') => {
    // Reset viewingProfile when navigating away from profile page
    if (page !== 'profile') {
      setViewingProfile(null);
    }
    setCurrentPage(page);
  };

  const handleExecuteTrade = (tradeId: string) => {
    setTrades(prev => prev.map(trade => {
      if (trade.id === tradeId) {
        // Calculate exit price and P&L (simulated)
        const exitPrice = trade.action === 'LONG' 
          ? trade.entryPrice * (1 + Math.random() * 0.1) // Simulate 0-10% gain for LONG
          : trade.entryPrice * (1 - Math.random() * 0.1); // Simulate 0-10% gain for SHORT
        
        const pnl = trade.action === 'LONG'
          ? (exitPrice - trade.entryPrice) * (trade.quantity || 1)
          : (trade.entryPrice - exitPrice) * (trade.quantity || 1);
        
        const pnlPercentage = ((exitPrice - trade.entryPrice) / trade.entryPrice) * 100 * (trade.action === 'LONG' ? 1 : -1);
        
        return {
          ...trade,
          status: 'completed' as const,
          exitPrice,
          exitDate: new Date().toISOString(),
          pnl,
          pnlPercentage
        };
      }
      return trade;
    }));
  };

  const handleCompare = () => {
    if (selectedAdvisors.length < 2) {
      toast.error('Select at least 2 advisors to compare');
      return;
    }
    setCurrentPage('compare');
  };

  const handleClearFilters = () => {
    setFilters({
      category: [],
      riskLevel: [],
      verified: false,
      experienceRange: [],
      roiMin: 0,
      roiMax: 300,
      winRateMin: 0,
      winRateMax: 100,
      subscriptionType: []
    });
    setSortBy('ranking');
    toast.success('All filters cleared');
  };

  // Calculate unread chats (mock data - only subscribed advisors 1 and 2 have unread)
  const unreadChatsCount = subscriptions.filter(sub => sub.advisorId === '1' && !viewedChats.includes('1')).length > 0 ? 2 : 0;

  const renderContent = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <div className="overflow-y-auto h-full">
            <div className="p-6">
              <DashboardPage
                subscriptions={subscriptions}
                advisors={advisors}
                trades={trades}
                onViewAdvisor={handleViewProfile}
                followedAdvisors={followedAdvisors}
                onExecuteTrade={handleExecuteTrade}
              />
            </div>
          </div>
        );
      case 'advisors':
        return (
          <div className="flex gap-4 h-full">
            {/* Filter Panel - Independently Scrollable */}
            <div className="hidden lg:block overflow-y-auto h-full">
              <div className="p-6 pr-2">
                <FilterPanel
                  filters={filters}
                  onFiltersChange={setFilters}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                />
              </div>
            </div>

            {/* Main Content - Independently Scrollable */}
            <div className="flex-1 overflow-y-auto h-full">
              <div className="p-6">
                <div className="mb-6">
                  <h1 className="text-3xl font-bold text-white mb-2">Trading Advisors</h1>
                  <p className="text-slate-400">
                    {filteredAdvisors.length} advisor{filteredAdvisors.length !== 1 ? 's' : ''} found
                  </p>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredAdvisors.map(advisor => (
                    <AdvisorCard
                      key={advisor.id}
                      advisor={advisor}
                      onViewProfile={handleViewProfile}
                      onToggleSave={() => handleSaveToggle(advisor.id, advisor.name)}
                      onToggleFollow={() => handleFollow(advisor.id, advisor.name)}
                      onContact={() => handleContact(advisor.name)}
                      onToggleCompare={() => handleCompareToggle(advisor.id)}
                      onSubscribe={() => handleSubscribe(advisor.id, advisor.name, advisor.subscriptionFee || 0)}
                      isSaved={savedAdvisors.includes(advisor.id)}
                      isFollowed={followedAdvisors.includes(advisor.id)}
                      isSelected={selectedAdvisors.includes(advisor.id)}
                      isSubscribed={subscriptions.some(sub => sub.advisorId === advisor.id)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      case 'rankings':
        return (
          <div className="overflow-y-auto h-full">
            <div className="p-6">
              <RankingsPage 
                advisors={advisors} 
                onViewProfile={handleViewProfile}
                savedAdvisors={savedAdvisors}
                onSaveToggle={handleSaveToggle}
              />
            </div>
          </div>
        );
      case 'chat':
        return (
          <div className="h-full p-6">
            <ChatPage
              subscriptions={subscriptions}
              advisors={advisors}
              onViewAdvisor={handleViewProfile}
              onSubscribe={handleSubscribe}
              viewedChats={viewedChats}
              onViewedChatsChange={setViewedChats}
            />
          </div>
        );
      case 'compare':
        return (
          <div className="overflow-y-auto h-full">
            <div className="p-6">
              <ComparisonPage
                advisors={advisors.filter(a => selectedAdvisors.includes(a.id))}
                onClose={() => setCurrentPage('advisors')}
              />
            </div>
          </div>
        );
      case 'profile':
        const currentAdvisor = viewingProfile ? advisors.find(a => a.id === viewingProfile) : null;
        return currentAdvisor ? (
          <div className="overflow-y-auto h-full">
            <AdvisorProfilePage
              advisor={currentAdvisor}
              isSaved={savedAdvisors.includes(viewingProfile!)}
              isFollowing={subscriptions.some(sub => sub.advisorId === viewingProfile)}
              isFollowingAdvisor={followedAdvisors.includes(viewingProfile!)}
              onSave={() => handleSaveToggle(viewingProfile!, currentAdvisor.name)}
              onFollow={() => handleSubscribe(viewingProfile!, currentAdvisor.name, currentAdvisor.subscriptionFee || 0)}
              onFollowAdvisor={() => handleFollow(viewingProfile!, currentAdvisor.name)}
              onContact={() => {
                // Navigate to chat if subscribed, otherwise show subscribe option
                const isSubscribed = subscriptions.some(sub => sub.advisorId === viewingProfile);
                if (isSubscribed) {
                  setCurrentPage('chat');
                } else {
                  handleSubscribe(viewingProfile!, currentAdvisor.name, currentAdvisor.subscriptionFee || 0);
                }
              }}
              onBack={() => setCurrentPage('advisors')}
            />
          </div>
        ) : null;
      default:
        return null;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 overflow-hidden select-none">
      <Toaster position="top-right" theme="dark" duration={2000} closeButton />
      
      <TopNav
        currentPage={currentPage}
        onNavigate={handleNavigate}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenFilters={() => setShowMobileFilters(true)}
        savedCount={savedAdvisors.length}
        unreadChats={unreadChatsCount}
        onClearFilters={handleClearFilters}
        onOpenSavedAdvisors={() => setShowSavedModal(true)}
        onOpenNotifications={() => setShowNotificationsModal(true)}
        unreadNotifications={notifications.filter(n => n.unread).length}
        onOpenProfile={() => setShowProfileModal(true)}
        onOpenSettings={() => setShowSettingsModal(true)}
      />

      <div className="flex-1 overflow-hidden">
        {renderContent()}
      </div>

      {selectedAdvisors.length > 0 && currentPage === 'advisors' && (
        <CompareBar
          selectedAdvisors={advisors.filter(a => selectedAdvisors.includes(a.id))}
          onRemove={(id) => setSelectedAdvisors(prev => prev.filter(advisorId => advisorId !== id))}
          onClear={() => setSelectedAdvisors([])}
          onCompare={handleCompare}
        />
      )}

      <SavedAdvisorsModal
        isOpen={showSavedModal}
        onClose={() => setShowSavedModal(false)}
        savedAdvisors={advisors.filter(a => savedAdvisors.includes(a.id))}
        onViewProfile={handleViewProfile}
        onRemove={handleSaveToggle}
      />

      <NotificationsModal
        isOpen={showNotificationsModal}
        onClose={() => setShowNotificationsModal(false)}
        notifications={notifications}
        onMarkAllRead={() => {
          setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
          toast.success('All notifications marked as read');
        }}
        onMarkRead={(id) => {
          setNotifications(prev => prev.map(n => n.id === id ? { ...n, unread: false } : n));
          toast.success('Notification marked as read');
        }}
        onDelete={(id) => {
          setNotifications(prev => prev.filter(n => n.id !== id));
          toast.success('Notification deleted');
        }}
      />

      <ProfileModal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
        savedCount={savedAdvisors.length}
        subscriptionsCount={subscriptions.length}
        followedCount={followedAdvisors.length}
      />

      <SettingsModal
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
      />
    </div>
  );
}