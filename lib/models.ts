import { openai } from '@ai-sdk/openai';
import { anthropic } from '@ai-sdk/anthropic';
import type { LanguageModel } from 'ai';

export type ModelId = 'gpt-4o' | 'claude-sonnet';

export const MODELS: Record<ModelId, { name: string; provider: string }> = {
  'gpt-4o': { name: 'GPT-4o', provider: 'OpenAI' },
  'claude-sonnet': { name: 'Claude 4 Sonnet', provider: 'Anthropic' },
};

export function getModel(id: ModelId): LanguageModel {
  switch (id) {
    case 'gpt-4o':
      return openai('gpt-4o');
    case 'claude-sonnet':
      return anthropic('claude-sonnet-4-20250514');
    default:
      return openai('gpt-4o');
  }
}
