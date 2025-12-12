/**
 * Background Service Worker
 * Main entry point for the extension's background logic
 */

import { MessageHandler } from './message-handler';

// Initialize message handler
const messageHandler = new MessageHandler();

// Set up side panel behavior
chrome.sidePanel
  .setPanelBehavior({ openPanelOnActionClick: true })
  .catch((error) => console.error('Failed to set panel behavior:', error));

// Handle extension icon click
chrome.action.onClicked.addListener(async (tab) => {
  if (tab.id) {
    await chrome.sidePanel.open({ tabId: tab.id });
  }
});

// Handle tab changes
chrome.tabs.onActivated.addListener(async (activeInfo) => {
  console.log('Tab activated:', activeInfo.tabId);
  // TODO: Update session manager with new tab
});

// Handle navigation
chrome.webNavigation.onCompleted.addListener(async (details) => {
  if (details.frameId === 0) {
    console.log('Navigation completed:', details.url);
    // TODO: Update session manager with navigation
  }
});

// Handle messages from content scripts
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  messageHandler.handleMessage(message, sender).then(sendResponse);
  return true; // Keep channel open for async response
});

// Handle port connections from side panel
chrome.runtime.onConnect.addListener((port) => {
  console.log('Port connected:', port.name);
  messageHandler.handlePortConnection(port);
});

console.log('XBrowser background service worker initialized');
