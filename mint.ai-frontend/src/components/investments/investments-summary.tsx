'use client';

import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";
import { portfolioHistory } from "@/lib/mock-data";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function InvestmentsSummary() {
  const portfolioValue = 16062.00;
  const todayPnl = 342.00;
  const todayPnlPercentage = (todayPnl / (portfolioValue - todayPnl)) * 100;
  const isPositive = todayPnl >= 0;

  return (
    <div className="space-y-6">
        <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Portfolio Value</p>
            <p className="text-4xl font-bold font-headline">£{portfolioValue.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
            <div className={`flex items-center gap-1 text-sm ${isPositive ? "text-green-500" : "text-red-500"}`}>
                {isPositive ? <TrendingUp className="size-4" /> : <TrendingDown className="size-4" />}
                <span>
                    {isPositive ? '+' : ''}£{todayPnl.toFixed(2)} ({isPositive ? '+' : ''}{todayPnlPercentage.toFixed(2)}%) Today
                </span>
            </div>
        </div>
        
        <Card className="bg-background border-border">
            <CardHeader>
                <CardTitle>Performance</CardTitle>
            </CardHeader>
            <CardContent className="h-60">
                 <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={portfolioHistory} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4}/>
                                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="date" tickLine={false} axisLine={false} dy={10} stroke="hsl(var(--muted-foreground))" fontSize={12} />
                        <YAxis tickLine={false} axisLine={false} stroke="hsl(var(--muted-foreground))" fontSize={12} domain={['dataMin - 10', 'dataMax + 10']} />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'hsl(var(--background))',
                            borderColor: 'hsl(var(--border))',
                            borderRadius: 'var(--radius)'
                          }}
                          labelStyle={{
                            color: 'hsl(var(--foreground))'
                          }}
                          formatter={(value) => [`£${(value as number).toFixed(2)}`, 'Value']}
                        />
                        <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" fill="url(#colorValue)" strokeWidth={2} />
                    </AreaChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    </div>
  );
}
