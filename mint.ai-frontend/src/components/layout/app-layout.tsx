'use client';

import React, { useState, useEffect } from 'react';
import { Sidebar } from './sidebar';
import { TopBar } from './top-bar';
import { useApp } from '@/contexts/app-provider';
import { useRouter } from 'next/navigation';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { isAuthenticated } = useApp();
  const router = useRouter();

  useEffect(() => {
    // In a real app with server-side auth, this check would be more robust.
    // For this stub, we rely on the client-side context state.
    const isAuthInStorage = localStorage.getItem('isAuthenticated') === 'true';
    if (!isAuthInStorage) {
      router.replace('/auth');
    }
  }, [isAuthenticated, router]);
  
  // Render nothing or a loading spinner while checking auth
  if (!isAuthenticated && typeof window !== 'undefined' && !(localStorage.getItem('isAuthenticated') === 'true')) {
    return null;
  }

  return (
    <div className="flex h-screen bg-secondary">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopBar onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}
