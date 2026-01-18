import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Lock, TrendingUp, TrendingDown } from 'lucide-react';
import { TradePublishConfirmationModal } from './TradePublishConfirmationModal';

export function TradeSignalForm() {
  const [formData, setFormData] = useState({
    asset: '',
    action: '',
    entryPrice: '',
    stopLoss: '',
    target: '',
    quantity: '',
    riskLevel: '',
    tradeDuration: ''
  });

  const [isEntryLocked, setIsEntryLocked] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [marketSource, setMarketSource] = useState({ exchange: '', timestamp: '' });

  const handleAssetChange = (value: string) => {
    setFormData({ ...formData, asset: value });
    // Simulate auto-fetching price
    if (value) {
      setTimeout(() => {
        const mockPrice = (Math.random() * 1000 + 100).toFixed(2);
        setFormData(prev => ({ ...prev, entryPrice: mockPrice }));
        setIsEntryLocked(true);
        setMarketSource({ exchange: 'NSE', timestamp: new Date().toLocaleString() });
      }, 500);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle signal publishing
    setShowConfirmModal(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Asset/Symbol */}
        <div className="space-y-2">
          <Label htmlFor="asset">Asset / Symbol</Label>
          <Select value={formData.asset} onValueChange={handleAssetChange}>
            <SelectTrigger id="asset" className="border-border focus:border-primary">
              <SelectValue placeholder="Select asset" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="RELIANCE">RELIANCE</SelectItem>
              <SelectItem value="TCS">TCS</SelectItem>
              <SelectItem value="INFY">INFY</SelectItem>
              <SelectItem value="HDFC">HDFC Bank</SelectItem>
              <SelectItem value="ICICIBANK">ICICI Bank</SelectItem>
              <SelectItem value="NIFTY50">NIFTY 50 FUT</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Buy or Sell */}
        <div className="space-y-2">
          <Label htmlFor="action">Action</Label>
          <Select value={formData.action} onValueChange={(value) => setFormData({ ...formData, action: value })}>
            <SelectTrigger id="action" className="border-border focus:border-primary">
              <SelectValue placeholder="Select action" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="buy">
                <div className="flex items-center">
                  <TrendingUp className="h-4 w-4 mr-2 text-green-600" />
                  Buy
                </div>
              </SelectItem>
              <SelectItem value="sell">
                <div className="flex items-center">
                  <TrendingDown className="h-4 w-4 mr-2 text-red-600" />
                  Sell
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Entry Price - Locked */}
        <div className="space-y-2">
          <Label htmlFor="entryPrice">
            Entry Price
            <Badge variant="outline" className="ml-2 text-xs">
              <Lock className="h-3 w-3 mr-1" />
              Auto-fetched
            </Badge>
          </Label>
          <div className="relative">
            <Input
              id="entryPrice"
              type="text"
              value={formData.entryPrice}
              readOnly
              placeholder="Auto-populated"
              className="bg-gray-50 cursor-not-allowed"
            />
            {isEntryLocked && (
              <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            )}
          </div>
          {/* Market Source Disclosure */}
          {isEntryLocked && marketSource.exchange && (
            <div className="text-xs text-muted-foreground space-y-0.5">
              <p>Market Source: {marketSource.exchange}</p>
              <p>Captured at: {new Date().toLocaleTimeString()}</p>
            </div>
          )}
        </div>

        {/* Stop Loss */}
        <div className="space-y-2">
          <Label htmlFor="stopLoss">Stop Loss</Label>
          <Input
            id="stopLoss"
            type="number"
            step="0.01"
            value={formData.stopLoss}
            onChange={(e) => setFormData({ ...formData, stopLoss: e.target.value })}
            placeholder="Enter stop loss"
          />
        </div>

        {/* Target */}
        <div className="space-y-2">
          <Label htmlFor="target">Target</Label>
          <Input
            id="target"
            type="number"
            step="0.01"
            value={formData.target}
            onChange={(e) => setFormData({ ...formData, target: e.target.value })}
            placeholder="Enter target"
          />
        </div>

        {/* Quantity */}
        <div className="space-y-2">
          <Label htmlFor="quantity">Quantity / Lot Size</Label>
          <Input
            id="quantity"
            type="number"
            value={formData.quantity}
            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
            placeholder="Enter quantity"
          />
          <p className="text-xs text-muted-foreground">Optional · Used for P&L calculation</p>
        </div>

        {/* Risk Level */}
        <div className="space-y-2">
          <Label htmlFor="riskLevel">Risk Level</Label>
          <Select value={formData.riskLevel} onValueChange={(value) => setFormData({ ...formData, riskLevel: value })}>
            <SelectTrigger id="riskLevel">
              <SelectValue placeholder="Select risk level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">
                <div className="flex items-center">
                  <div className="h-2 w-2 rounded-full bg-green-600 mr-2" />
                  Low Risk
                </div>
              </SelectItem>
              <SelectItem value="medium">
                <div className="flex items-center">
                  <div className="h-2 w-2 rounded-full bg-yellow-600 mr-2" />
                  Medium Risk
                </div>
              </SelectItem>
              <SelectItem value="high">
                <div className="flex items-center">
                  <div className="h-2 w-2 rounded-full bg-red-600 mr-2" />
                  High Risk
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Trade Duration */}
        <div className="space-y-2">
          <Label htmlFor="tradeDuration">Trade Duration</Label>
          <Select value={formData.tradeDuration} onValueChange={(value) => setFormData({ ...formData, tradeDuration: value })}>
            <SelectTrigger id="tradeDuration">
              <SelectValue placeholder="Select trade duration" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="intraday">Intraday</SelectItem>
              <SelectItem value="short-term">Short-term</SelectItem>
              <SelectItem value="positional">Positional</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Risk-Reward Calculation */}
      {formData.entryPrice && formData.stopLoss && formData.target && (
        <div className="p-4 bg-secondary/50 rounded-lg border border-border">
          <h4 className="font-medium mb-2 text-foreground">Risk-Reward Analysis</h4>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Risk</p>
              <p className="font-semibold text-[#EF4444]">
                {Math.abs(parseFloat(formData.entryPrice) - parseFloat(formData.stopLoss)).toFixed(2)}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">Reward</p>
              <p className="font-semibold text-[#22C55E]">
                {Math.abs(parseFloat(formData.target) - parseFloat(formData.entryPrice)).toFixed(2)}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">R:R Ratio</p>
              <p className="font-semibold text-foreground">
                1:{(Math.abs(parseFloat(formData.target) - parseFloat(formData.entryPrice)) / 
                   Math.abs(parseFloat(formData.entryPrice) - parseFloat(formData.stopLoss))).toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      )}

      <Button type="submit" size="lg" className="w-full bg-primary">
        Publish Verified Signal
      </Button>

      {/* Advisor Accountability Text */}
      <p className="text-sm text-muted-foreground text-center">
        Advisors are held accountable for every trade published on RA Hub.
      </p>

      {/* Confirmation Modal */}
      <TradePublishConfirmationModal
        open={showConfirmModal}
        onOpenChange={setShowConfirmModal}
        tradeData={formData}
        onConfirm={() => {
          alert('Trade Signal Published Successfully!\n\nThis signal is now permanently recorded and cannot be modified.');
        }}
      />
    </form>
  );
}