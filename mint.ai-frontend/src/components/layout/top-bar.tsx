'use client';

import { Menu } from 'lucide-react';
import { Button } from '../ui/button';
import { usePathname } from 'next/navigation';

export function TopBar({ onMenuClick }: { onMenuClick: () => void }) {
  const pathname = usePathname();
  const getTitle = () => {
    if (pathname.includes('/investments')) return 'My Investments';
    if (pathname.includes('/settings')) return 'Settings';
    if (pathname.includes('/wallet')) return 'Wallet';
    return 'AI Copilot';
  };
  
  return (
    <header className="flex h-16 items-center justify-between border-b border-border px-4 md:hidden sticky top-0 bg-background/80 backdrop-blur-lg z-20">
      <Button variant="ghost" size="icon" onClick={onMenuClick}>
        <Menu className="h-6 w-6" />
      </Button>
      <h1 className="text-lg font-semibold font-headline">{getTitle()}</h1>
      <div className="w-10"></div>
    </header>
  );
}
