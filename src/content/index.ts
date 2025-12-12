/**
 * Content Script
 * Injects the floating toolbar and handles page automation
 */

import { createToolbar, destroyToolbar } from './toolbar';
import { PortMessageType, createPortMessage } from '@shared/types/messages';

// State
let isToolbarVisible = false;
let port: chrome.runtime.Port | null = null;

/**
 * Initialize content script
 */
function init() {
  console.log('XBrowser content script initialized');

  // Connect to background service worker
  connectToBackground();

  // Listen for messages from background
  chrome.runtime.onMessage.addListener(handleMessage);

  // Create toolbar on init (can be toggled)
  showToolbar();
}

/**
 * Connect to background via port
 */
function connectToBackground() {
  port = chrome.runtime.connect({ name: 'xbrowser-content' });

  port.onMessage.addListener((message) => {
    console.log('Content script received:', message);
    handlePortMessage(message);
  });

  port.onDisconnect.addListener(() => {
    console.log('Disconnected from background');
    port = null;
    // Reconnect after a delay
    setTimeout(connectToBackground, 1000);
  });
}

/**
 * Handle messages from background
 */
function handleMessage(
  message: { type: PortMessageType; payload: unknown },
  _sender: chrome.runtime.MessageSender,
  sendResponse: (response: unknown) => void
) {
  switch (message.type) {
    case PortMessageType.EXECUTE_ACTION:
      // TODO: Execute browser action
      sendResponse({ success: true });
      break;

    case PortMessageType.GET_PAGE_STATE:
      sendResponse(getPageState());
      break;

    case PortMessageType.HIGHLIGHT_ELEMENT:
      // TODO: Highlight element
      sendResponse({ success: true });
      break;

    case PortMessageType.CLEAR_HIGHLIGHTS:
      // TODO: Clear highlights
      sendResponse({ success: true });
      break;

    default:
      sendResponse({ success: false, error: 'Unknown message type' });
  }

  return true; // Keep channel open for async response
}

/**
 * Handle port messages
 */
function handlePortMessage(message: { type: PortMessageType; payload: unknown }) {
  switch (message.type) {
    case PortMessageType.TASK_STARTED:
      updateToolbarStatus('running', 'Task started...');
      break;

    case PortMessageType.ACTION_STARTED:
      updateToolbarStatus('running', `Executing action...`);
      break;

    case PortMessageType.TASK_COMPLETED:
      updateToolbarStatus('success', 'Task completed!');
      break;

    case PortMessageType.TASK_FAILED:
      updateToolbarStatus('error', 'Task failed');
      break;
  }
}

/**
 * Show the floating toolbar
 */
function showToolbar() {
  if (isToolbarVisible) return;

  createToolbar({
    onOpenSidePanel: () => {
      chrome.runtime.sendMessage({ action: 'openSidePanel' });
    },
    onQuickAction: (action: string) => {
      if (port) {
        port.postMessage(
          createPortMessage(PortMessageType.START_TASK, { task: action })
        );
      }
    },
    onToggleVisibility: () => {
      hideToolbar();
    },
  });

  isToolbarVisible = true;
}

/**
 * Hide the floating toolbar
 */
function hideToolbar() {
  destroyToolbar();
  isToolbarVisible = false;
}

/**
 * Update toolbar status
 */
function updateToolbarStatus(
  status: 'idle' | 'running' | 'success' | 'error',
  message: string
) {
  const statusEl = document.getElementById('xbrowser-toolbar-status');
  const statusDot = document.getElementById('xbrowser-status-dot');

  if (statusEl) {
    statusEl.textContent = message;
  }

  if (statusDot) {
    statusDot.className = 'xbrowser-status-dot';
    statusDot.classList.add(`xbrowser-status-${status}`);
  }
}

/**
 * Get current page state for AI
 */
function getPageState() {
  return {
    url: window.location.href,
    title: document.title,
    scrollPosition: {
      x: window.scrollX,
      y: window.scrollY,
    },
    viewportSize: {
      width: window.innerWidth,
      height: window.innerHeight,
    },
    // TODO: Add interactive elements, DOM tree, etc.
  };
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
