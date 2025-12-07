'use client';

import * as React from "react";
import { motion } from "framer-motion";

interface AIVoiceLoaderProps {
  status: 'listening' | 'processing';
  transcript?: string;
}

export const AIVoiceLoader: React.FC<AIVoiceLoaderProps> = ({ status, transcript }) => {
  const text = status === 'listening' ? 'Listening' : 'Mint.ai is thinking';
  const letters = text.split("");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/80 backdrop-blur-xl"
    >
      <div className="relative flex items-center justify-center font-sans select-none size-48">
        <div className="absolute inset-0 rounded-full animate-loaderCircle"></div>
        {status === 'listening' ? (
             <div className="size-24 bg-primary rounded-full animate-pulse"></div>
        ) : (
             letters.map((letter, index) => (
                <span
                    key={index}
                    className="inline-block text-foreground text-sm opacity-60 animate-loaderLetter"
                    style={{ animationDelay: `${index * 0.1}s` }}
                >
                    {letter}
                </span>
             ))
        )}
      </div>
      
      {transcript && (
        <p className="text-2xl mt-8 text-center max-w-2xl text-foreground font-medium p-4">
            {transcript}
        </p>
      )}

      <style jsx>{`
        @keyframes loaderCircle {
          0% {
            transform: rotate(90deg);
            box-shadow:
              0 6px 12px 0 hsl(var(--primary) / 0.6) inset,
              0 12px 18px 0 hsl(var(--accent) / 0.5) inset,
              0 36px 36px 0 hsl(var(--primary) / 0.3) inset,
              0 0 3px 1.2px hsl(var(--accent) / 0.3),
              0 0 6px 1.8px hsl(var(--primary) / 0.2);
          }
          50% {
            transform: rotate(270deg);
            box-shadow:
              0 6px 12px 0 hsl(var(--primary) / 0.7) inset,
              0 12px 6px 0 hsl(var(--accent) / 0.6) inset,
              0 24px 36px 0 hsl(var(--primary) / 0.4) inset,
              0 0 3px 1.2px hsl(var(--accent) / 0.3),
              0 0 6px 1.8px hsl(var(--primary) / 0.2);
          }
          100% {
            transform: rotate(450deg);
            box-shadow:
              0 6px 12px 0 hsl(var(--primary) / 0.6) inset,
              0 12px 18px 0 hsl(var(--accent) / 0.5) inset,
              0 36px 36px 0 hsl(var(--primary) / 0.3) inset,
              0 0 3px 1.2px hsl(var(--accent) / 0.3),
              0 0 6px 1.8px hsl(var(--primary) / 0.2);
          }
        }

        @keyframes loaderLetter {
          0%, 100% {
            opacity: 0.4;
            transform: translateY(0);
          }
          20% {
            opacity: 1;
            transform: scale(1.15);
          }
          40% {
            opacity: 0.7;
            transform: translateY(0);
          }
        }

        .animate-loaderCircle {
          animation: loaderCircle 5s linear infinite;
        }

        .animate-loaderLetter {
          animation: loaderLetter 3s infinite;
        }
      `}</style>
    </motion.div>
  );
};
