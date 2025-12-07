import { SettingsForm } from "@/components/settings/settings-form";

export default function SettingsPage() {
    return (
        <div className="space-y-8 max-w-6xl mx-auto">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold font-headline">Settings</h1>
                <p className="text-muted-foreground">Manage your account, preferences, and wallet settings.</p>
            </div>
            
            <SettingsForm />
        </div>
    )
}
