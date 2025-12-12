/**
 * Message Handler
 * Routes messages between side panel, background, and content scripts
 */

import {
  PortMessage,
  PortMessageType,
  createPortMessage,
  type StartTaskPayload,
} from '@shared/types/messages';

export class MessageHandler {
  private activePorts: Map<string, chrome.runtime.Port> = new Map();
  private taskInProgress = false;

  /**
   * Handle incoming messages from content scripts
   */
  async handleMessage(
    message: PortMessage,
    _sender: chrome.runtime.MessageSender
  ): Promise<unknown> {
    console.log('Received message:', message.type);

    switch (message.type) {
      case PortMessageType.ACTION_RESULT:
        return this.handleActionResult(message.payload);

      case PortMessageType.PAGE_STATE:
        return this.handlePageState(message.payload);

      default:
        console.warn('Unknown message type:', message.type);
        return { success: false, error: 'Unknown message type' };
    }
  }

  /**
   * Handle port connection from side panel
   */
  handlePortConnection(port: chrome.runtime.Port): void {
    const portId = crypto.randomUUID();
    this.activePorts.set(portId, port);

    console.log(`Port connected: ${port.name} (${portId})`);

    port.onMessage.addListener(async (message: PortMessage) => {
      await this.handlePortMessage(port, message);
    });

    port.onDisconnect.addListener(() => {
      console.log(`Port disconnected: ${portId}`);
      this.activePorts.delete(portId);
    });
  }

  /**
   * Handle messages from side panel via port
   */
  private async handlePortMessage(
    port: chrome.runtime.Port,
    message: PortMessage
  ): Promise<void> {
    console.log('Port message received:', message.type);

    switch (message.type) {
      case PortMessageType.START_TASK:
        await this.handleStartTask(port, message.payload as StartTaskPayload);
        break;

      case PortMessageType.PAUSE_TASK:
        await this.handlePauseTask(port);
        break;

      case PortMessageType.RESUME_TASK:
        await this.handleResumeTask(port);
        break;

      case PortMessageType.CANCEL_TASK:
        await this.handleCancelTask(port);
        break;

      case PortMessageType.GET_SETTINGS:
        await this.handleGetSettings(port);
        break;

      case PortMessageType.SAVE_SETTINGS:
        await this.handleSaveSettings(port, message.payload);
        break;

      default:
        this.sendToPort(port, PortMessageType.ERROR, {
          message: `Unknown message type: ${message.type}`,
        });
    }
  }

  /**
   * Start a new task
   */
  private async handleStartTask(
    port: chrome.runtime.Port,
    payload: StartTaskPayload
  ): Promise<void> {
    if (this.taskInProgress) {
      this.sendToPort(port, PortMessageType.ERROR, {
        message: 'A task is already in progress',
      });
      return;
    }

    this.taskInProgress = true;
    const taskId = crypto.randomUUID();

    // Notify task started
    this.sendToPort(port, PortMessageType.TASK_STARTED, {
      taskId,
      task: payload.task,
    });

    try {
      // TODO: Initialize task executor and run the task
      // For now, send a placeholder response

      // Simulate planner thinking
      this.sendToPort(port, PortMessageType.PLANNER_THINKING, {
        message: 'Analyzing task...',
      });

      await this.delay(1000);

      // Simulate planner output
      this.sendToPort(port, PortMessageType.PLANNER_OUTPUT, {
        currentState: {
          pageSummary: 'Current page analysis',
          taskProgress: 'Starting task execution',
          nextSteps: ['Step 1', 'Step 2', 'Step 3'],
        },
        done: false,
      });

      await this.delay(500);

      // Simulate task completion
      this.sendToPort(port, PortMessageType.TASK_COMPLETED, {
        taskId,
        finalAnswer:
          'Task execution placeholder. AI agent integration pending.',
      });
    } catch (error) {
      this.sendToPort(port, PortMessageType.TASK_FAILED, {
        taskId,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    } finally {
      this.taskInProgress = false;
    }
  }

  /**
   * Pause current task
   */
  private async handlePauseTask(port: chrome.runtime.Port): Promise<void> {
    // TODO: Implement pause logic
    console.log('Pause task requested');
    this.sendToPort(port, PortMessageType.ERROR, {
      message: 'Pause not yet implemented',
    });
  }

  /**
   * Resume paused task
   */
  private async handleResumeTask(port: chrome.runtime.Port): Promise<void> {
    // TODO: Implement resume logic
    console.log('Resume task requested');
    this.sendToPort(port, PortMessageType.ERROR, {
      message: 'Resume not yet implemented',
    });
  }

  /**
   * Cancel current task
   */
  private async handleCancelTask(_port: chrome.runtime.Port): Promise<void> {
    // TODO: Implement cancel logic
    this.taskInProgress = false;
    console.log('Cancel task requested');
  }

  /**
   * Get settings
   */
  private async handleGetSettings(port: chrome.runtime.Port): Promise<void> {
    // TODO: Load from storage
    const settings = {
      providers: {},
      models: {
        planner: 'openai:gpt-4o',
        navigator: 'openai:gpt-4o-mini',
        validator: 'openai:gpt-4o-mini',
      },
    };

    this.sendToPort(port, PortMessageType.SETTINGS_LOADED, settings);
  }

  /**
   * Save settings
   */
  private async handleSaveSettings(
    port: chrome.runtime.Port,
    payload: unknown
  ): Promise<void> {
    // TODO: Save to storage
    console.log('Save settings:', payload);
    this.sendToPort(port, PortMessageType.SETTINGS_LOADED, payload);
  }

  /**
   * Handle action result from content script
   */
  private handleActionResult(payload: unknown): { success: boolean } {
    console.log('Action result:', payload);
    // TODO: Process action result and continue task execution
    return { success: true };
  }

  /**
   * Handle page state from content script
   */
  private handlePageState(payload: unknown): { success: boolean } {
    console.log('Page state:', payload);
    // TODO: Update session manager with page state
    return { success: true };
  }

  /**
   * Send message to port
   */
  private sendToPort<T>(
    port: chrome.runtime.Port,
    type: PortMessageType,
    payload: T
  ): void {
    try {
      port.postMessage(createPortMessage(type, payload));
    } catch (error) {
      console.error('Failed to send message to port:', error);
    }
  }

  /**
   * Broadcast message to all connected ports
   */
  broadcast<T>(type: PortMessageType, payload: T): void {
    const message = createPortMessage(type, payload);
    this.activePorts.forEach((port) => {
      try {
        port.postMessage(message);
      } catch (error) {
        console.error('Failed to broadcast to port:', error);
      }
    });
  }

  /**
   * Helper delay function
   */
  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
