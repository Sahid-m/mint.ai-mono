'use client';

import { useState } from 'react';
import { useApp } from "@/contexts/app-provider";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { useToast } from "@/hooks/use-toast";
import { RiskProfileSelector } from "../onboarding/risk-profile-selector";
import { ThemesSelector } from "../onboarding/themes-selector";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import type { RiskProfile, Theme } from "@/lib/types";
import { cn } from '@/lib/utils';
import { User, Lock, Bell } from 'lucide-react';
import { Switch } from '../ui/switch';
import { useRouter } from 'next/navigation';

type SettingsSection = 'profile' | 'security' | 'notifications';

const settingsNav = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'security', label: 'Security', icon: Lock },
  { id: 'notifications', label: 'Notifications', icon: Bell },
]

export function SettingsForm() {
    const { user, userPreferences, setUserPreferences } = useApp();
    const router = useRouter();
    const { toast } = useToast();
    const [activeSection, setActiveSection] = useState<SettingsSection>('profile');
    const [notificationPrefs, setNotificationPrefs] = useState({
        tradeExecutions: true,
        portfolioUpdates: true,
        priceAlerts: false,
        rebalanceNotifications: true,
    });

    const handleSave = () => {
        // In a real app, this would call an API to save settings.
        toast({
            title: "Preferences updated",
            description: "Mint.ai will use these in future suggestions.",
        });
    }

    if (!userPreferences) return null;

    const notificationItems = [
        { id: 'tradeExecutions', title: 'Trade Executions', description: 'Get notified when trades are executed' },
        { id: 'portfolioUpdates', title: 'Portfolio Updates', description: 'Daily summary of your portfolio performance' },
        { id: 'priceAlerts', title: 'Price Alerts', description: 'When market probabilities change significantly' },
        { id: 'rebalanceNotifications', title: 'Rebalance Notifications', description: 'When your portfolio is auto-rebalanced' },
    ];

    const renderSection = () => {
      switch (activeSection) {
        case 'profile':
          return (
            <Card className="bg-transparent border-0 shadow-none">
              <CardHeader>
                  <CardTitle>User Profile</CardTitle>
                  <CardDescription>Your personal information and investment preferences.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                   <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" value={user?.email || ''} readOnly disabled />
                  </div>
                   <div className="space-y-4">
                        <Label htmlFor="risk-profile">Risk Profile</Label>
                        <RiskProfileSelector 
                            selectedProfile={userPreferences.riskProfile}
                            onSelectProfile={(profile) => setUserPreferences({ ...userPreferences, riskProfile: profile as RiskProfile })}
                        />
                    </div>
                     <div className="space-y-4">
                        <Label htmlFor="themes">Investment Themes</Label>
                        <ThemesSelector
                            selectedThemes={userPreferences.themes}
                            onToggleTheme={(theme) => {
                                const newThemes = userPreferences.themes.includes(theme as Theme)
                                    ? userPreferences.themes.filter(t => t !== theme)
                                    : [...userPreferences.themes, theme as Theme];
                                setUserPreferences({ ...userPreferences, themes: newThemes });
                            }}
                        />
                    </div>
              </CardContent>
            </Card>
          );
        case 'security':
          return (
            <Card className="bg-transparent border-0 shadow-none">
              <CardHeader>
                <CardTitle>Security</CardTitle>
                <CardDescription>Manage your security settings.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Change Password</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="current-password">Current Password</Label>
                        <Input id="current-password" type="password" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="new-password">New Password</Label>
                        <Input id="new-password" type="password" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="repeat-password">Repeat New Password</Label>
                        <Input id="repeat-password" type="password" />
                    </div>
                    <Button>Update Password</Button>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          );
        case 'notifications':
          return (
            <Card className="bg-transparent border-0 shadow-none">
              <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
                <CardDescription>Choose what updates you receive.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {notificationItems.map(item => (
                   <Card key={item.id}>
                       <CardContent className="p-4 flex items-center justify-between">
                           <div>
                               <p className="font-medium">{item.title}</p>
                               <p className="text-sm text-muted-foreground">{item.description}</p>
                           </div>
                           <Switch
                             checked={notificationPrefs[item.id as keyof typeof notificationPrefs]}
                             onCheckedChange={(checked) => {
                                setNotificationPrefs(prev => ({ ...prev, [item.id]: checked }))
                             }}
                           />
                       </CardContent>
                   </Card>
                ))}
              </CardContent>
            </Card>
          );
        default:
          return (
             <Card className="bg-transparent border-0 shadow-none flex items-center justify-center min-h-[300px]">
                <CardContent className="text-center">
                    <p className="text-lg font-semibold text-muted-foreground">{activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}</p>
                    <p className="text-muted-foreground">This section is not yet available.</p>
                </CardContent>
            </Card>
          );
      }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-1">
                <nav className="flex flex-col space-y-1">
                    {settingsNav.map(item => (
                        <button
                            key={item.id}
                            onClick={() => setActiveSection(item.id as SettingsSection)}
                            className={cn(
                                "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:bg-secondary hover:text-foreground",
                                activeSection === item.id && "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground"
                            )}
                        >
                            <item.icon className="h-5 w-5" />
                            <span className="font-medium">{item.label}</span>
                        </button>
                    ))}
                </nav>
            </div>
            <div className="md:col-span-3">
                <Card className="bg-background border-border min-h-[500px]">
                    {renderSection()}
                </Card>
                 <div className="flex justify-end mt-8">
                    <Button onClick={handleSave} size="lg">Save Changes</Button>
                </div>
            </div>
        </div>
    )
}
