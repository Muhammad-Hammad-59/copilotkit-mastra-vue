// ADDED: the Shared State page calls writeNotesToWorkingMemory(executionContext, notes) and says it lives in
// src/mastra/tools/working-memory.ts, but never shows it. Stand-in built on the Sub-agents page's helper
// pattern (same file name): read working memory, replace `notes`, write it back.
import { Memory } from "@mastra/memory";

type Ctx = { agent?: { threadId?: string; resourceId?: string }; mastra?: { getAgentById?: (id: string) => any } };

export async function writeNotesToWorkingMemory(ctx: unknown, notes: string[]): Promise<void> {
  const c = (ctx ?? {}) as Ctx;
  const threadId = c.agent?.threadId;
  const resourceId = c.agent?.resourceId;
  try {
    const agent = c.mastra?.getAgentById?.("shared-state-read-write");
    const memory = (await agent?.getMemory?.()) as Memory | undefined;
    if (!memory || !threadId) return;
    const raw = await memory.getWorkingMemory({ threadId, resourceId });
    let existing: Record<string, unknown> = {};
    try { existing = raw ? JSON.parse(raw) : {}; } catch { existing = {}; }
    await memory.updateWorkingMemory({ threadId, resourceId, workingMemory: JSON.stringify({ ...existing, notes }) });
  } catch (err) {
    console.error("[shared-state] writeNotesToWorkingMemory failed", err);
  }
}
