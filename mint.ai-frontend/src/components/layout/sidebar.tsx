'use client';

import { useApp } from '@/contexts/app-provider';
import { cn } from '@/lib/utils';
import { Bot, LineChart, LogOut, Settings, Wallet, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '../icons/logo';
import { Button } from '../ui/button';

const navItems = [
  { href: '/app', icon: Bot, label: 'AI Copilot' },
  { href: '/app/investments', icon: LineChart, label: 'My Investments' },
  { href: '/app/wallet', icon: Wallet, label: 'Wallet' },
  { href: '/app/settings', icon: Settings, label: 'Settings' },
];

export function Sidebar({ isOpen, setIsOpen }: { isOpen: boolean; setIsOpen: (isOpen: boolean) => void }) {
  const pathname = usePathname();
  const { user, logout } = useApp();

  return (
    <>
      {/* Overlay for mobile */}
      <div
        className={cn(
          'fixed inset-0 z-30 bg-black/50 transition-opacity duration-300 md:hidden',
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-0 left-0 z-40 h-full w-64 transform bg-card border-r border-border transition-transform duration-300 ease-in-out md:static md:z-auto md:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex h-full flex-col p-4">
          <div className="flex items-center justify-between mb-8">
            <Link href="/" className="flex items-center gap-2">
              <img src="https://55es74p0qv.ufs.sh/f/DLSrgoPikScAc11zRsaaq6b8IVcYTKZMWfplPSHOdx9vUkjh" className="size-8 text-primary" />
              <span className="text-xl font-bold font-headline text-foreground">Mint.ai</span>
            </Link>
            <button onClick={() => setIsOpen(false)} className="md:hidden text-muted-foreground hover:text-foreground">
              <X size={24} />
            </button>
          </div>

          <nav className="flex-grow">
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:bg-secondary hover:text-foreground',
                      pathname === item.href && 'bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground'
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto">
            <div className="border-t border-border pt-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="size-10 rounded-full bg-primary flex items-center justify-center font-bold text-primary-foreground">
                  {user?.email?.[0].toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground truncate">{user?.email}</p>
                  <p className="text-xs text-muted-foreground">Pro Member</p>
                </div>
              </div>
              <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground" onClick={logout}>
                <LogOut className="size-5" />
                <span>Log Out</span>
              </Button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
