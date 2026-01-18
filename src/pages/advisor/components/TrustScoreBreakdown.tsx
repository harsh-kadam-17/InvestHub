import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Target, Shield, BarChart3, AlertTriangle, TrendingUp, Info } from 'lucide-react';
import { useState } from 'react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

interface TrustScoreBreakdownProps {
  trustScore: number;
}

export function TrustScoreBreakdown({ trustScore }: TrustScoreBreakdownProps) {
  const trustComponents = [
    {
      icon: Target,
      label: 'Accuracy Contribution',
      value: 92,
      weight: '35%',
      description: 'Based on win rate and trade accuracy',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      icon: Shield,
      label: 'Risk Management',
      value: 85,
      weight: '25%',
      description: 'Stop loss adherence and position sizing',
      color: 'text-[#8B5CF6]',
      bgColor: 'bg-purple-500/10'
    },
    {
      icon: TrendingUp,
      label: 'Consistency',
      value: 89,
      weight: '25%',
      description: 'Regular trading activity and stable returns',
      color: 'text-[#22C55E]',
      bgColor: 'bg-green-500/10'
    },
    {
      icon: AlertTriangle,
      label: 'Drawdown Control',
      value: 82,
      weight: '15%',
      description: 'Maximum drawdown and recovery time',
      color: 'text-[#F59E0B]',
      bgColor: 'bg-amber-500/10'
    }
  ];

  const getScoreLabel = (score: number) => {
    if (score >= 85) return { label: 'Excellent', color: 'bg-[#22C55E]' };
    if (score >= 70) return { label: 'Good', color: 'bg-[#3B82F6]' };
    if (score >= 55) return { label: 'Average', color: 'bg-[#F59E0B]' };
    return { label: 'Needs Improvement', color: 'bg-[#EF4444]' };
  };

  const scoreLabel = getScoreLabel(trustScore);

  return (
    <div className="space-y-6">
      {/* Trust Score Overview */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Trust Score Breakdown</span>
            <Badge className={`${scoreLabel.color} text-white`}>
              {scoreLabel.label}
            </Badge>
          </CardTitle>
          <CardDescription>
            Build credibility through transparent performance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center mb-6">
            <div className="relative">
              <svg className="w-40 h-40">
                <circle
                  className="text-gray-200"
                  strokeWidth="12"
                  stroke="currentColor"
                  fill="transparent"
                  r="60"
                  cx="80"
                  cy="80"
                />
                <circle
                  className="text-[#22C55E]"
                  strokeWidth="12"
                  strokeDasharray={2 * Math.PI * 60}
                  strokeDashoffset={2 * Math.PI * 60 * (1 - trustScore / 100)}
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="transparent"
                  r="60"
                  cx="80"
                  cy="80"
                  style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-4xl font-bold">{trustScore}</span>
                <span className="text-sm text-muted-foreground">/100</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6 p-4 bg-secondary/50 rounded-lg border border-border">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-1">Current Rank</p>
              <p className="text-xl font-bold text-foreground">Top 15%</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-1">Credibility Growth</p>
              <p className="text-xl font-bold text-[#22C55E]">+8 pts</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Component Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Score Components</CardTitle>
          <CardDescription>
            Each component contributes to your overall Trust Score
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {trustComponents.map((component, index) => (
            <div key={index} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${component.bgColor}`}>
                    <component.icon className={`h-5 w-5 ${component.color}`} />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="font-medium">{component.label}</h4>
                      <Badge variant="outline" className="text-xs">
                        {component.weight}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {component.description}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold">{component.value}</p>
                  <p className="text-xs text-muted-foreground">/100</p>
                </div>
              </div>
              <Progress value={component.value} className="h-2" />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Improvement Tips */}
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center text-foreground">
            <TrendingUp className="h-5 w-5 mr-2 text-primary" />
            How to Improve Your Trust Score
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3 text-sm text-foreground">
            <li className="flex items-start">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
              <span>Maintain consistent win rate above 65% to boost accuracy score</span>
            </li>
            <li className="flex items-start">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
              <span>Always use stop losses and honor them to improve risk management</span>
            </li>
            <li className="flex items-start">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
              <span>Post regular trade signals to demonstrate consistency</span>
            </li>
            <li className="flex items-start">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
              <span>Keep maximum drawdown below 15% for better drawdown control score</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}