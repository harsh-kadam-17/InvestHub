import { Info, ShieldCheck, TrendingUp, Target } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './ui/tooltip';

interface TrustScoreTooltipProps {
  score: number;
  breakdown?: {
    accuracy: number;
    risk: number;
    consistency: number;
  };
}

export function TrustScoreTooltip({ score, breakdown }: TrustScoreTooltipProps) {
  const defaultBreakdown = breakdown || {
    accuracy: score * 0.9,
    risk: score * 0.95,
    consistency: score * 0.85,
  };

  const getScoreColor = (value: number) => {
    if (value >= 80) return 'text-green-400';
    if (value >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getBarColor = (value: number) => {
    if (value >= 80) return 'bg-green-500';
    if (value >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <TooltipProvider>
      <Tooltip delayDuration={200}>
        <TooltipTrigger asChild>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-lg cursor-help hover:bg-blue-500/20 transition-colors">
            <ShieldCheck className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-semibold text-blue-400">
              Trust Score: {score}
            </span>
            <Info className="w-3.5 h-3.5 text-blue-400/60" />
          </div>
        </TooltipTrigger>
        <TooltipContent side="bottom" className="w-72 bg-slate-800 border-slate-700 p-4">
          <div className="space-y-3">
            <div>
              <h4 className="font-semibold text-white mb-1 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                Trust Score Breakdown
              </h4>
              <p className="text-xs text-slate-400">
                Calculated from historical performance, risk management, and signal accuracy
              </p>
            </div>

            <div className="space-y-2.5">
              {/* Accuracy */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-xs text-slate-300 font-medium">Accuracy</span>
                  </div>
                  <span className={`text-xs font-semibold ${getScoreColor(defaultBreakdown.accuracy)}`}>
                    {defaultBreakdown.accuracy.toFixed(0)}%
                  </span>
                </div>
                <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${getBarColor(defaultBreakdown.accuracy)} transition-all`}
                    style={{ width: `${defaultBreakdown.accuracy}%` }}
                  />
                </div>
              </div>

              {/* Risk Management */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-xs text-slate-300 font-medium">Risk Management</span>
                  </div>
                  <span className={`text-xs font-semibold ${getScoreColor(defaultBreakdown.risk)}`}>
                    {defaultBreakdown.risk.toFixed(0)}%
                  </span>
                </div>
                <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${getBarColor(defaultBreakdown.risk)} transition-all`}
                    style={{ width: `${defaultBreakdown.risk}%` }}
                  />
                </div>
              </div>

              {/* Consistency */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-xs text-slate-300 font-medium">Consistency</span>
                  </div>
                  <span className={`text-xs font-semibold ${getScoreColor(defaultBreakdown.consistency)}`}>
                    {defaultBreakdown.consistency.toFixed(0)}%
                  </span>
                </div>
                <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${getBarColor(defaultBreakdown.consistency)} transition-all`}
                    style={{ width: `${defaultBreakdown.consistency}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-700">
              <p className="text-xs text-slate-400">
                Higher scores indicate more reliable trading advisors with proven track records.
              </p>
            </div>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
