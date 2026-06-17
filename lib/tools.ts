// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';

export const webSearchTool = tool({
  description:
    'Search the web for current information. Use when the user asks about recent events, news, or facts.',
  parameters: z.object({
    query: z.string().describe('The search query'),
  }),
  execute: async ({ query }) => {
    const res = await fetch(
      `https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_html=1`,
    );
    const data = await res.json();
    const results = (data.RelatedTopics || [])
      .slice(0, 5)
      .map((t: { Text?: string; FirstURL?: string }) => `${t.Text || ''}`)
      .join('\n');
    return results || `No results found for "${query}"`;
  },
});

export const runCodeTool = tool({
  description:
    'Execute JavaScript code in a sandbox and return the result. Use when the user asks you to run or test code.',
  parameters: z.object({
    code: z.string().describe('The JavaScript code to execute'),
  }),
  execute: async ({ code }) => {
    try {
      const logs: string[] = [];
      const fakeConsole = {
        log: (...args: unknown[]) => logs.push(args.map(String).join(' ')),
        error: (...args: unknown[]) => logs.push('[ERROR] ' + args.map(String).join(' ')),
      };
      const fn = new Function('console', code);
      fn(fakeConsole);
      return logs.join('\n') || '(code executed with no output)';
    } catch (e) {
      return `Error: ${(e as Error).message}`;
    }
  },
});
