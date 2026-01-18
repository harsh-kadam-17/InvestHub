import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { useState } from 'react';
import { Button } from './ui/button';

export function PerformanceCharts() {
  // Mock data for charts
  const accuracyData = [
    { name: 'Wins', value: 234, color: '#22C55E' },
    { name: 'Losses', value: 108, color: '#EF4444' }
  ];

  const monthlyPLData = [
    { month: 'Jul', pl: 45000 },
    { month: 'Aug', pl: 62000 },
    { month: 'Sep', pl: 38000 },
    { month: 'Oct', pl: 81000 },
    { month: 'Nov', pl: 73000 },
    { month: 'Dec', pl: 95000 },
    { month: 'Jan', pl: 88000 }
  ];

  const winLossData = [
    { month: 'Jul', wins: 32, losses: 15 },
    { month: 'Aug', wins: 38, losses: 18 },
    { month: 'Sep', wins: 29, losses: 21 },
    { month: 'Oct', wins: 45, losses: 12 },
    { month: 'Nov', wins: 41, losses: 16 },
    { month: 'Dec', wins: 49, losses: 14 },
    { month: 'Jan', wins: 43, losses: 12 }
  ];

  const drawdownData = [
    { day: '1', value: 0 },
    { day: '2', value: -2.3 },
    { day: '3', value: -1.8 },
    { day: '4', value: -4.5 },
    { day: '5', value: -3.2 },
    { day: '6', value: -5.8 },
    { day: '7', value: -4.1 },
    { day: '8', value: -6.7 },
    { day: '9', value: -5.3 },
    { day: '10', value: -8.9 },
    { day: '11', value: -7.2 },
    { day: '12', value: -9.5 },
    { day: '13', value: -12.3 },
    { day: '14', value: -10.8 },
    { day: '15', value: -8.4 },
    { day: '16', value: -6.1 },
    { day: '17', value: -4.5 },
    { day: '18', value: -3.2 },
    { day: '19', value: -1.8 },
    { day: '20', value: 0 }
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border rounded-lg shadow-lg">
          <p className="font-medium">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Accuracy Donut Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Accuracy Rate</CardTitle>
          <CardDescription>Win vs Loss distribution</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={accuracyData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
              >
                {accuracyData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="text-center mt-4">
            <p className="text-3xl font-bold text-green-600">68.5%</p>
            <p className="text-sm text-muted-foreground">Overall Win Rate</p>
          </div>
        </CardContent>
      </Card>

      {/* Win vs Loss Bar Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Win vs Loss Trend</CardTitle>
          <CardDescription>Monthly comparison</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={winLossData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar dataKey="wins" fill="#22C55E" name="Wins" radius={[4, 4, 0, 0]} />
              <Bar dataKey="losses" fill="#EF4444" name="Losses" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Monthly P&L Line Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly P&L</CardTitle>
          <CardDescription>Profit and loss over time</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyPLData}>
              <defs>
                <linearGradient id="colorPL" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#22C55E" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`}
                contentStyle={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              />
              <Area 
                type="monotone" 
                dataKey="pl" 
                stroke="#22C55E" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorPL)" 
                name="P&L"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Max Drawdown Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Max Drawdown</CardTitle>
          <CardDescription>Risk exposure over time</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={drawdownData}>
              <defs>
                <linearGradient id="colorDrawdown" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="day" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                formatter={(value: number) => `${value}%`}
                contentStyle={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#EF4444" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorDrawdown)" 
                name="Drawdown"
              />
            </AreaChart>
          </ResponsiveContainer>
          <div className="text-center mt-4">
            <p className="text-3xl font-bold text-red-600">-12.3%</p>
            <p className="text-sm text-muted-foreground">Maximum Drawdown</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}