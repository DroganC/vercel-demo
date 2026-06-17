'use client';

import { Conversation } from '@/components/ai-elements/conversation';
import { Message, MessageResponse } from '@/components/ai-elements/message';
import { PromptInput, PromptInputSubmit } from '@/components/ai-elements/prompt-input';
import { type UIMessage } from 'ai';

interface ChatPanelProps {
  messages: UIMessage[];
  status: 'submitted' | 'streaming' | 'ready' | 'error';
  onSend: (text: string) => void;
  suggestions: string[];
}

export function ChatPanel({ messages, status, onSend, suggestions }: ChatPanelProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-hidden">
        <Conversation className="h-full">
          {messages.length === 0 ? (
            <div className="flex h-full items-center justify-center">
              <div className="max-w-lg space-y-4 text-center">
                <h2 className="text-2xl font-semibold">Vercel AI Elements Demo</h2>
                <p className="text-muted-foreground">
                  Try asking a question, requesting code, or using the microphone.
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      onClick={() => onSend(s)}
                      className="hover:bg-accent rounded-full border px-4 py-1.5 text-sm transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            messages.map((message) => {
              const textContent = message.parts
                .filter((p: any) => p.type === 'text')
                .map((p: any) => p.text)
                .join('');
              return (
                <Message key={message.id} from={message.role}>
                  <MessageResponse>{textContent}</MessageResponse>
                </Message>
              );
            })
          )}
        </Conversation>
      </div>
      <div className="shrink-0 border-t p-4">
        <PromptInput
          onSubmit={({ text }) => {
            if (text.trim()) onSend(text);
          }}
        >
          <PromptInputSubmit status={status} />
        </PromptInput>
      </div>
    </div>
  );
}
