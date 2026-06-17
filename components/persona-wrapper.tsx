'use client';

import { Persona } from '@/components/ai-elements/persona';

type PersonaState = 'idle' | 'listening' | 'thinking' | 'speaking';

interface PersonaWrapperProps {
  state: PersonaState;
  className?: string;
}

export function PersonaWrapper({ state, className }: PersonaWrapperProps) {
  return (
    <div className={className}>
      <Persona state={state} />
    </div>
  );
}
