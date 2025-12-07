// This file is no longer used for the main holdings display, 
// but is kept in case it's needed for other features.
// The new component is `investments-holdings.tsx`.
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { mockInvestments } from "@/lib/mock-data";
import { ArrowDown, ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "../ui/badge";

export function InvestmentsTable() {
  return (
    <Card className="bg-white/5 backdrop-blur-lg border border-white/10">
        <CardHeader>
            <CardTitle className="font-headline">Current Positions</CardTitle>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                <TableRow className="border-white/10">
                    <TableHead>Market</TableHead>
                    <TableHead className="text-center">Initial Prob.</TableHead>
                    <TableHead className="text-center">Current Prob.</TableHead>
                    <TableHead className="text-right">Stake</TableHead>
                    <TableHead className="text-right">P&L</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {mockInvestments.map((investment) => {
                    const probDiff = investment.currentProbability - investment.initialProbability;
                    return (
                        <TableRow key={investment.id} className="border-white/10 hover:bg-white/5 cursor-pointer">
                            <TableCell className="font-medium max-w-sm truncate">{investment.marketName}</TableCell>
                            <TableCell className="text-center text-muted-foreground">{(investment.initialProbability * 100).toFixed(0)}%</TableCell>
                            <TableCell className="text-center font-semibold">
                                <div className="flex items-center justify-center gap-1">
                                    <span>{(investment.currentProbability * 100).toFixed(0)}%</span>
                                    {probDiff !== 0 && (
                                        probDiff > 0 
                                        ? <ArrowUp className="size-3 text-green-400" />
                                        : <ArrowDown className="size-3 text-red-400" />
                                    )}
                                </div>
                            </TableCell>
                            <TableCell className="text-right">£{investment.stakeSize.toFixed(2)}</TableCell>
                            <TableCell className="text-right">
                                <Badge variant={investment.pnl >= 0 ? 'default' : 'destructive'} 
                                    className={cn(investment.pnl >=0 ? "bg-green-500/20 text-green-300 border-green-500/30" : "bg-red-500/20 text-red-300 border-red-500/30", 'font-mono')}>
                                    {investment.pnl >= 0 ? '+' : ''}£{investment.pnl.toFixed(2)}
                                </Badge>
                            </TableCell>
                        </TableRow>
                    )
                })}
                </TableBody>
            </Table>
        </CardContent>
    </Card>
  );
}
