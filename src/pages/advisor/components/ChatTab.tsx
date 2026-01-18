import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { MessageCircle, Send, Search, MoreVertical, Paperclip, X } from 'lucide-react';
import { Input } from './ui/input';
import { InvestorProfileModal } from './InvestorProfileModal';

export function ChatTab() {
  const [selectedChat, setSelectedChat] = useState<number | null>(0);
  const [messageInput, setMessageInput] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [selectedInvestor, setSelectedInvestor] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Mock conversations with realistic images
  const [conversations, setConversations] = useState([
    {
      id: 0,
      name: 'Amit Sharma',
      lastMessage: 'Thanks for the trade signal!',
      timestamp: '2m ago',
      unread: 3,
      image: 'https://images.unsplash.com/photo-1737574821698-862e77f044c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc3MhJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY4NTgwMTEzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      trustScore: 94,
      winRate: '74.5%',
      totalTrades: 487,
      avgReturn: '5.8%',
      followers: 2341
    },
    {
      id: 1,
      name: 'Priya Patel',
      lastMessage: 'What\'s your view on Nifty?',
      timestamp: '1h ago',
      unread: 1,
      image: 'https://images.unsplash.com/photo-1754298949882-216a1c92dbb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc3dvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY4NTgwMTEzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      trustScore: 91,
      winRate: '71.2%',
      totalTrades: 423,
      avgReturn: '5.3%',
      followers: 1987
    },
    {
      id: 2,
      name: 'Vikram Singh',
      lastMessage: 'Great performance this month!',
      timestamp: '3h ago',
      unread: 0,
      image: 'https://images.unsplash.com/photo-1762522927402-f390672558d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHByb2Zlc3Npb25hbCUyMGhlYWRzaG90fGVufDF8fHx8MTc2ODU5MzMyOXww&ixlib=rb-4.1.0&q=80&w=1080',
      trustScore: 83,
      winRate: '65.9%',
      totalTrades: 276,
      avgReturn: '3.7%',
      followers: 1298
    },
    {
      id: 3,
      name: 'Sneha Reddy',
      lastMessage: 'Can you share more details?',
      timestamp: '1d ago',
      unread: 0,
      image: 'https://images.unsplash.com/photo-1584940120505-117038d90b05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBleGVjdXRpdmUlMjBwb3J0cmFpdHxlbnwxfHx8fDE3Njg2Nzg4OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      trustScore: 85,
      winRate: '67.8%',
      totalTrades: 298,
      avgReturn: '4.0%',
      followers: 1432
    }
  ]);

  // Mock messages for selected chat - now using state
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'other',
      text: 'Hi! I saw your recent trade signal on RELIANCE',
      timestamp: '10:30 AM'
    },
    {
      id: 2,
      sender: 'me',
      text: 'Yes, it\'s a swing trade with good risk-reward ratio',
      timestamp: '10:32 AM'
    },
    {
      id: 3,
      sender: 'other',
      text: 'What\'s your target price?',
      timestamp: '10:33 AM'
    },
    {
      id: 4,
      sender: 'me',
      text: 'Target is around 2,450. Stop loss at 2,320',
      timestamp: '10:35 AM'
    },
    {
      id: 5,
      sender: 'other',
      text: 'Thanks for the trade signal!',
      timestamp: '10:36 AM'
    }
  ]);

  const handleSendMessage = () => {
    if (messageInput.trim() || selectedFile) {
      const now = new Date();
      const timestamp = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
      
      const newMessage = {
        id: messages.length + 1,
        sender: 'me',
        text: selectedFile ? `Sent file: ${selectedFile.name}` : messageInput,
        timestamp: timestamp
      };

      setMessages([...messages, newMessage]);
      setMessageInput('');
      setSelectedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleOpenProfileModal = (investor: any) => {
    setSelectedInvestor(investor);
    setShowProfileModal(true);
  };

  const handleSelectChat = (chatId: number) => {
    setSelectedChat(chatId);
    // Clear unread count when chat is opened
    setConversations(prev => 
      prev.map(conv => 
        conv.id === chatId ? { ...conv, unread: 0 } : conv
      )
    );
  };

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  // Filter conversations based on search query
  const filteredConversations = conversations.filter(conv => 
    conv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-full px-4 sm:px-6 lg:px-8 py-4 overflow-hidden flex flex-col">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        {/* Conversations List */}
        <Card className="lg:col-span-1 border-border flex flex-col overflow-hidden">
          <CardHeader className="pb-3 flex-shrink-0">
            <div className="flex items-center space-x-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search conversations..." 
                className="border-border bg-input-background"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </CardHeader>
          <CardContent className="p-0 flex-1 overflow-y-auto">
            <div className="space-y-1">
              {filteredConversations.map((conv) => (
                <div
                  key={conv.id}
                  onClick={() => handleSelectChat(conv.id)}
                  className={`p-4 cursor-pointer transition-colors border-l-2 ${
                    selectedChat === conv.id
                      ? 'bg-primary/10 border-primary'
                      : 'hover:bg-secondary/50 border-transparent'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={conv.image} />
                      <AvatarFallback>{conv.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-foreground truncate">{conv.name}</h3>
                        <span className="text-xs text-muted-foreground">{conv.timestamp}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-muted-foreground truncate">{conv.lastMessage}</p>
                        {conv.unread > 0 && (
                          <Badge className="bg-primary ml-2">{conv.unread}</Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chat Area */}
        <Card className="lg:col-span-2 border-border flex flex-col overflow-hidden">
          {selectedChat !== null ? (
            <>
              {/* Chat Header */}
              <CardHeader className="border-b border-border flex-shrink-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={conversations[selectedChat].image} />
                      <AvatarFallback>
                        {conversations[selectedChat].name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 
                        className="font-semibold text-foreground cursor-pointer hover:text-primary transition-colors"
                        onClick={() => handleOpenProfileModal(conversations[selectedChat])}
                      >
                        {conversations[selectedChat].name}
                      </h3>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-lg px-4 py-2 ${
                        message.sender === 'me'
                          ? 'bg-primary text-white'
                          : 'bg-secondary text-foreground'
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                      <p className={`text-xs mt-1 ${
                        message.sender === 'me' ? 'text-primary-foreground/70' : 'text-muted-foreground'
                      }`}>
                        {message.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-border flex-shrink-0">
                {/* File Preview */}
                {selectedFile && (
                  <div className="mb-2 flex items-center justify-between p-2 bg-secondary rounded-md">
                    <div className="flex items-center space-x-2">
                      <Paperclip className="h-4 w-4 text-primary" />
                      <span className="text-sm text-foreground">{selectedFile.name}</span>
                      <span className="text-xs text-muted-foreground">
                        ({(selectedFile.size / 1024).toFixed(1)} KB)
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleRemoveFile}
                      className="h-6 w-6 p-0"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                )}

                <div className="flex items-center space-x-2">
                  {/* File Upload Button */}
                  <input
                    ref={fileInputRef}
                    type="file"
                    onChange={handleFileChange}
                    className="hidden"
                    accept="image/*,.pdf,.doc,.docx"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                    className="border-border hover:bg-secondary"
                  >
                    <Paperclip className="h-4 w-4" />
                  </Button>

                  {/* Message Input */}
                  <Input
                    placeholder="Type a message..."
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1 border-border bg-input-background"
                  />

                  {/* Send Button */}
                  <Button 
                    onClick={handleSendMessage}
                    className="bg-primary hover:bg-primary/90"
                    disabled={!messageInput.trim() && !selectedFile}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <MessageCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Select a conversation to start messaging</p>
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* Investor Profile Modal */}
      {selectedInvestor && (
        <InvestorProfileModal
          open={showProfileModal}
          onOpenChange={setShowProfileModal}
          investor={selectedInvestor}
        />
      )}
    </div>
  );
}