/** Page group "genui": recorder entries (same shape as PAGES in pages.config.ts). */
import { type PageDefinition } from '../core/types';

const G = 'my-copilot-app/src/pages/genui';
const M = 'backend/src/mastra';

export const PAGES_GENUI: PageDefinition[] = [
  {
    id: 'frontend-tools', name: 'Frontend Tools (Vue)', videoName: 'FrontendTools', videoFile: '07-FrontendTools',
    docPath: 'frontend-tools', route: '/frontend-tools',
    ideFile: `${G}/frontend-tools/components/DashboardAgent.vue`, startLine: 1, endLine: 27,
    extraTabs: [{ filePath: `${G}/frontend-tools/App.vue`, startLine: 1, endLine: 11 }],
    prompt: 'Show only sev1 incidents.',
    waitAfterPromptMs: 3000,
  },
  {
    id: 'tool-based', name: 'Components as Tools (Vue)', videoName: 'ToolBased', videoFile: '08-ToolBased',
    docPath: 'generative-ui/tool-based', route: '/tool-based',
    ideFile: `${G}/tool-based/components/AgentExperience.vue`, startLine: 1, endLine: 18,
    extraTabs: [
      { filePath: `${G}/tool-based/components/WeatherCard.vue`, startLine: 1, endLine: 10 },
      { filePath: `${G}/tool-based/App.vue`, startLine: 1, endLine: 11 },
    ],
    prompt: 'Show me the weather card for Paris: 21 degrees, sunny.',
    waitAfterPromptMs: 3000,
  },
  {
    id: 'tool-rendering', name: 'Tool Call Rendering (Vue)', videoName: 'ToolRendering', videoFile: '09-ToolRendering',
    docPath: 'generative-ui/tool-rendering', route: '/tool-rendering',
    ideFile: `${G}/tool-rendering/components/AgentExperience.vue`, startLine: 1, endLine: 15,
    extraTabs: [
      { filePath: `${G}/tool-rendering/components/WeatherToolCard.vue`, startLine: 1, endLine: 15 },
      { filePath: `${M}/tools/index.ts`, startLine: 1, endLine: 56 },
    ],
    prompt: 'What is the weather in Tokyo?',
    waitAfterPromptMs: 3000,
  },
  {
    id: 'mcp-apps', name: 'MCP Apps (Vue)', videoName: 'McpApps', videoFile: '10-McpApps',
    docPath: 'generative-ui/mcp-apps', route: '/mcp-apps',
    ideFile: 'backend/server.runtime.ts', startLine: 44, endLine: 58,
    extraTabs: [{ filePath: `${G}/mcp-apps/App.vue`, startLine: 1, endLine: 10 }],
    prompt: 'Use Excalidraw to draw a simple flowchart with three boxes: Start, Process, End.',
    waitAfterPromptMs: 25000,
  },
];
