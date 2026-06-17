'use client';

import { SpeechInput } from '@/components/ai-elements/speech-input';
import { useState } from 'react';

interface VoicePanelProps {
  onTranscript: (text: string) => void;
  onStateChange?: (state: 'idle' | 'listening') => void;
}

export function VoicePanel({ onTranscript }: VoicePanelProps) {
  const [transcript, setTranscript] = useState('');

  const handleTranscriptionChange = (text: string) => {
    setTranscript((prev) => prev + ' ' + text);
  };

  const handleSend = () => {
    if (transcript.trim()) {
      onTranscript(transcript.trim());
      setTranscript('');
    }
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-8 p-6">
      <div className="text-center">
        <h2 className="text-2xl font-semibold">Voice Mode</h2>
        <p className="text-muted-foreground mt-2">
          Click the microphone and speak. Chrome or Edge recommended.
        </p>
      </div>

      <SpeechInput onTranscriptionChange={handleTranscriptionChange} />

      {transcript && (
        <div className="w-full max-w-lg space-y-4">
          <div className="rounded-lg border p-4">
            <p className="text-muted-foreground text-sm font-medium">Transcript:</p>
            <p className="mt-1">{transcript}</p>
          </div>
          <button
            onClick={handleSend}
            className="bg-primary text-primary-foreground hover:bg-primary/90 w-full rounded-lg px-4 py-2"
          >
            Send to Chat
          </button>
        </div>
      )}
    </div>
  );
}
