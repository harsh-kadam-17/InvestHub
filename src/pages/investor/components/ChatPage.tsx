import { Search, Send, MessageCircle, Star, TrendingUp, Crown, Paperclip, MoreVertical } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import type { Advisor, Subscription } from '../types';

interface ChatPageProps {
  subscriptions: Subscription[];
  advisors: Advisor[];
  onViewAdvisor: (id: string) => void;
  onSubscribe: (id: string, name: string, price: number) => void;
  viewedChats: string[];
  onViewedChatsChange: (viewedChats: string[]) => void;
}

interface ChatMessage {
  advisorId: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  isFromAdvisor: boolean;
}

interface Message {
  id: string;
  text: string;
  fromAdvisor: boolean;
  timestamp: string;
  read: boolean;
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

// Mock chat messages for subscribed advisors
const mockChatMessages: ChatMessage[] = [
  {
    advisorId: '1',
    lastMessage: 'Thanks for the trade signal!',
    timestamp: '2m ago',
    unread: 3,
    isFromAdvisor: false
  },
  {
    advisorId: '4',
    lastMessage: 'What\'s your view on Nifty?',
    timestamp: '1h ago',
    unread: 1,
    isFromAdvisor: false
  },
  {
    advisorId: '5',
    lastMessage: 'Great performance this month!',
    timestamp: '3h ago',
    unread: 0,
    isFromAdvisor: false
  },
  {
    advisorId: '6',
    lastMessage: 'Can you share more details?',
    timestamp: '1d ago',
    unread: 0,
    isFromAdvisor: false
  }
];

// Mock full conversation history
const mockConversations: { [advisorId: string]: Message[] } = {
  '4': [
    { id: '1', text: 'Hi! I saw your recent trade signal on RELIANCE', fromAdvisor: false, timestamp: '10:30 AM', read: true },
    { id: '2', text: 'Yes, it\'s a swing trade with good risk-reward ratio', fromAdvisor: true, timestamp: '10:32 AM', read: true },
    { id: '3', text: 'What\'s your target price?', fromAdvisor: false, timestamp: '10:33 AM', read: true },
    { id: '4', text: 'Target is around 2,450. Stop loss at 2,320', fromAdvisor: true, timestamp: '10:35 AM', read: true },
    { id: '5', text: 'Thanks for the trade signal!', fromAdvisor: false, timestamp: '10:36 AM', read: true },
  ],
  '1': [
    { id: '1', text: 'Hello! Welcome to my advisory service.', fromAdvisor: true, timestamp: '9:30 AM', read: true },
    { id: '2', text: 'Thank you! Looking forward to your signals.', fromAdvisor: false, timestamp: '9:45 AM', read: true },
  ],
  '5': [
    { id: '1', text: 'Hi Raj! What markets do you cover?', fromAdvisor: false, timestamp: 'Yesterday', read: true },
    { id: '2', text: 'I specialize in Indian equities with value investing approach.', fromAdvisor: true, timestamp: 'Yesterday', read: true },
  ],
  '6': [
    { id: '1', text: 'Your last week performance was amazing!', fromAdvisor: false, timestamp: '2 days ago', read: true },
    { id: '2', text: 'Thank you! Consistency is key in trading.', fromAdvisor: true, timestamp: '2 days ago', read: true },
  ]
};

export function ChatPage({ subscriptions, advisors, onViewAdvisor, onSubscribe, viewedChats, onViewedChatsChange }: ChatPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAdvisorId, setSelectedAdvisorId] = useState<string | null>(null);
  const [messageText, setMessageText] = useState('');
  const [conversations, setConversations] = useState(mockConversations);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Get subscribed advisors
  const subscribedAdvisors = advisors.filter(advisor =>
    subscriptions.some(sub => sub.advisorId === advisor.id)
  );

  // Get top unsubscribed advisors (top 10 by ranking)
  const topAdvisors = advisors
    .filter(advisor => !subscriptions.some(sub => sub.advisorId === advisor.id))
    .sort((a, b) => a.ranking - b.ranking)
    .slice(0, 10);

  // Filter based on search
  const hasActiveChats = subscribedAdvisors.length > 0;
  
  const filteredSubscribed = subscribedAdvisors.filter(advisor =>
    advisor.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const filteredRecommended = topAdvisors.filter(advisor =>
    advisor.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getChatForAdvisor = (advisorId: string): ChatMessage | undefined => {
    return mockChatMessages.find(chat => chat.advisorId === advisorId);
  };

  const selectedAdvisor = selectedAdvisorId ? advisors.find(a => a.id === selectedAdvisorId) : null;
  const currentMessages = selectedAdvisorId ? (conversations[selectedAdvisorId] || []) : [];

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentMessages]);

  const handleSendMessage = () => {
    if (!messageText.trim() || !selectedAdvisorId) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      fromAdvisor: false,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      read: true
    };

    setConversations(prev => ({
      ...prev,
      [selectedAdvisorId]: [...(prev[selectedAdvisorId] || []), newMessage]
    }));

    setMessageText('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleChatClick = (advisorId: string) => {
    setSelectedAdvisorId(advisorId);
    onViewedChatsChange([...viewedChats, advisorId]);
  };

  const handleFileAttach = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const newMessage: Message = {
        id: Date.now().toString(),
        text: `📎 Attached: ${file.name}`,
        fromAdvisor: false,
        timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
        read: true
      };

      if (selectedAdvisorId) {
        setConversations(prev => ({
          ...prev,
          [selectedAdvisorId]: [...(prev[selectedAdvisorId] || []), newMessage]
        }));
      }
    }
  };

  // Main chat interface - always show two column layout
  return (
    <div className="h-[calc(100vh-120px)] flex gap-0 max-w-[1400px] mx-auto">
      {/* Left Sidebar - Conversations or Recommendations */}
      <div className="w-80 flex-shrink-0 bg-slate-900/50 border border-slate-800 rounded-l-2xl flex flex-col">
        {/* Search Bar */}
        <div className="p-4 border-b border-slate-800">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all placeholder:text-slate-500 text-white text-sm"
            />
          </div>
        </div>

        {/* List - Either subscribed chats OR recommended advisors */}
        <div className="flex-1 overflow-y-auto">
          {hasActiveChats ? (
            // Show subscribed advisor chats
            filteredSubscribed.length > 0 ? (
              filteredSubscribed.map(advisor => {
                const chat = getChatForAdvisor(advisor.id);
                const hasUnread = chat && chat.unread > 0 && !viewedChats.includes(advisor.id);
                const isSelected = selectedAdvisorId === advisor.id;
                
                return (
                  <div
                    key={advisor.id}
                    onClick={() => handleChatClick(advisor.id)}
                    className={`relative p-4 cursor-pointer transition-all border-l-4 ${
                      isSelected 
                        ? 'bg-slate-800/50 border-l-blue-500' 
                        : 'border-l-transparent hover:bg-slate-800/30'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {/* Avatar */}
                      <div className="relative flex-shrink-0">
                        <img
                          src={imageMap[advisor.image]}
                          alt={advisor.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        {/* Online indicator */}
                        <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-slate-900 ${
                          advisor.id === '4' ? 'bg-slate-500' : 'bg-green-500'
                        }`} />
                      </div>

                      {/* Chat Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className={`font-semibold truncate ${
                            isSelected ? 'text-white' : 'text-slate-200'
                          }`}>
                            {advisor.name}
                          </h3>
                          {chat && (
                            <span className="text-xs text-slate-500 flex-shrink-0 ml-2">
                              {chat.timestamp}
                            </span>
                          )}
                        </div>
                        
                        {chat ? (
                          <p className={`text-sm truncate ${
                            hasUnread ? 'text-slate-300 font-medium' : 'text-slate-400'
                          }`}>
                            {chat.lastMessage}
                          </p>
                        ) : (
                          <p className="text-sm text-slate-500 italic">No messages yet</p>
                        )}
                      </div>

                      {/* Unread Badge */}
                      {hasUnread && (
                        <div className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                          <span className="text-xs font-bold text-white">{chat.unread}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-12 px-4">
                <MessageCircle className="w-12 h-12 text-slate-700 mx-auto mb-3" />
                <p className="text-sm text-slate-400">No conversations found</p>
              </div>
            )
          ) : (
            // Show recommended advisors to subscribe
            <>
              <div className="p-4 border-b border-slate-800">
                <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-blue-400" />
                  Top Advisors
                </h3>
                <p className="text-xs text-slate-500 mt-1">Subscribe to start chatting</p>
              </div>
              
              {filteredRecommended.length > 0 ? (
                filteredRecommended.map(advisor => (
                  <div
                    key={advisor.id}
                    className="p-4 border-b border-slate-800/50 hover:bg-slate-800/30 transition-all"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      {/* Avatar */}
                      <div className="relative flex-shrink-0">
                        <img
                          src={imageMap[advisor.image]}
                          alt={advisor.name}
                          className="w-12 h-12 rounded-full object-cover cursor-pointer"
                          onClick={() => onViewAdvisor(advisor.id)}
                        />
                        {advisor.verified && (
                          <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 rounded-full border-2 border-slate-900 flex items-center justify-center">
                            <Crown className="w-2 h-2 text-white" />
                          </div>
                        )}
                        {/* Ranking badge */}
                        <div className="absolute -top-1 -left-1 w-5 h-5 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
                          <span className="text-xs font-bold text-white">#{advisor.ranking}</span>
                        </div>
                      </div>

                      {/* Advisor Info */}
                      <div className="flex-1 min-w-0">
                        <h3 
                          className="font-semibold text-white cursor-pointer hover:text-blue-400 transition-colors truncate"
                          onClick={() => onViewAdvisor(advisor.id)}
                        >
                          {advisor.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-xs text-slate-500">{advisor.category}</span>
                          <span className="text-slate-700">•</span>
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 text-yellow-500 fill-current" />
                            <span className="text-xs text-slate-400">{advisor.rating}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-green-400 font-medium">+{advisor.roi}% ROI</span>
                        </div>
                      </div>
                    </div>

                    {/* Subscribe Button */}
                    <button
                      onClick={() => onSubscribe(advisor.id, advisor.name, advisor.subscriptionFee || 0)}
                      className="w-full px-3 py-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg text-sm font-medium transition-all shadow-lg shadow-blue-600/20"
                    >
                      Subscribe • ₹{advisor.subscriptionFee || 0}/mo
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 px-4">
                  <TrendingUp className="w-12 h-12 text-slate-700 mx-auto mb-3" />
                  <p className="text-sm text-slate-400">No advisors found</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Right Side - Chat Area */}
      {selectedAdvisor ? (
        <div className="flex-1 bg-slate-900/30 border-r border-t border-b border-slate-800 rounded-r-2xl flex flex-col">
          {/* Chat Header */}
          <div className="p-4 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={imageMap[selectedAdvisor.image]}
                  alt={selectedAdvisor.name}
                  className="w-12 h-12 rounded-full object-cover cursor-pointer"
                  onClick={() => onViewAdvisor(selectedAdvisor.id)}
                />
                {selectedAdvisor.verified && (
                  <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 rounded-full border-2 border-slate-900 flex items-center justify-center">
                    <Crown className="w-2 h-2 text-white" />
                  </div>
                )}
              </div>
              <div>
                <h3 
                  className="font-semibold text-white cursor-pointer hover:text-blue-400 transition-colors"
                  onClick={() => onViewAdvisor(selectedAdvisor.id)}
                >
                  {selectedAdvisor.name}
                </h3>
                <p className="text-xs text-slate-500">
                  {selectedAdvisor.id === '4' ? 'Offline' : 'Online'}
                </p>
              </div>
            </div>

            <button className="w-10 h-10 rounded-lg hover:bg-slate-800 flex items-center justify-center transition-colors">
              <MoreVertical className="w-5 h-5 text-slate-400" />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {currentMessages.length > 0 ? (
              currentMessages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.fromAdvisor ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`max-w-[70%] ${message.fromAdvisor ? '' : ''}`}>
                    <div
                      className={`rounded-2xl px-4 py-3 ${
                        message.fromAdvisor
                          ? 'bg-slate-800 text-slate-200'
                          : 'bg-blue-600 text-white'
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{message.text}</p>
                    </div>
                    <p className={`text-xs text-slate-500 mt-1 ${message.fromAdvisor ? 'text-left' : 'text-right'}`}>
                      {message.timestamp}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <MessageCircle className="w-16 h-16 text-slate-700 mx-auto mb-4" />
                  <p className="text-slate-400">No messages yet. Start the conversation!</p>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-slate-800">
            <input
              ref={fileInputRef}
              type="file"
              onChange={handleFileChange}
              className="hidden"
              accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
            />
            <div className="flex items-center gap-3">
              <button 
                onClick={handleFileAttach}
                className="w-10 h-10 flex-shrink-0 rounded-lg hover:bg-slate-800 flex items-center justify-center transition-colors"
              >
                <Paperclip className="w-5 h-5 text-slate-400" />
              </button>
              
              <input
                type="text"
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type a message..."
                className="flex-1 px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all placeholder:text-slate-500 text-white text-sm"
              />

              <button
                onClick={handleSendMessage}
                disabled={!messageText.trim()}
                className="w-10 h-10 flex-shrink-0 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 disabled:cursor-not-allowed flex items-center justify-center transition-all"
              >
                <Send className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        // Empty state when no advisor is selected
        <div className="flex-1 bg-slate-900/30 border-r border-t border-b border-slate-800 rounded-r-2xl flex items-center justify-center">
          <div className="text-center px-6">
            <MessageCircle className="w-16 h-16 text-slate-700 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              {hasActiveChats ? 'Select a conversation' : 'No conversations yet'}
            </h3>
            <p className="text-slate-400">
              {hasActiveChats 
                ? 'Choose a conversation from the sidebar to start chatting' 
                : 'Subscribe to advisors from the list to start chatting'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
