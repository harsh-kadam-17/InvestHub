import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { AlertTriangle, Lock, Clock, ShieldAlert } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';

interface TradePublishConfirmationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  tradeData?: {
    asset: string;
    action: string;
    entryPrice: string;
    target: string;
    stopLoss: string;
  };
}

export function TradePublishConfirmationModal({ 
  open, 
  onOpenChange, 
  onConfirm,
  tradeData 
}: TradePublishConfirmationModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg bg-card border-border">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 rounded-full bg-amber-500/10">
              <AlertTriangle className="h-6 w-6 text-amber-500" />
            </div>
            <DialogTitle className="text-xl">Confirm Trade Signal Publication</DialogTitle>
          </div>
          <DialogDescription className="text-muted-foreground">
            Please review the permanent nature of this action
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <Alert className="border-amber-500/30 bg-amber-500/5">
            <ShieldAlert className="h-5 w-5 text-amber-500" />
            <AlertDescription>
              <p className="font-semibold text-foreground mb-2">
                Once published, this trade cannot be edited or deleted.
              </p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Lock className="h-4 w-4 mt-0.5 text-amber-500" />
                  <span>Entry price will be locked by the system</span>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="h-4 w-4 mt-0.5 text-amber-500" />
                  <span>Timestamp will be permanently recorded</span>
                </div>
              </div>
            </AlertDescription>
          </Alert>

          {tradeData && (
            <div className="p-4 rounded-lg bg-secondary/30 border border-border space-y-2">
              <h4 className="font-semibold text-foreground mb-3">Trade Summary</h4>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-muted-foreground">Asset</span>
                  <p className="font-semibold text-foreground">{tradeData.asset}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Action</span>
                  <p className="font-semibold text-foreground uppercase">{tradeData.action}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Entry Price</span>
                  <p className="font-semibold text-foreground">₹{tradeData.entryPrice}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Target</span>
                  <p className="font-semibold text-green-600">₹{tradeData.target}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Stop Loss</span>
                  <p className="font-semibold text-red-600">₹{tradeData.stopLoss}</p>
                </div>
              </div>
            </div>
          )}

          <p className="text-sm text-muted-foreground">
            This trade will be immediately visible to all investors following you and will be permanently recorded in your trade history.
          </p>

          <div className="pt-3 border-t border-border">
            <p className="text-sm text-muted-foreground text-center">
              Advisors are held accountable for every trade published on RA Hub.
            </p>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button 
            variant="outline" 
            onClick={() => onOpenChange(false)}
            className="border-border"
          >
            Cancel
          </Button>
          <Button 
            onClick={() => {
              onConfirm();
              onOpenChange(false);
            }}
            className="bg-primary hover:bg-primary/90"
          >
            Confirm & Publish
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}