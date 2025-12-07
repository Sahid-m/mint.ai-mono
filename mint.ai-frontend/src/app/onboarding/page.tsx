'use client';

import { Logo } from '@/components/icons/logo';
import { RiskProfileSelector } from '@/components/onboarding/risk-profile-selector';
import { ThemesSelector } from '@/components/onboarding/themes-selector';
import { Button } from '@/components/ui/button';
import { useApp } from '@/contexts/app-provider';
import { useToast } from '@/hooks/use-toast';
import type { RiskProfile, Theme, UserPreferences } from '@/lib/types';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const steps = ['risk', 'themes'];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const { setUserPreferences: setGlobalUserPreferences, user } = useApp();
  const router = useRouter();
  const { toast } = useToast();

  const [preferences, setPreferences] = useState<UserPreferences>({
    riskProfile: 'Balanced',
    themes: [],
  });

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSelectProfile = (profile: RiskProfile) => {
    setPreferences({ ...preferences, riskProfile: profile });
    handleNext();
  };

  const handleToggleTheme = (theme: Theme) => {
    const newThemes = preferences.themes.includes(theme)
      ? preferences.themes.filter(t => t !== theme)
      : [...preferences.themes, theme];
    setPreferences({ ...preferences, themes: newThemes });
  };

  const handleFinish = async () => {
    setIsLoading(true);
    try {
      setGlobalUserPreferences(preferences);
      toast({
        title: "Setup Complete!",
        description: "Welcome to Mint.ai. Let's get started."
      });
      router.push('/app');
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: "Could not complete onboarding. Please try again.",
        variant: "destructive"
      });
      setIsLoading(false);
    }
  }

  const renderStep = () => {
    switch (steps[currentStep]) {
      case 'risk':
        return <RiskProfileSelector selectedProfile={preferences.riskProfile} onSelectProfile={handleSelectProfile} />;
      case 'themes':
        return (
          <>
            <ThemesSelector selectedThemes={preferences.themes} onToggleTheme={handleToggleTheme} />
            <div className="flex justify-between items-center mt-16 max-w-4xl mx-auto w-full">
              <Button variant="ghost" onClick={handleBack} disabled={isLoading}>
                <ArrowLeft className='mr-2' /> Back
              </Button>
              <Button onClick={handleFinish} disabled={isLoading} size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Complete Setup'}
                {!isLoading && <ArrowRight className='ml-2' />}
              </Button>
            </div>
          </>
        );
      default:
        return null;
    }
  };

  const currentStepName = () => {
    switch (steps[currentStep]) {
      case 'risk': return 'Risk Profile';
      case 'themes': return 'Investment Themes';
      default: return '';
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <header className="absolute top-0 left-0 right-0 px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-foreground hover:text-muted-foreground transition-colors">
          <img src="https://55es74p0qv.ufs.sh/f/DLSrgoPikScAc11zRsaaq6b8IVcYTKZMWfplPSHOdx9vUkjh" className="size-6 text-primary" />
          <span className="font-headline text-lg font-semibold">Mint.ai</span>
        </Link>
      </header>

      <div className="w-full max-w-5xl mt-20">
        <div className='flex justify-between items-center mb-4 max-w-4xl mx-auto'>
          <p className='text-sm font-medium'>Step {currentStep + 1} of {steps.length}</p>
          <p className='text-sm text-muted-foreground'>{currentStepName()}</p>
        </div>
        <div className="relative h-1 w-full bg-secondary rounded-full mb-12 max-w-4xl mx-auto">
          <motion.div
            className="absolute top-0 left-0 h-full bg-primary rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: `${((currentStep) / (steps.length - 1)) * 100}%` }}
            transition={{ ease: "easeInOut", duration: 0.5 }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
