import { TradeSignalForm } from './TradeSignalForm';
import { Send } from 'lucide-react';

export function PostSignalTab() {
  return (
    <div className="h-full px-4 sm:px-6 lg:px-8 py-8 overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <Send className="h-10 w-10 text-primary" />
            <h1 className="text-4xl font-bold text-foreground">Post Trade Signal</h1>
          </div>
          <p className="text-muted-foreground">
            Share your trade signals with verified transparency and immutable tracking
          </p>
        </div>

        {/* Trade Signal Form */}
        <TradeSignalForm />
      </div>
    </div>
  );
}
