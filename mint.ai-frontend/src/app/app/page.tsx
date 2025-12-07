'use client';

import { ChatInput } from "@/components/chat/chat-input";
import { ChatMessages } from "@/components/chat/chat-messages";
import { VoiceInput } from '@/components/chat/voice-input';
import { Logo } from '@/components/icons/logo';
import { AIVoiceLoader } from '@/components/ui/ai-voice-loader';
import { useChat } from "@/hooks/use-chat";
import { AnimatePresence } from 'framer-motion';
import { useState } from 'react';

type InputMode = 'voice' | 'text';

export default function AICopilotPage() {
  const { messages, input, handleInputChange, handleSubmit, isLoading, setInput, isListening, isProcessing, startListening } = useChat();
  const [inputMode, setInputMode] = useState<InputMode>('text');

  const showChatHistory = messages.length > 0 || isLoading || isListening || isProcessing;

  const effectiveSubmit = (e?: React.FormEvent<HTMLFormElement>) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;
    handleSubmit(e!);
  }

  return (
    <div className="flex flex-col h-full min-h-[calc(100vh-8rem)] w-full max-w-4xl mx-auto justify-between">
      <AnimatePresence>
        {isProcessing && (
          <AIVoiceLoader
            status={'processing'}
          />
        )}
      </AnimatePresence>

      {!showChatHistory && (
        <div className="flex flex-col items-center justify-center flex-grow text-center">
          <Logo className="size-16 mb-4 text-primary/50 mx-auto" />
          <h2 className="text-xl font-semibold font-headline text-foreground">Welcome to Mint.ai</h2>
          <p className="text-muted-foreground">I'm your AI assistant for Polymarket.</p>
          <p className="mt-4 text-sm text-muted-foreground">You can start by saying something like: <br /> <em className="text-foreground/80">"Invest forty pounds with a Balanced profile in AI and Politics."</em></p>
        </div>
      )}

      {showChatHistory && (
        <div className="flex-grow overflow-y-auto">
          <ChatMessages messages={messages} isLoading={isLoading} />
        </div>
      )}

      <div className="w-full p-4 flex flex-col items-center mt-auto">
        <AnimatePresence>
          {isListening && (
            <AIVoiceLoader status="listening" />
          )}
        </AnimatePresence>

        {inputMode === 'voice' ? (
          <VoiceInput
            startListening={startListening}
            isListening={isListening}
            inputMode={inputMode}
            setInputMode={setInputMode}
          />
        ) : (
          <ChatInput
            input={input}
            handleInputChange={handleInputChange}
            handleSubmit={effectiveSubmit}
            setInput={setInput}
            isLoading={isLoading}
            inputMode={inputMode}
            setInputMode={setInputMode}
          />
        )}
      </div>
    </div>
  );
}
