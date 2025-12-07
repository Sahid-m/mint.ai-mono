"use client";

import type { Message } from "@/lib/types";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { useToast } from "./use-toast";

// This is to make TypeScript happy, as these properties are not yet a standard part of the DOM library.
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const { toast } = useToast();
  const recognitionRef = useRef<any | null>(null);
  const isVoiceInputRef = useRef(false);

  // Function to speak text using browser's native TTS
  const speak = (text: string) => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1;
      utterance.pitch = 1;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSubmit = useCallback(
    async (text?: string) => {
      const currentInput = text || input;
      if (!currentInput.trim()) return;

      const wasVoiceInput = isVoiceInputRef.current;

      setIsLoading(true);
      if (wasVoiceInput) {
        setIsProcessing(true);
      }

      const userMessage: Message = {
        id: Date.now().toString(),
        role: "user",
        content: currentInput,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [...prev, userMessage]);
      setInput("");

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: currentInput,
            conversationHistory: messages,
          }),
        });

        if (!response.ok) throw new Error(`Server error: ${response.status}`);

        const { reply } = await response.json();

        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: reply,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        };
        setMessages((prev) => [...prev, assistantMessage]);

        if (wasVoiceInput) {
          speak(reply);
        }
      } catch (error: any) {
        console.error("Failed to fetch chat response:", error);
        toast({
          title: "Error",
          description:
            error.message || "Failed to get a response. Please try again.",
          variant: "destructive",
        });
        // Rollback the user message if the API call failed
        setMessages((prev) => prev.filter((m) => m.id !== userMessage.id));
      } finally {
        setIsLoading(false);
        setIsProcessing(false);
        isVoiceInputRef.current = false;
      }
    },
    [input, messages, toast]
  );

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({
        title: "Voice Recognition Not Supported",
        description: "Your browser does not support voice recognition.",
        variant: "destructive",
      });
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false; // We only want the final result
    recognition.lang = "en-US";

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onend = () => {
      setIsListening(false);
      setIsProcessing(false);
    };

    recognition.onerror = (event: any) => {
      if (event.error !== "no-speech" && event.error !== "aborted") {
        console.error("Speech recognition error:", event.error);
        toast({
          title: "Voice Error",
          description: `Error: ${event.error}. Please try again.`,
          variant: "destructive",
        });
      }
      setIsListening(false);
    };

    recognition.onresult = (event: any) => {
      let transcript = Array.from(event.results)
        .map((result: any) => result[0])
        .map((result) => result.transcript)
        .join("");

      const lastResult = event.results[event.results.length - 1];
      if (lastResult.isFinal) {
        transcript = transcript.replace(/\bpounds?\b/gi, "£");
        isVoiceInputRef.current = true;
        handleSubmit(transcript);
      }
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [toast, handleSubmit]);

  const startListening = () => {
    if (!recognitionRef.current) return;

    try {
      if (isListening) return; // IMPORTANT
      recognitionRef.current.start();
    } catch (err) {
      console.log("Speech start error:", err);
    }
  };
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement> | { target: { value: string } }
  ) => {
    isVoiceInputRef.current = false;
    setInput(e.target.value);
  };

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    isVoiceInputRef.current = false;
    handleSubmit();
  };

  return {
    messages,
    input,
    handleInputChange,
    handleSubmit: handleFormSubmit,
    isLoading,
    setInput,
    setMessages,
    isListening,
    isProcessing,
    startListening,
  };
}
