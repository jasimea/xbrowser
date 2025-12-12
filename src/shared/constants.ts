/**
 * Application constants
 */

export const APP_NAME = 'XBrowser';
export const APP_VERSION = '1.0.0';

/**
 * Port names for messaging
 */
export const PORT_NAMES = {
  SIDE_PANEL: 'xbrowser-side-panel',
  CONTENT_SCRIPT: 'xbrowser-content-script',
} as const;

/**
 * Storage keys
 */
export const STORAGE_KEYS = {
  SETTINGS: 'xbrowser-settings',
  PROVIDER_KEYS: 'xbrowser-provider-keys',
  AGENT_MODELS: 'xbrowser-agent-models',
  TASK_HISTORY: 'xbrowser-task-history',
} as const;

/**
 * Default model configurations
 */
export const DEFAULT_MODELS = {
  planner: 'openai:gpt-4o',
  navigator: 'openai:gpt-4o-mini',
  validator: 'openai:gpt-4o-mini',
} as const;

/**
 * Supported LLM providers
 */
export const LLM_PROVIDERS = {
  OPENAI: 'openai',
  ANTHROPIC: 'anthropic',
  GEMINI: 'gemini',
  OLLAMA: 'ollama',
} as const;

/**
 * Agent types
 */
export const AGENT_TYPES = {
  PLANNER: 'planner',
  NAVIGATOR: 'navigator',
  VALIDATOR: 'validator',
} as const;

/**
 * Action execution limits
 */
export const LIMITS = {
  MAX_ACTIONS_PER_TASK: 50,
  ACTION_TIMEOUT_MS: 30000,
  SCREENSHOT_QUALITY: 80,
  MAX_DOM_DEPTH: 10,
  MAX_ELEMENTS_TO_INDEX: 500,
} as const;
