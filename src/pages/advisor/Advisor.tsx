import { useState } from 'react';
import { Header } from './components/Header';
import { DashboardTab } from './components/DashboardTab';
import { RankingsTab } from './components/RankingsTab';
import { ChatTab } from './components/ChatTab';
import { PostSignalTab } from './components/PostSignalTab';
import { ProfileModal } from './components/ProfileModal';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showProfileModal, setShowProfileModal] = useState(false);

  const handleLogout = () => {
    // Clear any session data, tokens, etc.
    // For now, we'll just redirect to a login page or show a confirmation
    const confirmLogout = window.confirm('Are you sure you want to logout?');
    if (confirmLogout) {
      // In a real app, you would:
      // - Clear localStorage/sessionStorage
      // - Clear authentication tokens
      // - Redirect to login page
      // For demo purposes, we'll just reload the page
      window.location.reload();
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardTab />;
      case 'rankings':
        return <RankingsTab />;
      case 'post-signal':
        return <PostSignalTab />;
      case 'chat':
        return <ChatTab />;
      default:
        return <DashboardTab />;
    }
  };

  return (
    <div className="min-h-screen bg-background overflow-hidden h-screen flex flex-col">
      <Header 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        onProfileClick={() => setShowProfileModal(true)}
        onLogout={handleLogout}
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