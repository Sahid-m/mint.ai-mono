'use client';

import { Keyboard, Mic } from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';

interface VoiceInputProps {
  startListening: () => void;
  isListening: boolean;
  inputMode: 'voice' | 'text';
  setInputMode: (mode: 'voice' | 'text') => void;
}

export function VoiceInput({ startListening, isListening, setInputMode }: VoiceInputProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full py-4">
      <Button
        type="button"
        size="icon"
        className={cn(
            "rounded-full h-20 w-20 bg-primary/20 text-primary hover:bg-primary/30 transition-all duration-300",
            isListening && "scale-110 bg-primary/30 animate-pulse"
        )}
        onClick={startListening}
        aria-label="Start recording"
        disabled={isListening}
      >
        <Mic className="size-10" />
      </Button>
       <p className="text-sm text-muted-foreground mt-4">
        {isListening ? "Listening..." : "Tap the mic to speak"}
      </p>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => setInputMode('text')}
        className="text-muted-foreground hover:text-foreground mt-2"
      >
        <Keyboard className="mr-2 size-4" />
        Switch to Text
      </Button>
    </div>
  );
}
