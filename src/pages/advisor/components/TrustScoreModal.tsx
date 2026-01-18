import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Target, TrendingDown, Activity, BarChart3 } from 'lucide-react';
import { Progress } from './ui/progress';

interface TrustScoreModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trustScore: number;
}

export function TrustScoreModal({ open, onOpenChange, trustScore }: TrustScoreModalProps) {
  const scoreComponents = [
    {
      icon: Target,
      label: 'Accuracy',
      description: '% of winning trades',
      weight: 35,
      value: 89,
      color: 'bg-green-600',
    },
    {
      icon: TrendingDown,
      label: 'Risk Management',
      description: 'Controlled drawdown',
      weight: 25,
      value: 92,
      color: 'bg-blue-600',
    },
    {
      icon: Activity,
      label: 'Consistency',
      description: 'Performance over time',
      weight: 25,
      value: 85,
      color: 'bg-purple-600',
    },
    {
      icon: BarChart3,
      label: 'Risk-Reward Ratio',
      description: 'Trade quality metrics',
      weight: 15,
      value: 88,
      color: 'bg-amber-600',
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border-4 border-primary">
              <span className="text-2xl font-bold text-primary">{trustScore}</span>
            </div>
            Trust Score Calculation
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Your Trust Score is calculated using multiple verified performance metrics
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {scoreComponents.map((component, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${component.color} bg-opacity-10`}>
                    <component.icon className={`h-5 w-5 text-${component.color.replace('bg-', '')}`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-foreground">{component.label}</span>
                      <span className="text-xs text-muted-foreground">({component.weight}% weight)</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{component.description}</p>
                  </div>
                </div>
                <span className="text-lg font-bold text-foreground">{component.value}%</span>
              </div>
              <Progress value={component.value} className="h-2" />
            </div>
          ))}

          <div className="pt-4 border-t border-border bg-secondary/30 -mx-6 px-6 -mb-6 pb-6 rounded-b-lg">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Note:</span> All metrics are system-calculated and visible to investors. Trust Score updates automatically based on your verified trade performance.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
