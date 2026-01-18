import type { Post } from '../components/PostModal';

export const mockPosts: Post[] = [
  {
    id: '1',
    advisorId: '1',
    advisorName: 'Marcus Chen',
    advisorImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGV4ZWN1dGl2ZXxlbnwxfHx8fDE3Njg2NDU1Njl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    timestamp: '2 hours ago',
    content: '🚀 Great day in the markets! Just closed 3 positions with an average gain of 8.5%.\n\nKey insights from today:\n• Tech sector showing strong momentum\n• Banking stocks consolidating - good entry points\n• Keep an eye on NIFTY support at 21,800\n\nStaying disciplined and following the plan pays off! 💪',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdG9jayUyMG1hcmtldCUyMGNoYXJ0fGVufDF8fHx8MTc2ODY0NjA0M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    likes: 156,
    comments: 23,
    isLiked: false,
    isSaved: false
  },
  {
    id: '2',
    advisorId: '2',
    advisorName: 'Sarah Williams',
    advisorImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbnxlbnwxfHx8fDE3Njg1NTE2NzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    timestamp: '5 hours ago',
    content: '📊 Weekly Market Outlook\n\nAfter analyzing the charts, here are my top picks for this week:\n\n1. RELIANCE - Strong breakout above 2,450\n2. TCS - Building base for next leg up\n3. HDFC Bank - Oversold, good risk-reward\n\nRemember: Always use stop losses and position sizing! Risk management is key to long-term success.',
    likes: 89,
    comments: 12,
    isLiked: true,
    isSaved: false
  },
  {
    id: '3',
    advisorId: '3',
    advisorName: 'David Kim',
    advisorImage: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdHxlbnwxfHx8fDE3Njg2NDM2Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    timestamp: '1 day ago',
    content: '🎯 Trading Psychology Tip\n\nThe market doesn\'t care about your emotions. It doesn\'t know if you\'re having a good day or bad day.\n\nWhat separates successful traders from the rest?\n✅ Following their system consistently\n✅ Not revenge trading after losses\n✅ Taking profits when targets hit\n\nDiscipline > Emotions, always.',
    likes: 234,
    comments: 45,
    isLiked: false,
    isSaved: true
  },
  {
    id: '4',
    advisorId: '1',
    advisorName: 'Marcus Chen',
    advisorImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGV4ZWN1dGl2ZXxlbnwxfHx8fDE3Njg2NDU1Njl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    timestamp: '1 day ago',
    content: '⚡ QUICK ALERT: BTC breaking above key resistance at $45,000\n\nWatching for confirmation close above this level. If sustained, next target is $48,500.\n\nVolume is picking up nicely. This could be the start of something bigger!\n\n#Crypto #Bitcoin #Trading',
    image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXRjb2luJTIwY2hhcnR8ZW58MXx8fHwxNzY4NjQ2MDQzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    likes: 178,
    comments: 31,
    isLiked: false,
    isSaved: false
  },
  {
    id: '5',
    advisorId: '4',
    advisorName: 'Priya Sharma',
    advisorImage: 'https://images.unsplash.com/photo-1496180470114-6ef490f3ff22?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc3dvbWFufGVufDF8fHx8MTc2ODY0NTU2NXww&ixlib=rb-4.1.0&q=80&w=1080',
    timestamp: '2 days ago',
    content: '💡 Educational Post: Understanding Support & Resistance\n\nSupport = Price level where buying interest is strong enough to prevent further decline\nResistance = Price level where selling pressure prevents further rise\n\nHow I use them:\n• Buy near support with tight stop loss\n• Sell near resistance or breakout above it\n• Previous resistance becomes new support (and vice versa)\n\nMaster these basics and you\'re already ahead of 80% of traders!',
    likes: 312,
    comments: 67,
    isLiked: true,
    isSaved: true
  },
  {
    id: '6',
    advisorId: '2',
    advisorName: 'Sarah Williams',
    advisorImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbnxlbnwxfHx8fDE3Njg1NTE2NzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    timestamp: '2 days ago',
    content: '🔥 Portfolio Update - January 2026\n\nReturns: +12.4% MTD\nWin Rate: 78%\nBest Trade: INFY (+18%)\n\nFocusing on quality over quantity. Taking only the highest probability setups and letting winners run.\n\nQ1 is shaping up nicely! Let\'s keep this momentum going. 📈',
    likes: 145,
    comments: 19,
    isLiked: false,
    isSaved: false
  },
  {
    id: '7',
    advisorId: '5',
    advisorName: 'Raj Malhotra',
    advisorImage: 'https://images.unsplash.com/photo-1601489865452-407a1b801dde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc21hbnxlbnwxfHx8fDE3Njg2NDU1NjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    timestamp: '3 days ago',
    content: '🌟 Monday Motivation\n\n"The stock market is filled with individuals who know the price of everything, but the value of nothing." - Philip Fisher\n\nDon\'t just chase prices. Understand what you\'re buying and why.\n\nValue investing isn\'t dead - it\'s just patient. And patience is what separates investors from gamblers.\n\nHave a profitable week ahead! 💼',
    likes: 198,
    comments: 28,
    isLiked: false,
    isSaved: false
  },
  {
    id: '8',
    advisorId: '3',
    advisorName: 'David Kim',
    advisorImage: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdHxlbnwxfHx8fDE3Njg2NDM2Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    timestamp: '3 days ago',
    content: '⚠️ Risk Management Reminder\n\nNever risk more than 2% of your capital on a single trade!\n\nExample:\nCapital: ₹1,00,000\nMax risk per trade: ₹2,000\n\nThis means even if you have 5 losses in a row (which happens!), you\'re only down 10%.\n\nProtect your capital first. Profits will follow. 🛡️',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXNrJTIwbWFuYWdlbWVudHxlbnwxfHx8fDE3Njg2NDYwNDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    likes: 267,
    comments: 52,
    isLiked: true,
    isSaved: false
  }
];
