'use client';

import { Keyboard, Mic, Send } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

interface ChatInputProps {
  input: string;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement> | { target: { value: string } }) => void;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  setInput: (value: string) => void;
  isLoading: boolean;
  inputMode: 'voice' | 'text';
  setInputMode: (mode: 'voice' | 'text') => void;
}

export function ChatInput({ input, handleInputChange, handleSubmit, isLoading, inputMode, setInputMode }: ChatInputProps) {

  return (
      <form onSubmit={handleSubmit} className="relative">
        <Input
          value={input}
          onChange={handleInputChange}
          placeholder="Ask Mint.ai anything, or use the mic to speak..."
          className="w-full pr-24 h-12 rounded-full bg-background border-2 focus-visible:ring-primary/50"
          disabled={isLoading}
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setInputMode('voice')}
              className="text-muted-foreground hover:text-foreground rounded-full"
            >
              <Mic />
            </Button>
            <Button type="submit" size="icon" className="rounded-full" disabled={isLoading || !input.trim()}>
                <Send className="h-5 w-5" />
            </Button>
        </div>
      </form>
  );
}
