/** Page group "interact": recorder entries (same shape as PAGES in pages.config.ts). */
import { type PageDefinition } from '../core/types';

const C = 'my-copilot-app/src/components/interact';
const P = 'my-copilot-app/src/pages';
const I = 'my-copilot-app/src/pages/interact';
const IA = { filePath: 'backend/interrupt/src/agent/interrupt-agent.ts', startLine: 24, endLine: 63 };

export const PAGES_INTERACT: PageDefinition[] = [
  {
    id: 'shared-state', name: 'Shared State (Vue)', videoName: 'SharedState', videoFile: '11-SharedState',
    docPath: 'shared-state', route: '/shared-state',
    ideFile: `${C}/shared-state/SharedWorkspace.vue`, startLine: 1, endLine: 34,
    extraTabs: [
      { filePath: 'backend/shared-state/src/agent/state.ts', startLine: 23, endLine: 61 },
      { filePath: 'backend/shared-state/src/agent/agent.ts', startLine: 1, endLine: 53 },
      { filePath: `${P}/SharedStateApp.vue`, startLine: 1, endLine: 12 },
    ],
    prompt: 'Please add a note that my favourite colour is green.',
    waitAfterPromptMs: 4000,
  },
  {
    id: 'shared-state-rendering', name: 'Render agent state in your app (Vue)', videoName: 'SharedStateRendering', videoFile: '12-SharedStateRendering',
    docPath: 'shared-state/rendering-in-app', route: '/shared-state-rendering',
    ideFile: `${C}/rendering/Canvas.vue`, startLine: 1, endLine: 53,
    extraTabs: [{ filePath: `${P}/RenderingInAppApp.vue`, startLine: 1, endLine: 14 }],
    prompt: 'Mark the prototype item as done.', // the doc's own check step
    waitAfterPromptMs: 8000,
    // The doc promises the prototype item's data-done flips to true on the canvas.
    expectUi: [{ name: 'prototype-done', selector: 'li[data-done="true"]', text: 'Build a prototype' }],
  },
  {
    id: 'shared-state-readonly', name: 'Agent Read-Only Context (Vue)', videoName: 'SharedStateReadonly', videoFile: '13-SharedStateReadonly',
    docPath: 'shared-state/agent-readonly', route: '/shared-state-readonly',
    ideFile: `${C}/readonly/WorkspaceContext.vue`, startLine: 1, endLine: 15,
    extraTabs: [{ filePath: `${P}/AgentReadonlyApp.vue`, startLine: 1, endLine: 12 }],
    prompt: 'Which workspace am I in right now?',
    waitAfterPromptMs: 3000,
  },
  {
    id: 'hitl', name: 'HITL Overview (Vue)', videoName: 'HumanInTheLoop', videoFile: '14-HumanInTheLoop',
    docPath: 'human-in-the-loop', route: '/hitl',
    ideFile: `${C}/hitl/MeetingApproval.vue`, startLine: 1, endLine: 17,
    extraTabs: [{ filePath: `${C}/hitl/TimePickerCard.vue`, startLine: 1, endLine: 17 }],
    prompt: 'Please book an onboarding call with the sales team, my name is Sam.',
    waitAfterPromptMs: 5000,
  },
  {
    id: 'use-interrupt', name: 'Pausing the Agent for Input (Vue)', videoName: 'UseInterrupt', videoFile: '15-UseInterrupt',
    docPath: 'human-in-the-loop/useInterrupt', route: '/use-interrupt',
    ideFile: `${I}/use-interrupt/components/MeetingChat.vue`, startLine: 1, endLine: 35,
    extraTabs: [IA, { filePath: `${I}/use-interrupt/App.vue`, startLine: 1, endLine: 11 }],
    prompt: 'Book a call with Alex about the Q3 roadmap.', // the doc: "Ask the agent to book a call"
    waitAfterPromptMs: 5000,
  },
  {
    id: 'headless-interrupts', name: 'Headless Interrupts (Vue)', videoName: 'HeadlessInterrupts', videoFile: '16-HeadlessInterrupts',
    docPath: 'human-in-the-loop/headless', route: '/headless-interrupts',
    ideFile: `${I}/headless-interrupts/components/HeadlessInterruptPanel.vue`, startLine: 1, endLine: 34,
    extraTabs: [IA, { filePath: `${I}/headless-interrupts/App.vue`, startLine: 1, endLine: 11 }],
    // No chat on this page: its action clicks the doc's Start button (which sends "Prepare the governed action.").
    prompt: 'Prepare the governed action.',
    waitAfterPromptMs: 5000,
  },
  {
    id: 'governed-actions', name: 'Governed Actions (Vue)', videoName: 'GovernedActions', videoFile: '17-GovernedActions',
    docPath: 'human-in-the-loop/governed-actions', route: '/governed-actions',
    ideFile: `${C}/governed/GovernedActionTool.vue`, startLine: 1, endLine: 24,
    extraTabs: [
      { filePath: `${C}/governed/GovernedActionCard.vue`, startLine: 1, endLine: 44 },
      { filePath: `${C}/governed/GovernedActionApproval.vue`, startLine: 1, endLine: 58 },
      { filePath: `${P}/GovernedActionsApp.vue`, startLine: 1, endLine: 14 },
    ],
    prompt: 'Send an email to bob at example dot com saying hi. Before sending, call approve_governed_action with id a1, summary Send email to Bob, tool send_email, reference POL-7, verdict require_approval.',
    waitAfterPromptMs: 5000,
  },
  {
    id: 'webmcp', name: 'WebMCP (Vue)', videoName: 'WebMcp', videoFile: '18-WebMcp',
    docPath: 'webmcp', route: '/webmcp',
    ideFile: `${C}/webmcp/OrderSearch.vue`, startLine: 1, endLine: 21,
    extraTabs: [{ filePath: `${P}/WebmcpApp.vue`, startLine: 1, endLine: 12 }],
    prompt: 'Use the searchOrders tool to find my open orders.',
    waitAfterPromptMs: 5000,
  },
  {
    id: 'subagents', name: 'Sub-Agents (Vue)', videoName: 'SubAgents', videoFile: '19-SubAgents',
    docPath: 'multi-agent/subagents', route: '/subagents',
    ideFile: 'backend/subagents/src/agent/tools.ts', startLine: 1, endLine: 96,
    extraTabs: [
      { filePath: 'backend/subagents/src/agent/state.ts', startLine: 1, endLine: 137 },
      { filePath: 'backend/subagents/src/agent/agent.ts', startLine: 1, endLine: 29 },
      { filePath: `${P}/SubagentsApp.vue`, startLine: 1, endLine: 11 },
    ],
    prompt: 'Write a short paragraph about why the sky is blue.',
    waitAfterPromptMs: 15000,
  },
];
