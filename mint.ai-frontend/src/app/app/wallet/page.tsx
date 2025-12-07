'use client';

import { useApp } from "@/contexts/app-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Wallet as WalletIcon } from 'lucide-react';

export default function WalletPage() {
    const { walletAddress } = useApp();

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
             <div className="space-y-2">
                <h1 className="text-3xl font-bold font-headline">Wallet</h1>
                <p className="text-muted-foreground">Manage your connected wallet and funds.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <WalletIcon className="size-5" />
                        <span>Connected Wallet</span>
                    </CardTitle>
                    <CardDescription>
                        This is the wallet you've connected to Mint.ai.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="p-4 rounded-lg bg-secondary flex items-center justify-between">
                        <div>
                            <p className="font-semibold text-secondary-foreground">Polygon Wallet</p>
                            <p className="font-mono text-xs text-muted-foreground break-all">{walletAddress || 'No wallet connected'}</p>
                        </div>
                        <Button variant="destructive">Disconnect</Button>
                    </div>
                     <Card>
                         <CardHeader>
                            <CardTitle className="text-lg">Balance</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex justify-between items-center text-lg">
                                <span className="text-muted-foreground">Available to Invest</span>
                                <span className="font-mono text-foreground">£3,215.00</span>
                            </div>
                            <div className="flex justify-between items-center text-lg">
                                <span className="text-muted-foreground">Total in Markets</span>
                                <span className="font-mono text-foreground">£12,847.00</span>
                            </div>
                            <div className="flex gap-4 pt-4">
                                <Button className="flex-1" size="lg">Deposit</Button>
                                <Button className="flex-1" size="lg" variant="outline">Withdraw</Button>
                            </div>
                        </CardContent>
                    </Card>
                </CardContent>
            </Card>
        </div>
    )
}
