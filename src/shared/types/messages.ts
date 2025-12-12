/**
 * Message types for communication between extension components
 * Side Panel <-> Background Service Worker <-> Content Script
 */

export type MessageRole = 'user' | 'assistant' | 'system';

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: number;
  actions?: ActionRecord[];
}

export interface ActionRecord {
  id: string;
  name: string;
  params: Record<string, unknown>;
  status: 'pending' | 'running' | 'success' | 'error';
  description?: string;
  duration?: number;
  error?: string;
  timestamp: number;
}

/**
 * Port message types for streaming communication
 */
export enum PortMessageType {
  // Side Panel -> Background
  START_TASK = 'START_TASK',
  PAUSE_TASK = 'PAUSE_TASK',
  RESUME_TASK = 'RESUME_TASK',
  CANCEL_TASK = 'CANCEL_TASK',
  GET_SETTINGS = 'GET_SETTINGS',
  SAVE_SETTINGS = 'SAVE_SETTINGS',

  // Background -> Side Panel
  TASK_STARTED = 'TASK_STARTED',
  PLANNER_THINKING = 'PLANNER_THINKING',
  PLANNER_OUTPUT = 'PLANNER_OUTPUT',
  NAVIGATOR_THINKING = 'NAVIGATOR_THINKING',
  NAVIGATOR_OUTPUT = 'NAVIGATOR_OUTPUT',
  ACTION_STARTED = 'ACTION_STARTED',
  ACTION_COMPLETED = 'ACTION_COMPLETED',
  ACTION_FAILED = 'ACTION_FAILED',
  VALIDATOR_OUTPUT = 'VALIDATOR_OUTPUT',
  TASK_COMPLETED = 'TASK_COMPLETED',
  TASK_FAILED = 'TASK_FAILED',
  STREAM_TOKEN = 'STREAM_TOKEN',
  SETTINGS_LOADED = 'SETTINGS_LOADED',
  ERROR = 'ERROR',

  // Background -> Content Script
  EXECUTE_ACTION = 'EXECUTE_ACTION',
  GET_PAGE_STATE = 'GET_PAGE_STATE',
  HIGHLIGHT_ELEMENT = 'HIGHLIGHT_ELEMENT',
  CLEAR_HIGHLIGHTS = 'CLEAR_HIGHLIGHTS',

  // Content Script -> Background
  ACTION_RESULT = 'ACTION_RESULT',
  PAGE_STATE = 'PAGE_STATE',
}

export interface PortMessage<T = unknown> {
  type: PortMessageType;
  payload: T;
  timestamp: number;
  id: string;
}

export interface StartTaskPayload {
  task: string;
  includeScreenshot?: boolean;
}

export interface TaskStartedPayload {
  taskId: string;
  task: string;
}

export interface StreamTokenPayload {
  token: string;
  agent: 'planner' | 'navigator' | 'validator';
}

export interface ActionStartedPayload {
  actionId: string;
  name: string;
  params: Record<string, unknown>;
}

export interface ActionCompletedPayload {
  actionId: string;
  result: unknown;
  duration: number;
}

export interface ActionFailedPayload {
  actionId: string;
  error: string;
}

export interface TaskCompletedPayload {
  taskId: string;
  finalAnswer: string;
}

export interface TaskFailedPayload {
  taskId: string;
  error: string;
}

export interface ErrorPayload {
  message: string;
  code?: string;
}

/**
 * Helper to create port messages
 */
export function createPortMessage<T>(
  type: PortMessageType,
  payload: T
): PortMessage<T> {
  return {
    type,
    payload,
    timestamp: Date.now(),
    id: crypto.randomUUID(),
  };
}
