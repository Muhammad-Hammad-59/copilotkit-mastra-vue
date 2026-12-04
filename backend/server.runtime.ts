/**
 * ADDED: Copilot Runtime for the Vue guide pages. The Vue quickstart only registers BuiltInAgent ("If you already
 * have a ... Mastra ... agent, use your framework's quickstart for the runtime wiring"). Its server shape is kept
 * (createCopilotNodeListener, cors: true) and the Mastra agents come in the way the Shared State and Sub-agents
 * pages say they must: embedded with MastraAgent.getLocalAgents ("It does not work through a remote Mastra agent
 * from getRemoteAgents"). So no `mastra dev` server runs; the Mastra instance (src/mastra) lives in this process.
 *
 * One CopilotRuntime per path prefix (`<prefix>/api/copilotkit`), each registering the agent ids its page uses:
 *   ""               default, my-agent              -> myAgent   (Frontend Tools, Components as Tools,
 *                                                                  Governed Actions, Agent Read-Only Context)
 *   /chat            default, my-agent              -> myAgent   (Prebuilt Components, Slots, Headless UI)
 *   /threads         Headless Threads step-1 server.ts (CopilotKit Intelligence), also Threads Drawer
 *   /mcp-apps        default + the MCP Apps page's mcpApps block
 *   /tool-rendering  default                        -> weatherAgent (the page's get_weather tool)
 *   /shared-state    default, workspace             -> sharedStateReadWriteAgent (Shared State, Render agent state)
 *   /hitl            default                        -> myAgent ("useHumanInTheLoop: nothing to wire on the agent")
 *   /subagents       default, subagents             -> subagentsSupervisorAgent ("Use `subagents` as the agent ID")
 * Port 8630 (doc: 8200, QA-RULES §4).
 */
import { createServer } from "node:http";
import { MastraAgent } from "@ag-ui/mastra";
import { CopilotKitIntelligence, CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";
import { mastra } from "./src/mastra";

try { process.loadEnvFile(".env"); } catch {} // CHANGED: OPENAI_API_KEY for the Mastra agents (backend/.env, gitignored)
try { process.loadEnvFile(".env.intelligence"); } catch {} // CHANGED: threads key file (gitignored); CI passes the env var

// Shared State page, "Embed the agent in the runtime".
const local = MastraAgent.getLocalAgents({ mastra, resourceId: "user-1" });
const { myAgent, weatherAgent, sharedStateReadWriteAgent, subagentsSupervisorAgent } = local;

const runtimes: Record<string, CopilotRuntime> = {
  "": new CopilotRuntime({ agents: { default: myAgent, "my-agent": myAgent } }),
  "/chat": new CopilotRuntime({ agents: { default: myAgent, "my-agent": myAgent } }), // CHANGED: pages use agent-id="my-agent", never registered
  "/tool-rendering": new CopilotRuntime({ agents: { default: weatherAgent } }),
  "/shared-state": new CopilotRuntime({
    agents: { default: sharedStateReadWriteAgent, workspace: sharedStateReadWriteAgent }, // CHANGED: the Vue page uses agentId "workspace"
  }),
  "/hitl": new CopilotRuntime({ agents: { default: myAgent } }),
  "/subagents": new CopilotRuntime({
    agents: { default: subagentsSupervisorAgent, subagents: subagentsSupervisorAgent },
  }),
  // MCP Apps page (server.ts), the mcpApps block verbatim except the url. Its `agents: { default: agent }` uses
  // an `agent` it never defines: the quickstart Mastra agent stands in.
  "/mcp-apps": new CopilotRuntime({
    agents: { default: myAgent },
    mcpApps: {
      servers: [
        {
          type: "http",
          url: process.env.MCP_URL ?? "https://mcp.excalidraw.com/mcp", // CHANGED: doc placeholder https://mcp.example.com/mcp; Excalidraw is the page's own example server
          serverId: "support-tools",
        },
      ],
    },
  }),
};

const agent = myAgent; // CHANGED: the Headless Threads server.ts uses an undefined `agent`

async function verifyAppSession(_request: Request) {
  return { user: { id: "mastra-vue-qa-user", name: "Mastra Vue QA" } }; // ADDED: never defined on the page; no auth here
}

// Only with a key: a missing key must not take down the other pages (QA-RULES §9a).
if (process.env.CPK_INTELLIGENCE_API_KEY) {
  // --- Headless Threads page, step 1 server.ts (verbatim apart from CHANGED lines) ---
  const runtime = new CopilotRuntime({
    agents: {
      default: agent,
      support: agent, // CHANGED: Threads Drawer's agent-id="support", never registered
      "my-agent": agent, // CHANGED: Headless Threads' agent-id="my-agent"; server.ts registers only `default`
    },
    intelligence: new CopilotKitIntelligence({
      apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
    }),
    identifyUser: async (request) => {
      const session = await verifyAppSession(request);
      if (!session?.user) throw new Error("Unauthorized");
      return { id: session.user.id, name: session.user.name };
    },
    // Each new thread is named from its first user message.
    // For a short title from a model, pass { model: "openai/gpt-5-mini" }.
    // Set to false to disable:
    // generateThreadNames: false,
    // lockTtlSeconds: 20,
    // lockHeartbeatIntervalSeconds: 15,
    // lockKeyPrefix: "my-app",
  });
  // --- end doc ---
  runtimes["/threads"] = runtime;
} else {
  console.warn("[server.runtime] CPK_INTELLIGENCE_API_KEY not set: /threads runtime not mounted");
}

const listeners = Object.entries(runtimes)
  .sort((a, b) => b[0].length - a[0].length)
  .map(([prefix, runtime]) => ({
    prefix,
    listener: createCopilotNodeListener({ runtime, basePath: `${prefix}/api/copilotkit`, cors: true }),
  }));

const port = Number(process.env.PORT ?? 8630); // CHANGED: doc 8200 -> 8630 (QA-RULES §4)

createServer((req, res) => {
  const hit = listeners.find((l) => (req.url ?? "").startsWith(`${l.prefix}/api/copilotkit`));
  if (!hit) {
    res.statusCode = 404;
    res.end("not found");
    return;
  }
  return hit.listener(req, res);
}).listen(port, () => {
  console.log(`Copilot Runtime listening at http://localhost:${port}/api/copilotkit`);
});
