'use client';

import { UserPreferences, RISK_PROFILES } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";

interface OnboardingSummaryProps {
    preferences: UserPreferences;
}

export function OnboardingSummary({ preferences }: OnboardingSummaryProps) {
  const riskProfileDetails = RISK_PROFILES.find(p => p.name === preferences.riskProfile);

  return (
    <div className="text-center">
      <h1 className="text-3xl md:text-4xl font-bold font-headline mb-2">You’re all set.</h1>
      <p className="text-muted-foreground mb-12">Here's a summary of your new preferences.</p>
      
      <Card className="bg-white/5 backdrop-blur-lg border border-white/10 text-left">
          <CardHeader>
              <CardTitle className="font-headline">Your Investment Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
              <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-2">Risk Profile</h3>
                  <div className="flex items-baseline gap-2">
                    <p className="text-lg font-semibold text-foreground">{preferences.riskProfile}</p>
                    <p className="text-sm text-muted-foreground">({riskProfileDetails?.probability} markets)</p>
                  </div>
              </div>
              <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-2">Themes</h3>
                  <div className="flex flex-wrap gap-2">
                      {preferences.themes.length > 0 ? preferences.themes.map(theme => (
                          <Badge key={theme} variant="secondary" className="text-sm">
                              {theme}
                          </Badge>
                      )) : (
                        <p className="text-muted-foreground text-sm">No specific themes selected.</p>
                      )}
                  </div>
              </div>
          </CardContent>
      </Card>
    </div>
  )
}
