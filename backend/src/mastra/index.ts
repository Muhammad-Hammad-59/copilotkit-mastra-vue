// CHANGED: one Mastra instance for every page's agent. The record keys are the runtime keys (Copilot Runtime
// guide, "Which name identifies an agent"). Storage: HITL page, "Give the Mastra instance storage".
import { Mastra } from "@mastra/core/mastra";
import { LibSQLStore } from "@mastra/libsql";
import { myAgent, weatherAgent, sharedStateReadWriteAgent, subagentsSupervisorAgent } from "./agents";

export const mastra = new Mastra({
  agents: { myAgent, weatherAgent, sharedStateReadWriteAgent, subagentsSupervisorAgent },
  storage: new LibSQLStore({
    id: "mastra-storage",
    url: ":memory:",
  }),
});
