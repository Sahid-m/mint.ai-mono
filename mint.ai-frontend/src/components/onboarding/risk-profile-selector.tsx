'use client';

import { cn } from "@/lib/utils";
import { RISK_PROFILES, type RiskProfile } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { TrendingUp, Shield, BarChart, Zap } from "lucide-react";

interface RiskProfileSelectorProps {
    selectedProfile: RiskProfile;
    onSelectProfile: (profile: RiskProfile) => void;
}

const iconMap = {
    Conservative: <Shield className="size-6 text-primary" />,
    Balanced: <BarChart className="size-6 text-primary" />,
    Adventurous: <Zap className="size-6 text-primary" />,
}

export function RiskProfileSelector({ selectedProfile, onSelectProfile }: RiskProfileSelectorProps) {
    return (
        <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold font-headline mb-2">How do you feel about risk?</h1>
            <p className="text-muted-foreground mb-12 max-w-3xl mx-auto text-base">
                On Polymarket, prices go from $0–$1. A price of $0.70 is a 70% chance of winning. Higher
                <br />
                probability means safer but smaller returns; lower probability is riskier with higher upside.
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
                {RISK_PROFILES.map((profile) => {
                    const isSelected = selectedProfile === profile.name;
                    return (
                        <Card
                            key={profile.name}
                            onClick={() => onSelectProfile(profile.name)}
                            className={cn(
                                "bg-white border-2 text-left cursor-pointer transition-all duration-300 flex flex-col h-full group shadow-sm",
                                isSelected ? "border-primary/80 ring-2 ring-primary/20" : "border-gray-200/80 hover:border-gray-300 hover:shadow-md"
                            )}
                        >
                            <CardHeader className="pb-4">
                                <div className="flex justify-between items-start">
                                    <div className="flex items-center justify-center size-12 rounded-lg bg-primary/10 border-2 border-primary/20">
                                     {iconMap[profile.name as keyof typeof iconMap]}
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="flex flex-col flex-grow p-6 pt-0">
                                <CardTitle className="font-headline text-xl mb-2">{profile.name}</CardTitle>
                                <CardDescription className="mb-4 flex-grow text-gray-600">{profile.description}</CardDescription>
                                
                                <div className="space-y-3 mt-auto text-sm">
                                    <div className="text-gray-500">
                                        <span className="font-semibold text-gray-700">Focus:</span> {profile.supportingLine}
                                    </div>
                                    <div className="text-gray-500">
                                        <span className="font-semibold text-gray-700">Probability:</span> {profile.probability}
                                    </div>
                                    <div className="text-gray-500">
                                        <span className="font-semibold text-gray-700">Potential ROI:</span> {profile.roi}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )
                })}
            </div>
        </div>
    )
}
