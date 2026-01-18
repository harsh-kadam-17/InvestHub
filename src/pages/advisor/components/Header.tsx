import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { TrendingUp, Bell, User, LogOut } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface HeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onProfileClick: () => void;
  onLogout: () => void;
}

export function Header({ activeTab, onTabChange, onProfileClick, onLogout }: HeaderProps) {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'rankings', label: 'Rankings' },
    { id: 'post-signal', label: 'Post Trade Signal' },
    { id: 'chat', label: 'Chat' }
  ];

  return (
    <header className="bg-[#0F172A] border-b border-[#1E293B] sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
        {/* Left side - Logo and Navigation */}
        <div className="flex items-center space-x-8">
          {/* Logo */}
          <div className="flex items-center space-x-2.5">
            <div className="bg-[#3B82F6] rounded-xl p-2 flex items-center justify-center">
              <svg 
                width="20" 
                height="20" 
                viewBox="0 0 20 20" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                className="text-white"
              >
                <path 
                  d="M3 14L8 9L11 12L17 6M17 6H13M17 6V10" 
                  stroke="currentColor" 
                  strokeWidth="2.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className="text-[#3B82F6] font-semibold text-xl tracking-tight">InvestHub</span>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center space-x-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`text-sm font-medium transition-colors relative pb-1 ${
                  activeTab === tab.id
                    ? 'text-white'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#3B82F6]" />
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Right side - Notifications and Profile */}
        <div className="flex items-center space-x-4">
          {/* Notification Bell */}
          <Button variant="ghost" size="sm" className="relative hover:bg-[#1E293B]">
            <Bell className="h-5 w-5 text-[#94A3B8]" />
            <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-red-500 border-0">
              3
            </Badge>
          </Button>

          {/* Profile */}
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Avatar className="h-8 w-8 border-2 border-[#1E293B] cursor-pointer hover:border-[#3B82F6] transition-colors">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh" />
                <AvatarFallback className="bg-[#3B82F6] text-white text-xs">RK</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-[#0F172A] border-[#1E293B]">
              <DropdownMenuItem 
                className="text-[#94A3B8] hover:text-white cursor-pointer"
                onClick={onProfileClick}
              >
                <User className="mr-2 h-4 w-4" />
                View Profile
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-[#1E293B]" />
              <DropdownMenuItem 
                className="text-[#94A3B8] hover:text-white cursor-pointer" 
                onClick={onLogout}
              >
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}