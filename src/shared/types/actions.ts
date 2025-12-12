/**
 * Action types and interfaces for browser automation
 */

export type ActionStatus = 'pending' | 'running' | 'success' | 'error';

export interface ActionRecord {
  id: string;
  name: string;
  params: Record<string, unknown>;
  status: ActionStatus;
  description?: string;
  duration?: number;
  error?: string;
  result?: unknown;
  timestamp: number;
}

export interface ActionResult<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  duration?: number;
}

/**
 * Browser action definitions
 */
export type BrowserActionName =
  | 'click'
  | 'type'
  | 'scroll_up'
  | 'scroll_down'
  | 'scroll_to_text'
  | 'navigate'
  | 'go_back'
  | 'go_forward'
  | 'refresh'
  | 'extract_text'
  | 'extract_data'
  | 'get_element'
  | 'screenshot'
  | 'wait'
  | 'press_key'
  | 'select_option'
  | 'hover'
  | 'focus'
  | 'blur'
  | 'drag_and_drop';

/**
 * Action parameter types
 */
export interface ClickParams {
  elementIndex?: number;
  selector?: string;
  text?: string;
  coordinates?: { x: number; y: number };
}

export interface TypeParams {
  elementIndex?: number;
  selector?: string;
  text: string;
  clearFirst?: boolean;
  pressEnter?: boolean;
}

export interface ScrollParams {
  direction?: 'up' | 'down';
  amount?: number;
  toText?: string;
  elementIndex?: number;
}

export interface NavigateParams {
  url: string;
}

export interface ExtractParams {
  elementIndex?: number;
  selector?: string;
  attribute?: string;
  multiple?: boolean;
}

export interface WaitParams {
  type: 'time' | 'selector' | 'text';
  value: string | number;
  timeout?: number;
}

export interface PressKeyParams {
  key: string;
  modifiers?: ('ctrl' | 'shift' | 'alt' | 'meta')[];
}

export interface SelectOptionParams {
  elementIndex?: number;
  selector?: string;
  value?: string;
  text?: string;
}

export type ActionParams =
  | ClickParams
  | TypeParams
  | ScrollParams
  | NavigateParams
  | ExtractParams
  | WaitParams
  | PressKeyParams
  | SelectOptionParams
  | Record<string, unknown>;
