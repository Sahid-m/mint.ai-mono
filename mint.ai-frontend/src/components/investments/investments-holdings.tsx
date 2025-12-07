'use client';

import { mockInvestments } from "@/lib/mock-data";
import { Card, CardContent } from "../ui/card";
import { ArrowUp, ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function InvestmentsHoldings() {
    return (
        <Card className="bg-background border-border mt-2">
            <CardContent className="p-0">
                <ul className="divide-y divide-border">
                    {mockInvestments.map(investment => {
                        const pnlPercentage = (investment.pnl / investment.stakeSize) * 100;
                        const isPositive = pnlPercentage >= 0;

                        return (
                            <li key={investment.id} className="flex items-center justify-between p-4 hover:bg-secondary transition-colors cursor-pointer">
                                <div>
                                    <p className="font-medium text-foreground">{investment.marketName}</p>
                                    <p className="text-sm text-muted-foreground">
                                        {investment.stakeSize} shares • {Math.round(investment.currentProbability * 100)}% probability
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="font-semibold text-foreground">£{((investment.stakeSize * investment.currentProbability) + investment.pnl).toFixed(2)}</p>
                                    <div className={cn(
                                        "flex items-center justify-end gap-1 text-sm",
                                        isPositive ? "text-green-500" : "text-red-500"
                                    )}>
                                        {isPositive ? <ArrowUp className="size-3" /> : <ArrowDown className="size-3" />}
                                        <span>{pnlPercentage.toFixed(1)}%</span>
                                    </div>
                                </div>
                            </li>
                        )
                    })}
                </ul>
            </CardContent>
        </Card>
    )
}
