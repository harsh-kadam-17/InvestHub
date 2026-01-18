import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { CheckCircle2, Shield } from 'lucide-react';

export function SEBIVerificationCard() {
  return (
    <Card className="border-border hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          SEBI Verification Status
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2">
          <Badge className="bg-[#22C55E] hover:bg-[#22C55E]/90 text-white">
            <CheckCircle2 className="h-3 w-3 mr-1" />
            SEBI Verified Advisor
          </Badge>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">SEBI Registration Number</span>
            <span className="text-sm font-semibold text-foreground">INA000012345</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Advisor Type</span>
            <span className="text-sm font-semibold text-foreground">RA (Registered Advisor)</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Status</span>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#22C55E] animate-pulse" />
              <span className="text-sm font-semibold text-[#22C55E]">Verified & Active</span>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-border">
          <p className="text-xs text-muted-foreground leading-relaxed">
            Verification completed during onboarding. Only SEBI-registered advisors can publish trade signals.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}