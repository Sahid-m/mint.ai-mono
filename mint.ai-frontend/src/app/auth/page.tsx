'use client';

import { AuthForm } from '@/components/auth/auth-form';
import { Logo } from '@/components/icons/logo';
import Link from 'next/link';
import { Suspense, useEffect, useState } from 'react';

function AuthContent() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
      <header className="absolute top-0 left-0 right-0 px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-foreground hover:text-muted-foreground transition-colors">
          <img src="https://55es74p0qv.ufs.sh/f/DLSrgoPikScAc11zRsaaq6b8IVcYTKZMWfplPSHOdx9vUkjh" className="size-6 text-primary" />
          <span className="font-headline text-lg font-semibold">Mint.ai</span>
        </Link>
      </header>

      <AuthForm />

      <footer className="absolute bottom-4 text-center">
        <p className="text-xs text-muted-foreground">&copy; {year} Mint.ai. All rights reserved.</p>
      </footer>
    </div>
  );
}


export default function AuthPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AuthContent />
    </Suspense>
  )
}
