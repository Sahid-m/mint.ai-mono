'use client';

import { Logo } from '@/components/icons/logo';
import { Button } from '@/components/ui/button';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, BarChart, Globe, Zap } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';

const Section = ({
  children,
  className,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.3 });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 75 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 75 }}
      transition={{ duration: 0.9, ease: [0.17, 0.55, 0.55, 1] }}
      className={className}
      {...props}
    >
      {children}
    </motion.section>
  );
};

const CustomBullet = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-4 shrink-0 mt-1.5 text-primary">
    <circle cx="6" cy="9" r="1" fill="currentColor" />
    <circle cx="8" cy="7" r="1" fill="currentColor" />
    <circle cx="8" cy="11" r="1" fill="currentColor" />
    <circle cx="10" cy="5" r="1" fill="currentColor" />
    <circle cx="10" cy="9" r="1" fill="currentColor" />
    <circle cx="10" cy="13" r="1" fill="currentColor" />
    <circle cx="12" cy="7" r="1" fill="currentColor" />
    <circle cx="12" cy="11" r="1" fill="currentColor" />
    <circle cx="14" cy="9" r="1" fill="currentColor" />
    <circle cx="12" cy="15" r="1" fill="currentColor" />
    <circle cx="14" cy="13" r="1" fill="currentColor" />
    <circle cx="14" cy="5" r="1" fill="currentColor" />
    <circle cx="16" cy="7" r="1" fill="currentColor" />
    <circle cx="16" cy="11" r="1" fill="currentColor" />
    <circle cx="18" cy="9" r="1" fill="currentColor" />
  </svg>
);


export default function Home() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const problemCards = [
    { title: "Thousands of Markets Daily", description: "Impossible for humans to monitor every new opportunity." },
    { title: "Diverse Categories", description: "Requires domain knowledge across many fields." },
    { title: "Decision Fatigue", description: "Leads to emotional trades and missed opportunities." }
  ];

  return (
    <div className="flex flex-col min-h-screen text-[#0B0B0B] scroll-snap-y-mandatory overflow-y-scroll h-screen">
      {/* Header */}
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between z-10 fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <img src="https://55es74p0qv.ufs.sh/f/DLSrgoPikScAc11zRsaaq6b8IVcYTKZMWfplPSHOdx9vUkjh" className="size-8 text-primary" ></img>
          <h1 className="text-xl font-bold font-headline text-[#0B0B0B]">Mint.ai</h1>
        </div>
        <nav className="flex items-center gap-2">
          <Button asChild variant="ghost" className="text-black hover:bg-gray-100">
            <Link href="/auth?mode=signin">Sign in</Link>
          </Button>
          <Button asChild variant="outline" className="border-primary/50 text-primary hover:bg-primary/5 hover:text-primary">
            <Link href="/auth?mode=signup">Register</Link>
          </Button>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {/* Page 1 - Hero */}
        <div className="h-screen w-full flex items-center justify-center bg-white scroll-snap-start">
          <Section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-7xl font-semibold font-headline tracking-tight text-[#0B0B0B] leading-tight max-w-4xl mx-auto">
              Invest in prediction markets with {' '}
              <span className="relative inline-block">
                <span className="relative z-10">confidence</span>
                <span className="absolute inset-x-0 bottom-1.5 h-3 bg-primary/20 z-0"></span>
              </span> and intelligent automation.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Our AI invests according to your risk appetite, your chosen sectors, and the amount you want to commit, so you can participate without expertise.
            </p>
            <div className="mt-10 flex justify-center">
              <Button asChild size="lg" className="h-12 text-base bg-primary text-primary-foreground hover:bg-primary/90 group">
                <Link href="/auth?mode=signup">
                  Register <ArrowRight className="size-4 ml-2 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </Section>
        </div>

        {/* Page 2 - Problem */}
        <div className="h-screen w-full flex items-center justify-center bg-[#F7F7F7] scroll-snap-start">
          <Section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-5xl md:text-7xl font-semibold font-headline tracking-tight text-[#0B0B0B] leading-tight">
                Prediction markets have too much {' '}
                <span className="relative inline-block">
                  <span className="relative z-10">choice</span>
                  <span className="absolute inset-x-0 bottom-1.5 h-3 bg-primary/20 z-0"></span>
                </span>.
              </h2>
              <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                Prediction markets list thousands of markets across politics, crypto, AI progress, sports, global events, finance, and more. Humans cannot track everything and miss profitable opportunities.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {problemCards.map((card, index) => (
                <div key={index} className="bg-white rounded-lg p-6 border border-gray-200/80 shadow-sm text-left">
                  <h3 className="font-semibold text-lg">{card.title}</h3>
                  <p className="text-gray-500 mt-2">{card.description}</p>
                </div>
              ))}
            </div>
          </Section>
        </div>

        {/* Page 3 - Solution */}
        <div className="h-screen w-full flex items-center justify-center bg-white scroll-snap-start">
          <Section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-5xl md:text-7xl font-semibold font-headline tracking-tight text-[#0B0B0B] leading-tight">
                We help you make the {' '}
                <span className="relative inline-block">
                  <span className="relative z-10">right</span>
                  <span className="absolute inset-x-0 bottom-1.5 h-3 bg-primary/20 z-0"></span>
                </span> decisions automatically.
              </h2>
              <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                Our AI invests your money using your risk level, chosen sectors, and real probability models. It works like an index fund for prediction markets, selecting the strongest opportunities for you.
              </p>
            </div>
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <div className="flex flex-col items-start text-left p-6 bg-gray-50/80 rounded-lg border border-gray-200/50">
                <div className="flex items-center justify-center size-12 rounded-full bg-primary/10 border-2 border-primary/20 mb-4">
                  <Zap className="size-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold font-headline">Risk Profiles Based on Probability</h3>
                <ul className="mt-2 text-gray-600 space-y-2">
                  <li className="flex items-start gap-2">
                    <CustomBullet />
                    <span>Conservative (above 80 percent outcomes)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CustomBullet />
                    <span>Balanced (60 to 80 percent outcomes)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CustomBullet />
                    <span>Adventurous (40 to 60 percent outcomes)</span>
                  </li>
                </ul>
              </div>
              <div className="flex flex-col items-start text-left p-6 bg-gray-50/80 rounded-lg border border-gray-200/50">
                <div className="flex items-center justify-center size-12 rounded-full bg-primary/10 border-2 border-primary/20 mb-4">
                  <Globe className="size-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold font-headline">Choose Your Sectors</h3>
                <ul className="mt-2 text-gray-600 space-y-2 columns-2 gap-x-6">
                  <li className="flex items-start gap-2 break-inside-avoid">
                    <CustomBullet />
                    <span>Politics</span>
                  </li>
                  <li className="flex items-start gap-2 break-inside-avoid">
                    <CustomBullet />
                    <span>Crypto</span>
                  </li>
                  <li className="flex items-start gap-2 break-inside-avoid">
                    <CustomBullet />
                    <span>AI</span>
                  </li>
                  <li className="flex items-start gap-2 break-inside-avoid">
                    <CustomBullet />
                    <span>Sports</span>
                  </li>
                  <li className="flex items-start gap-2 break-inside-avoid">
                    <CustomBullet />
                    <span>Global events</span>
                  </li>
                  <li className="flex items-start gap-2 break-inside-avoid">
                    <CustomBullet />
                    <span>and more...</span>
                  </li>
                </ul>
              </div>
              <div className="flex flex-col items-start text-left p-6 bg-gray-50/80 rounded-lg border border-gray-200/50">
                <div className="flex items-center justify-center size-12 rounded-full bg-primary/10 border-2 border-primary/20 mb-4">
                  <BarChart className="size-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold font-headline">Automatic Multi Market Investing</h3>
                <div className="mt-2 text-gray-600 space-y-3">
                  <p>Say: <em className="font-medium text-gray-800">Invest forty pounds with a Balanced profile in AI and Politics.</em></p>
                  <div className="flex items-start gap-2">
                    <span>AI spreads your money across multiple markets that match your preferences and risk level.</span>
                  </div>
                </div>
              </div>
            </div>
          </Section>
        </div>

        {/* Page 4 - Final CTA */}
        <div className="h-screen w-full flex items-center justify-center bg-primary/5 scroll-snap-start">
          <Section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-5xl md:text-7xl font-semibold font-headline tracking-tight text-[#0B0B0B] leading-tight">
                Ready to invest {' '}
                <span className="relative inline-block">
                  <span className="relative z-10">smarter</span>
                  <span className="absolute inset-x-0 bottom-1.5 h-3 bg-primary/20 z-0"></span>
                </span>, not {' '}
                <span className="relative inline-block">
                  <span className="relative z-10">harder</span>
                  <span className="absolute inset-x-0 bottom-1.5 h-3 bg-primary/20 z-0"></span>
                </span>?
              </h2>
              <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                Experience a safer, AI powered way to participate in prediction markets.
              </p>
              <div className="mt-10 flex justify-center">
                <Button asChild size="lg" className="h-14 px-10 text-lg bg-primary text-primary-foreground hover:bg-primary/90 group">
                  <Link href="/auth?mode=signup">
                    Register <ArrowRight className="size-5 ml-2 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </div>
            </div>
          </Section>
        </div>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-gray-500 border-t border-gray-200/80 fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md">
        <div className="flex justify-center space-x-6">
          <Link href="#" className="hover:text-primary text-sm">About</Link>
          <Link href="#" className="hover:text-primary text-sm">Terms</Link>
          <Link href="#" className="hover:text-primary text-sm">Privacy</Link>
        </div>
        <p className="mt-4 text-xs">&copy; {year} Mint.ai. All rights reserved.</p>
      </footer>
    </div>
  );
}
