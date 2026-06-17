'use client';

import { CodeBlock } from '@/components/ai-elements/code-block';
import { Sandbox } from '@/components/ai-elements/sandbox';
import { Terminal } from '@/components/ai-elements/terminal';
import { FileTree, FileTreeFolder, FileTreeFile } from '@/components/ai-elements/file-tree';

const EXAMPLE_CODE = `// React Counter Component
import { useState } from 'react';

export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div className="flex items-center gap-4 p-4">
      <button
        onClick={() => setCount(count - 1)}
        className="rounded bg-red-500 px-4 py-2 text-white"
      >
        -
      </button>
      <span className="text-2xl font-bold">{count}</span>
      <button
        onClick={() => setCount(count + 1)}
        className="rounded bg-green-500 px-4 py-2 text-white"
      >
        +
      </button>
    </div>
  );
}`;

const TERMINAL_OUTPUT = `> npm run build

✓ Compiled successfully
✓ Linting and checking validity of types
✓ Collecting page data
✓ Generating static pages (5/5)

Route (app)                              Size     First Load JS
┌ ○ /                                    4.2 kB         102 kB
├ ○ /_not-found                          987 B          99 kB
└ λ /api/chat                            0 B            95 kB

○  (Static)   prerendered as static content
λ  (Dynamic)  server-rendered on demand`;

export function CodePanel() {
  return (
    <div className="flex h-full flex-col gap-4 overflow-auto p-6">
      <div>
        <h3 className="text-muted-foreground mb-2 text-sm font-medium">CodeBlock</h3>
        <CodeBlock code={EXAMPLE_CODE} language="tsx" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <h3 className="text-muted-foreground mb-2 text-sm font-medium">Sandbox</h3>
          <Sandbox className="rounded-lg border p-4">
            <span className="text-muted-foreground text-sm">
              Sandbox container — ready for live preview
            </span>
          </Sandbox>
        </div>
        <div>
          <h3 className="text-muted-foreground mb-2 text-sm font-medium">FileTree</h3>
          <FileTree>
            <FileTreeFolder path="/vercel-demo" name="vercel-demo">
              <FileTreeFolder path="/vercel-demo/app" name="app">
                <FileTreeFile path="/vercel-demo/app/page.tsx" name="page.tsx" />
                <FileTreeFile path="/vercel-demo/app/layout.tsx" name="layout.tsx" />
                <FileTreeFile path="/vercel-demo/app/globals.css" name="globals.css" />
              </FileTreeFolder>
              <FileTreeFolder path="/vercel-demo/components" name="components">
                <FileTreeFile path="/vercel-demo/components/chat-panel.tsx" name="chat-panel.tsx" />
                <FileTreeFile path="/vercel-demo/components/code-panel.tsx" name="code-panel.tsx" />
              </FileTreeFolder>
              <FileTreeFile path="/vercel-demo/package.json" name="package.json" />
              <FileTreeFile path="/vercel-demo/tsconfig.json" name="tsconfig.json" />
            </FileTreeFolder>
          </FileTree>
        </div>
      </div>

      <div>
        <h3 className="text-muted-foreground mb-2 text-sm font-medium">Terminal</h3>
        <Terminal output={TERMINAL_OUTPUT} />
      </div>
    </div>
  );
}
