/**
 * Floating Toolbar
 * Injected into web pages for quick access to XBrowser features
 */

const TOOLBAR_ID = 'xbrowser-floating-toolbar';
const TOOLBAR_HEIGHT = 40;

interface ToolbarCallbacks {
  onOpenSidePanel: () => void;
  onQuickAction: (action: string) => void;
  onToggleVisibility: () => void;
}

let callbacks: ToolbarCallbacks | null = null;

/**
 * Create and inject the floating toolbar
 */
export function createToolbar(cb: ToolbarCallbacks): void {
  // Don't inject if already exists
  if (document.getElementById(TOOLBAR_ID)) {
    return;
  }

  callbacks = cb;

  // Create toolbar container
  const toolbar = document.createElement('div');
  toolbar.id = TOOLBAR_ID;
  toolbar.innerHTML = getToolbarHTML();

  // Inject styles
  injectStyles();

  // Add to page
  document.body.appendChild(toolbar);

  // Add event listeners
  setupEventListeners(toolbar);

  // Adjust page to make room for toolbar
  adjustPagePadding(true);
}

/**
 * Remove the toolbar from the page
 */
export function destroyToolbar(): void {
  const toolbar = document.getElementById(TOOLBAR_ID);
  if (toolbar) {
    toolbar.remove();
  }

  const styles = document.getElementById('xbrowser-toolbar-styles');
  if (styles) {
    styles.remove();
  }

  adjustPagePadding(false);
  callbacks = null;
}

/**
 * Get toolbar HTML
 */
function getToolbarHTML(): string {
  return `
    <div class="xbrowser-toolbar-inner">
      <div class="xbrowser-toolbar-left">
        <div class="xbrowser-logo">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 6v6l4 2"/>
          </svg>
          <span class="xbrowser-brand">XBrowser</span>
        </div>
        <div class="xbrowser-status">
          <span id="xbrowser-status-dot" class="xbrowser-status-dot xbrowser-status-idle"></span>
          <span id="xbrowser-toolbar-status" class="xbrowser-status-text">Ready</span>
        </div>
      </div>

      <div class="xbrowser-toolbar-center">
        <input
          type="text"
          id="xbrowser-quick-input"
          class="xbrowser-quick-input"
          placeholder="What would you like me to do?"
        />
        <button id="xbrowser-run-btn" class="xbrowser-btn xbrowser-btn-primary">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3"/>
          </svg>
          Run
        </button>
      </div>

      <div class="xbrowser-toolbar-right">
        <button id="xbrowser-panel-btn" class="xbrowser-btn xbrowser-btn-secondary" title="Open Side Panel">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="18" height="18" rx="2"/>
            <line x1="15" y1="3" x2="15" y2="21"/>
          </svg>
        </button>
        <button id="xbrowser-minimize-btn" class="xbrowser-btn xbrowser-btn-ghost" title="Minimize">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
        </button>
      </div>
    </div>
  `;
}

/**
 * Inject toolbar styles
 */
function injectStyles(): void {
  if (document.getElementById('xbrowser-toolbar-styles')) {
    return;
  }

  const styles = document.createElement('style');
  styles.id = 'xbrowser-toolbar-styles';
  styles.textContent = `
    #${TOOLBAR_ID} {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      height: ${TOOLBAR_HEIGHT}px;
      background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      z-index: 2147483647;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 13px;
      color: #e2e8f0;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
    }

    .xbrowser-toolbar-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 100%;
      padding: 0 12px;
      gap: 16px;
    }

    .xbrowser-toolbar-left,
    .xbrowser-toolbar-right {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .xbrowser-toolbar-center {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 8px;
      max-width: 600px;
    }

    .xbrowser-logo {
      display: flex;
      align-items: center;
      gap: 6px;
      color: #60a5fa;
    }

    .xbrowser-brand {
      font-weight: 600;
      font-size: 14px;
    }

    .xbrowser-status {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 12px;
    }

    .xbrowser-status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      transition: background-color 0.2s;
    }

    .xbrowser-status-idle {
      background: #94a3b8;
    }

    .xbrowser-status-running {
      background: #3b82f6;
      animation: pulse 1.5s infinite;
    }

    .xbrowser-status-success {
      background: #22c55e;
    }

    .xbrowser-status-error {
      background: #ef4444;
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }

    .xbrowser-status-text {
      font-size: 12px;
      color: #94a3b8;
    }

    .xbrowser-quick-input {
      flex: 1;
      height: 28px;
      padding: 0 12px;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 6px;
      color: #e2e8f0;
      font-size: 13px;
      outline: none;
      transition: all 0.2s;
    }

    .xbrowser-quick-input::placeholder {
      color: #64748b;
    }

    .xbrowser-quick-input:focus {
      background: rgba(255, 255, 255, 0.15);
      border-color: #3b82f6;
      box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
    }

    .xbrowser-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      height: 28px;
      padding: 0 12px;
      border: none;
      border-radius: 6px;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
    }

    .xbrowser-btn-primary {
      background: #3b82f6;
      color: white;
    }

    .xbrowser-btn-primary:hover {
      background: #2563eb;
    }

    .xbrowser-btn-secondary {
      background: rgba(255, 255, 255, 0.1);
      color: #e2e8f0;
    }

    .xbrowser-btn-secondary:hover {
      background: rgba(255, 255, 255, 0.15);
    }

    .xbrowser-btn-ghost {
      background: transparent;
      color: #94a3b8;
      padding: 0 8px;
    }

    .xbrowser-btn-ghost:hover {
      background: rgba(255, 255, 255, 0.1);
      color: #e2e8f0;
    }
  `;

  document.head.appendChild(styles);
}

/**
 * Setup event listeners
 */
function setupEventListeners(toolbar: HTMLElement): void {
  // Run button
  const runBtn = toolbar.querySelector('#xbrowser-run-btn');
  runBtn?.addEventListener('click', () => {
    const input = toolbar.querySelector('#xbrowser-quick-input') as HTMLInputElement;
    if (input?.value.trim() && callbacks) {
      callbacks.onQuickAction(input.value.trim());
      input.value = '';
    }
  });

  // Quick input enter key
  const quickInput = toolbar.querySelector('#xbrowser-quick-input');
  quickInput?.addEventListener('keydown', (e) => {
    if ((e as KeyboardEvent).key === 'Enter') {
      const input = e.target as HTMLInputElement;
      if (input.value.trim() && callbacks) {
        callbacks.onQuickAction(input.value.trim());
        input.value = '';
      }
    }
  });

  // Panel button
  const panelBtn = toolbar.querySelector('#xbrowser-panel-btn');
  panelBtn?.addEventListener('click', () => {
    callbacks?.onOpenSidePanel();
  });

  // Minimize button
  const minimizeBtn = toolbar.querySelector('#xbrowser-minimize-btn');
  minimizeBtn?.addEventListener('click', () => {
    callbacks?.onToggleVisibility();
  });
}

/**
 * Adjust page padding to make room for toolbar
 */
function adjustPagePadding(add: boolean): void {
  const body = document.body;
  const html = document.documentElement;

  if (add) {
    // Store original padding
    body.dataset.xbrowserOriginalPadding = body.style.paddingTop || '';
    html.dataset.xbrowserOriginalPadding = html.style.paddingTop || '';

    // Add padding for toolbar
    const currentBodyPadding = parseInt(getComputedStyle(body).paddingTop) || 0;
    body.style.paddingTop = `${currentBodyPadding + TOOLBAR_HEIGHT}px`;
  } else {
    // Restore original padding
    body.style.paddingTop = body.dataset.xbrowserOriginalPadding || '';
    html.style.paddingTop = html.dataset.xbrowserOriginalPadding || '';
  }
}

/**
 * Update toolbar status display
 */
export function updateStatus(
  status: 'idle' | 'running' | 'success' | 'error',
  message: string
): void {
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
