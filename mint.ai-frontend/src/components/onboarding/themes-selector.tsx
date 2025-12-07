'use client';

import { cn } from "@/lib/utils";
import { ALL_THEMES, type Theme } from "@/lib/types";
import { Card, CardContent } from "../ui/card";
import { CheckCircle, Globe, Trophy, Bitcoin, Briefcase, Leaf, Newspaper } from "lucide-react";
import React from "react";

interface ThemesSelectorProps {
    selectedThemes: Theme[];
    onToggleTheme: (theme: Theme) => void;
}

const iconMap: { [key in Theme]: React.ReactNode } = {
    'Politics': <Globe className="size-8" />,
    'Sports': <Trophy className="size-8" />,
    'Crypto': <Bitcoin className="size-8" />,
    'Business': <Briefcase className="size-8" />,
    'Climate/ESG': <Leaf className="size-8" />,
    'News & Events': <Newspaper className="size-8" />,
};

export function ThemesSelector({ selectedThemes, onToggleTheme }: ThemesSelectorProps) {
    return (
        <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold font-headline mb-2">What themes interest you?</h1>
            <p className="text-muted-foreground mb-12">Select one or more categories. Mint.ai will prioritize these markets when building your portfolio.</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                {ALL_THEMES.map((theme) => {
                    const isSelected = selectedThemes.includes(theme);
                    return (
                        <Card
                            key={theme}
                            onClick={() => onToggleTheme(theme)}
                            className={cn(
                                "bg-white border-2 cursor-pointer transition-all duration-200 relative group shadow-sm",
                                isSelected ? "border-primary/80 ring-2 ring-primary/20" : "border-gray-200/80 hover:border-gray-300 hover:shadow-md"
                            )}
                        >
                            <CardContent className="flex flex-col items-center justify-center p-6 gap-4 text-center">
                                <div className={cn("text-primary transition-colors", isSelected && "text-primary")}>
                                  {iconMap[theme]}
                                </div>
                                <p className="font-semibold text-foreground text-base">{theme}</p>
                            </CardContent>
                            <div className={cn(
                                "absolute top-3 right-3 h-5 w-5 rounded-full border-2 bg-white flex items-center justify-center transition-all duration-200",
                                isSelected ? "border-primary bg-primary" : "border-gray-300"
                            )}>
                                <CheckCircle className={cn(
                                    "size-5 text-white transition-all duration-200 scale-75 opacity-0",
                                    isSelected && "scale-100 opacity-100"
                                )} />
                            </div>
                        </Card>
                    )
                })}
            </div>
            <p className="text-muted-foreground mt-8 text-sm">
                {selectedThemes.length} theme{selectedThemes.length !== 1 && 's'} selected
            </p>
        </div>
    )
}
