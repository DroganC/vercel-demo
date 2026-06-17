import { streamText, convertToModelMessages } from 'ai';
import { getModel, type ModelId } from '@/lib/models';
import { webSearchTool, runCodeTool } from '@/lib/tools';

export const maxDuration = 60;

export async function POST(req: Request) {
  try {
    const { messages, modelId = 'gpt-4o' } = await req.json();

    const model = getModel(modelId as ModelId);
    const coreMessages = await convertToModelMessages(messages);

    const result = streamText({
      model,
      messages: coreMessages,
      tools: { web_search: webSearchTool, run_code: runCodeTool },
      system:
        'You are a helpful AI assistant. You can search the web and run JavaScript code. Be concise and helpful. When asked to write code, make sure to provide working examples.',
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error('Chat API error:', error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
