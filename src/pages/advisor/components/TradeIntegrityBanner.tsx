import { Alert, AlertDescription } from './ui/alert';
import { Lock, Clock, XCircle, ShieldCheck } from 'lucide-react';

export function TradeIntegrityBanner() {
  const integrityFeatures = [
    {
      icon: Lock,
      text: 'Entry price auto-locked using live/mock market data',
    },
    {
      icon: Clock,
      text: 'Trade timestamp recorded at publish time',
    },
    {
      icon: XCircle,
      text: 'Trades cannot be edited or deleted',
    },
  ];

  return (
    <Alert className="border-primary/30 bg-primary/5">
      <ShieldCheck className="h-5 w-5 text-primary" />
      <AlertDescription>
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-foreground">System-Enforced Trade Integrity</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {integrityFeatures.map((feature, index) => (
              <div key={index} className="flex items-start gap-2">
                <feature.icon className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">{feature.text}</span>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-border">
            <p className="text-sm font-semibold text-primary">
              Advisors are held accountable for every trade
            </p>
          </div>
        </div>
      </AlertDescription>
    </Alert>
  );
}
