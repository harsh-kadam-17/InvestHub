import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { 
  Shield, 
  Award, 
  Activity, 
  TrendingUp, 
  Users,
  MessageCircle 
} from 'lucide-react';

interface InvestorProfileModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  investor: {
    name: string;
    image: string;
    trustScore: number;
    winRate: string;
    totalTrades: number;
    avgReturn: string;
    followers: number;
  };
}

export function InvestorProfileModal({ open, onOpenChange, investor }: InvestorProfileModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-foreground">Investor Profile</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Profile Header */}
          <div className="flex items-start space-x-4">
            <Avatar className="h-20 w-20 border-4 border-primary/20">
              <AvatarImage src={investor.image} />
              <AvatarFallback>{investor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-2xl font-semibold text-foreground mb-2">{investor.name}</h2>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Shield className="h-4 w-4 mr-1" />
                  <span>Verified Investor</span>
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  <span>{investor.followers} followers</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground mb-1">Trust Score</p>
              <div className="flex items-center space-x-1">
                <span className="text-3xl font-bold text-[#22C55E]">{investor.trustScore}</span>
                <span className="text-lg text-muted-foreground">/100</span>
              </div>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="grid grid-cols-3 gap-4">
            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="text-center">
                  <Activity className="h-8 w-8 text-primary mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground mb-1">Total Trades</p>
                  <p className="text-2xl font-bold text-foreground">{investor.totalTrades}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="text-center">
                  <Award className="h-8 w-8 text-primary mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground mb-1">Win Rate</p>
                  <p className="text-2xl font-bold text-foreground">{investor.winRate}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="text-center">
                  <TrendingUp className="h-8 w-8 text-primary mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground mb-1">Avg Return</p>
                  <p className="text-2xl font-bold text-foreground">{investor.avgReturn}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Actions */}
          <div className="flex space-x-3">
            <Button className="flex-1 bg-primary hover:bg-primary/90">
              <MessageCircle className="h-4 w-4 mr-2" />
              Send Message
            </Button>
            <Button variant="outline" className="flex-1 border-border hover:bg-secondary">
              View Full Profile
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
