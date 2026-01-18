import { useState } from 'react';
import { Search, Bell, User, TrendingUp, Menu, Bookmark, Settings, LogOut, LayoutDashboard, MessageCircle, Users, Trophy, FilterX } from 'lucide-react';

interface TopNavProps {
  currentPage: string;
  onNavigate: (page: 'dashboard' | 'advisors' | 'rankings' | 'chat' | 'compare' | 'profile') => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenFilters?: () => void;
  savedCount: number;
  unreadChats?: number;
  onClearFilters?: () => void;
  onOpenSavedAdvisors?: () => void;
  onOpenNotifications?: () => void;
  unreadNotifications?: number;
  onOpenProfile?: () => void;
  onOpenSettings?: () => void;
}

export function TopNav({ currentPage, onNavigate, searchQuery, onSearchChange, onOpenFilters, savedCount, unreadChats, onClearFilters, onOpenSavedAdvisors, onOpenNotifications, unreadNotifications, onOpenProfile, onOpenSettings }: TopNavProps) {
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { id: 1, text: 'Marcus Chen posted a new trading update', time: '5m ago', unread: true },
    { id: 2, text: 'Your saved advisor Sarah Williams updated strategy', time: '2h ago', unread: true },
    { id: 3, text: 'New top performer in Crypto category', time: '1d ago', unread: false },
  ];

  const unreadCount = unreadNotifications !== undefined ? unreadNotifications : notifications.filter(n => n.unread).length;

  return (
    <nav className="bg-slate-900/95 backdrop-blur-md border-b border-slate-800 shadow-lg flex-shrink-0 relative z-[100000]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Logo */}
          <div className="flex items-center gap-4">
            {/* Mobile Filter Button - Now on Left */}
            <button
              onClick={onOpenFilters}
              className="lg:hidden w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-colors"
            >
              <Menu className="w-5 h-5 text-slate-300" />
            </button>

            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => onNavigate('advisors')}>
              <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                InvestHub
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-0.5">
              <button
                onClick={() => onNavigate('advisors')}
                className={`px-2.5 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 text-sm ${
                  currentPage === 'advisors' || currentPage === 'profile'
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Users className="w-4 h-4" />
                Advisors
              </button>
              <button
                onClick={() => onNavigate('dashboard')}
                className={`px-2.5 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 text-sm ${
                  currentPage === 'dashboard'
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </button>
              <button
                onClick={() => onNavigate('rankings')}
                className={`px-2.5 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 text-sm ${
                  currentPage === 'rankings'
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Trophy className="w-4 h-4" />
                Rankings
              </button>
              <button
                onClick={() => onNavigate('chat')}
                className={`px-2.5 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 text-sm relative ${
                  currentPage === 'chat'
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <MessageCircle className="w-4 h-4" />
                Chat
                {unreadChats > 0 && (
                  <span className="absolute -top-1 -right-1 px-1.5 py-0.5 bg-blue-500 text-white text-[10px] font-bold rounded-full min-w-[18px] text-center">
                    {unreadChats}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search advisors, strategies..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="hidden md:block w-64 lg:w-80 pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-500 text-white text-sm"
              />
              {/* Mobile Search Icon */}
              <button className="md:hidden w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-colors">
                <Search className="w-5 h-5 text-slate-300" />
              </button>
            </div>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowProfile(false);
                }}
                className="relative w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-colors group"
              >
                <Bell className="w-5 h-5 text-slate-300 group-hover:text-white" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-xs font-bold text-white">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <>
                  <div
                    className="fixed inset-0 z-[9998]"
                    onClick={() => setShowNotifications(false)}
                  />
                  <div className="absolute right-0 mt-2 w-80 bg-slate-800 rounded-xl shadow-2xl border border-slate-700 overflow-hidden z-[9999]">
                    <div className="p-4 border-b border-slate-700">
                      <h3 className="font-semibold text-white">Notifications</h3>
                      <p className="text-xs text-slate-400 mt-1">{unreadCount} unread</p>
                    </div>
                    <div className="divide-y divide-slate-700">
                      {notifications.map(notif => (
                        <div
                          key={notif.id}
                          className={`p-4 hover:bg-slate-750 transition-colors cursor-pointer ${
                            notif.unread ? 'bg-slate-800/50' : ''
                          }`}
                        >
                          <p className="text-sm text-slate-200">{notif.text}</p>
                          <p className="text-xs text-slate-500 mt-1">{notif.time}</p>
                          {notif.unread && (
                            <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mt-1"></span>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="p-3 border-t border-slate-700">
                      <button 
                        onClick={() => {
                          onOpenNotifications?.();
                          setShowNotifications(false);
                        }}
                        className="w-full text-sm text-blue-400 hover:text-blue-300 transition-colors text-center"
                      >
                        View all notifications
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowProfile(!showProfile);
                  setShowNotifications(false);
                }}
                className="flex items-center gap-2 px-3 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors group"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
              </button>

              {showProfile && (
                <>
                  <div
                    className="fixed inset-0 z-[9998]"
                    onClick={() => setShowProfile(false)}
                  />
                  <div className="absolute right-0 mt-2 w-56 bg-slate-800 rounded-xl shadow-2xl border border-slate-700 overflow-hidden z-[99999]">
                    <div className="p-4 border-b border-slate-700">
                      <p className="font-semibold text-white">John Investor</p>
                      <p className="text-sm text-slate-400">john@investor.com</p>
                    </div>
                    <div className="p-2">
                      <button 
                        onClick={() => {
                          onOpenProfile?.();
                          setShowProfile(false);
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-750 hover:text-white transition-colors"
                      >
                        <User className="w-4 h-4" />
                        <span className="text-sm">View Profile</span>
                      </button>
                      <button 
                        onClick={() => {
                          onOpenSavedAdvisors?.();
                          setShowProfile(false);
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-750 hover:text-white transition-colors"
                      >
                        <Bookmark className="w-4 h-4" />
                        <span className="text-sm">Saved Advisors</span>
                        {savedCount > 0 && (
                          <span className="ml-auto text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full">
                            {savedCount}
                          </span>
                        )}
                      </button>
                      <button 
                        onClick={() => {
                          onOpenSettings?.();
                          setShowProfile(false);
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-750 hover:text-white transition-colors"
                      >
                        <Settings className="w-4 h-4" />
                        <span className="text-sm">Settings</span>
                      </button>
                    </div>
                    <div className="p-2 border-t border-slate-700">
                      <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors">
                        <LogOut className="w-4 h-4" />
                        <span className="text-sm">Logout</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}