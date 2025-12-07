'use client';

import { Message } from "@/lib/types";
import { MessageBubble } from "./message-bubble";
import { useEffect, useRef } from "react";
import { Loader2 } from "lucide-react";
import { ScrollArea } from "../ui/scroll-area";
import { Logo } from "../icons/logo";

interface ChatMessagesProps {
  messages: Message[];
  isLoading: boolean;
}

export function ChatMessages({ messages, isLoading }: ChatMessagesProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (viewportRef.current) {
        viewportRef.current.scrollTop = viewportRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  return (
    <ScrollArea className="flex-grow p-4 md:p-6" ref={scrollAreaRef} viewportRef={viewportRef}>
      <div className="space-y-6">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        {isLoading && messages[messages.length - 1]?.role === 'user' && (
          <div className="flex items-start space-x-3">
            <div className="p-2 rounded-full bg-primary flex items-center justify-center">
              <Logo className="size-5 text-primary-foreground animate-pulse" />
            </div>
            <div className="flex items-center space-x-2 pt-2">
                <Loader2 className="size-4 animate-spin text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Mint.ai is thinking...</span>
            </div>
          </div>
        )}
      </div>
    </ScrollArea>
  );
}
