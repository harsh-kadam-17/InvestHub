import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { TrendingUp, TrendingDown, Lock, CheckCircle2, XCircle } from 'lucide-react';
import { useState } from 'react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

interface TradeHistoryTableProps {
  limit?: number;
}

export function TradeHistoryTable({ limit }: TradeHistoryTableProps) {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  
  // Mock trade data
  const allTrades = [
    {
      id: '1',
      asset: 'RELIANCE',
      action: 'buy',
      entryPrice: 2456.80,
      exitPrice: 2589.50,
      pl: 13270,
      plPercentage: 5.4,
      status: 'closed',
      timestamp: '2026-01-15 09:15:23',
      verified: true
    },
    {
      id: '2',
      asset: 'TCS',
      action: 'sell',
      entryPrice: 3842.30,
      exitPrice: 3798.90,
      pl: 4340,
      plPercentage: 1.13,
      status: 'closed',
      timestamp: '2026-01-15 10:22:45',
      verified: true
    },
    {
      id: '3',
      asset: 'HDFC',
      action: 'buy',
      entryPrice: 1654.20,
      exitPrice: null,
      pl: null,
      plPercentage: null,
      status: 'open',
      timestamp: '2026-01-16 14:30:12',
      verified: true
    },
    {
      id: '4',
      asset: 'INFY',
      action: 'buy',
      entryPrice: 1456.75,
      exitPrice: 1432.50,
      pl: -2425,
      plPercentage: -1.67,
      status: 'closed',
      timestamp: '2026-01-14 11:45:33',
      verified: true
    },
    {
      id: '5',
      asset: 'ICICIBANK',
      action: 'sell',
      entryPrice: 1089.60,
      exitPrice: 1072.30,
      pl: 1730,
      plPercentage: 1.59,
      status: 'closed',
      timestamp: '2026-01-13 15:18:54',
      verified: true
    },
    {
      id: '6',
      asset: 'NIFTY50',
      action: 'buy',
      entryPrice: 23456.80,
      exitPrice: null,
      pl: null,
      plPercentage: null,
      status: 'open',
      timestamp: '2026-01-17 09:30:00',
      verified: true
    },
    {
      id: '7',
      asset: 'TATAMOTORS',
      action: 'buy',
      entryPrice: 845.20,
      exitPrice: 878.90,
      pl: 3370,
      plPercentage: 3.99,
      status: 'closed',
      timestamp: '2026-01-12 10:15:22',
      verified: true
    },
    {
      id: '8',
      asset: 'ASIANPAINT',
      action: 'sell',
      entryPrice: 2987.50,
      exitPrice: 2945.30,
      pl: 4220,
      plPercentage: 1.41,
      status: 'closed',
      timestamp: '2026-01-11 13:42:18',
      verified: true
    }
  ];

  const displayedTrades = limit ? allTrades.slice(0, limit) : allTrades;

  return (
    <div className="relative overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Asset</TableHead>
            <TableHead>Action</TableHead>
            <TableHead className="text-right">Entry Price</TableHead>
            <TableHead className="text-right">Exit Price</TableHead>
            <TableHead className="text-right">P&L</TableHead>
            <TableHead className="text-center">Status</TableHead>
            <TableHead>Timestamp</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {displayedTrades.map((trade, index) => (
            <TableRow 
              key={trade.id} 
              onMouseEnter={() => setHoveredRow(index)} 
              onMouseLeave={() => setHoveredRow(null)}
              className={`transition-all duration-200 ${hoveredRow === index ? 'bg-primary/5 scale-[1.01]' : ''}`}
            >
              <TableCell className="font-medium">
                <div className="flex items-center">
                  {trade.asset}
                  {trade.verified && trade.status === 'closed' && (
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Lock className="h-3 w-3 ml-2 text-muted-foreground cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p className="text-xs">This trade is permanently recorded and cannot be modified</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  )}
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center">
                  {trade.action === 'buy' ? (
                    <>
                      <TrendingUp className="h-4 w-4 mr-1 text-[#3B82F6]" />
                      <span className="text-[#3B82F6] font-medium">Buy</span>
                    </>
                  ) : (
                    <>
                      <TrendingDown className="h-4 w-4 mr-1 text-[#F59E0B]" />
                      <span className="text-[#F59E0B] font-medium">Sell</span>
                    </>
                  )}
                </div>
              </TableCell>
              <TableCell className="text-right font-mono">
                ₹{trade.entryPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </TableCell>
              <TableCell className="text-right font-mono">
                {trade.exitPrice ? (
                  `₹${trade.exitPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                ) : (
                  <span className="text-muted-foreground">—</span>
                )}
              </TableCell>
              <TableCell className="text-right font-mono">
                {trade.pl !== null ? (
                  <div className="flex flex-col items-end">
                    <span className={trade.pl >= 0 ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'}>
                      {trade.pl >= 0 ? '+' : ''}₹{trade.pl.toLocaleString('en-IN')}
                    </span>
                    <span className={`text-xs ${trade.pl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {trade.plPercentage && trade.plPercentage >= 0 ? '+' : ''}{trade.plPercentage?.toFixed(2)}%
                    </span>
                  </div>
                ) : (
                  <span className="text-muted-foreground">—</span>
                )}
              </TableCell>
              <TableCell className="text-center">
                <Badge variant={trade.status === 'open' ? 'default' : 'outline'} className={
                  trade.status === 'open' 
                    ? 'bg-blue-100 text-blue-700 border-blue-300' 
                    : 'border-gray-300'
                }>
                  {trade.status === 'open' ? 'Open' : 'Closed'}
                </Badge>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground font-mono">
                {trade.timestamp}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      
      {displayedTrades.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          No trade signals posted yet
        </div>
      )}
    </div>
  );
}