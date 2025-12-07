import { InvestmentsSummary } from "@/components/investments/investments-summary";
import { InvestmentsHoldings } from "@/components/investments/investments-holdings";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Activity } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function InvestmentsPage() {
    return (
        <div className="space-y-8">
            <InvestmentsSummary />

            <Tabs defaultValue="holdings">
                <div className="flex items-center justify-between">
                    <TabsList className="grid grid-cols-2 max-w-sm">
                        <TabsTrigger value="holdings">Holdings</TabsTrigger>
                        <TabsTrigger value="activity">Activity</TabsTrigger>
                    </TabsList>
                    <Button variant="secondary">Trade</Button>
                </div>
                <TabsContent value="holdings">
                    <InvestmentsHoldings />
                </TabsContent>
                <TabsContent value="activity">
                    <Card className="bg-background border-border mt-2">
                        <CardHeader>
                            <CardTitle>Activity</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-col items-center justify-center text-center text-muted-foreground p-8 space-y-4">
                                <Activity className="size-12" />
                                <p>No recent activity to display.</p>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}
