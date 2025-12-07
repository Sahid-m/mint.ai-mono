'use client';

import { useState, useRef, useEffect } from 'react';
import { Mic, Square, Loader2 } from 'lucide-react';
import { Button } from '../ui/button';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface VoiceRecorderProps {
  onTranscription: (text: string) => void;
  disabled?: boolean;
}

type RecordingStatus = 'idle' | 'recording' | 'transcribing';

// This is to make TypeScript happy, as SpeechRecognition is not yet a standard part of the DOM library.
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export function VoiceRecorder({ onTranscription, disabled }: VoiceRecorderProps) {
  const [status, setStatus] = useState<RecordingStatus>('idle');
  const recognitionRef = useRef<any | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      // You can disable the button or show a toast if the browser doesn't support it.
      console.warn("Speech Recognition not supported by this browser.");
      return;
    }
    
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setStatus('recording');
    };

    recognition.onend = () => {
      if (status !== 'transcribing') {
        setStatus('idle');
      }
    };
    
    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      toast({
        title: 'Voice Error',
        description: `Error: ${event.error}. Please try again.`,
        variant: 'destructive',
      });
      setStatus('idle');
    };

    recognition.onresult = (event: any) => {
        setStatus('transcribing');
        const transcript = event.results[0][0].transcript;
        onTranscription(transcript);
        // After transcription, submit the form if there's a handler for it
        const form = (event.target as HTMLElement).closest('form');
        if (form) {
            form.requestSubmit();
        }
        setStatus('idle');
    };
    
    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleToggleRecording = () => {
    if (!recognitionRef.current) {
        toast({
            title: 'Not Supported',
            description: 'Your browser does not support voice recognition.',
            variant: 'destructive',
          });
        return;
    }
    if (status === 'recording') {
        recognitionRef.current.stop();
    } else {
        try {
          recognitionRef.current.start();
        } catch(e) {
           toast({
            title: 'Voice Error',
            description: `Could not start voice recognition. Please check your microphone permissions.`,
            variant: 'destructive',
          });
        }
    }
  };


  const Icon = () => {
    switch (status) {
      case 'recording':
        return <Square className="size-5 text-red-400 fill-red-400" />;
      case 'transcribing':
        return <Loader2 className="size-5 animate-spin" />;
      default:
        return <Mic className="size-5" />;
    }
  };

  return (
    <Button
      type="button"
      size="icon"
      className={cn("rounded-full", status === 'recording' && 'bg-secondary')}
      onClick={handleToggleRecording}
      disabled={disabled || !recognitionRef.current}
      aria-label={status === 'recording' ? 'Stop recording' : 'Start recording'}
    >
      <Icon />
    </Button>
  );
}
