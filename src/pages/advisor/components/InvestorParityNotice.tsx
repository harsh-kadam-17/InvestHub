import { Eye, Users } from 'lucide-react';

export function InvestorParityNotice() {
  return (
    <div className="flex items-center justify-center gap-3 py-4 px-6 rounded-lg bg-secondary/20 border border-border">
      <div className="flex items-center gap-2 text-primary">
        <Eye className="h-5 w-5" />
        <Users className="h-5 w-5" />
      </div>
      <p className="text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">Transparency Notice:</span> Investors see the same performance metrics you see. No private or hidden statistics.
      </p>
    </div>
  );
}
