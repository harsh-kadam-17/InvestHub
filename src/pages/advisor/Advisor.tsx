import { useState } from 'react';
import { Header } from './components/Header';
import { DashboardTab } from './components/DashboardTab';
import { RankingsTab } from './components/RankingsTab';
import { ChatTab } from './components/ChatTab';
import { PostSignalTab } from './components/PostSignalTab';
import { ProfileModal } from './components/ProfileModal';

export default function AdvisorPage() { // Changed from App
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showProfileModal, setShowProfileModal] = useState(false);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardTab />;
      case 'rankings': return <RankingsTab />;
      case 'post-signal': return <PostSignalTab />;
      case 'chat': return <ChatTab />;
      default: return <DashboardTab />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] overflow-hidden h-screen flex flex-col">
      <Header 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        onProfileClick={() => setShowProfileModal(true)}
        onLogout={() => window.location.href = '/login'} 
      />
      <div className="flex-1 overflow-hidden">
        {renderTabContent()}
      </div>
      <ProfileModal 
        open={showProfileModal} 
        onOpenChange={setShowProfileModal}
      />
    </div>
  );
}