'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ModelSelect } from '@/components/model-select';
import { PersonaWrapper } from '@/components/persona-wrapper';
import { ChatPanel } from '@/components/chat-panel';
import { CodePanel } from '@/components/code-panel';
import { VoicePanel } from '@/components/voice-panel';

type PersonaState = 'idle' | 'listening' | 'thinking' | 'speaking';
type ModelId = 'gpt-4o' | 'claude-sonnet';
type TabValue = 'chat' | 'code' | 'voice';

const SUGGESTIONS = [
  'What is Vercel AI SDK?',
  'Write a React counter component',
  'Explain TypeScript generics',
];

export default function Home() {
  const [modelId, setModelId] = useState<ModelId>('gpt-4o');
  const [personaState, setPersonaState] = useState<PersonaState>('idle');
  const [activeTab, setActiveTab] = useState<TabValue>('chat');
  const modelIdRef = useRef(modelId);

  useEffect(() => {
    modelIdRef.current = modelId;
  }, [modelId]);

  const { messages, status, sendMessage } = useChat({
    transport: new DefaultChatTransport({
      api: '/api/chat',
      prepareSendMessagesRequest: ({ body }) => ({
        body: { ...body, modelId: modelIdRef.current },
      }),
    }),
    onFinish: () => setPersonaState('idle'),
  });

  const handleSend = useCallback(
    (text: string) => {
      setPersonaState('thinking');
      sendMessage({ text });
    },
    [sendMessage],
  );

  const handleTranscript = useCallback(
    (text: string) => {
      setActiveTab('chat');
      handleSend(text);
    },
    [handleSend],
  );

  const handleTabChange = useCallback((value: string) => {
    setActiveTab(value as TabValue);
  }, []);

  const handleModelChange = useCallback((value: string) => {
    setModelId(value as ModelId);
  }, []);

  return (
    <TooltipProvider>
      <div className="flex h-screen flex-col">
        <header className="flex shrink-0 items-center justify-between border-b px-6 py-3">
          <div className="flex items-center gap-3">
            <h1 className="text-lg font-semibold">Vercel AI Elements</h1>
            <span className="bg-primary/10 text-primary rounded-full px-2 py-0.5 text-xs">
              Demo
            </span>
          </div>
          <ModelSelect value={modelId} onChange={handleModelChange} />
        </header>

        <div className="flex flex-1 overflow-hidden">
          <aside className="hidden w-48 shrink-0 items-center justify-center border-r lg:flex">
            <PersonaWrapper state={personaState} className="h-40 w-40" />
          </aside>

          <main className="flex-1 overflow-hidden">
            <Tabs
              value={activeTab}
              onValueChange={handleTabChange}
              className="flex h-full flex-col"
            >
              <div className="flex shrink-0 justify-center border-b px-4">
                <TabsList>
                  <TabsTrigger value="chat">Chat</TabsTrigger>
                  <TabsTrigger value="code">Code</TabsTrigger>
                  <TabsTrigger value="voice">Voice</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent
                value="chat"
                className="flex-1 overflow-hidden data-[state=inactive]:hidden"
              >
                <ChatPanel
                  messages={messages}
                  status={status}
                  onSend={handleSend}
                  suggestions={SUGGESTIONS}
                />
              </TabsContent>

              <TabsContent
                value="code"
                className="flex-1 overflow-auto data-[state=inactive]:hidden"
              >
                <CodePanel />
              </TabsContent>

              <TabsContent
                value="voice"
                className="flex-1 overflow-auto data-[state=inactive]:hidden"
              >
                <VoicePanel
                  onTranscript={handleTranscript}
                />
              </TabsContent>
            </Tabs>
          </main>
        </div>
      </div>
    </TooltipProvider>
  );
}
