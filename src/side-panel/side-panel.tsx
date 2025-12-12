import { useState } from 'react';
import { ChatInterface } from './components/chat/chat-interface';
import { ActionViewer } from './components/actions/action-viewer';
import { SettingsPanel } from './components/settings/settings-panel';

type Tab = 'chat' | 'actions' | 'settings';

export function SidePanel() {
  const [activeTab, setActiveTab] = useState<Tab>('chat');

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b bg-card">
        <h1 className="text-lg font-semibold text-foreground">
          XBrowser
        </h1>
        <nav className="flex gap-1">
          <TabButton
            active={activeTab === 'chat'}
            onClick={() => setActiveTab('chat')}
          >
            Chat
          </TabButton>
          <TabButton
            active={activeTab === 'actions'}
            onClick={() => setActiveTab('actions')}
          >
            Actions
          </TabButton>
          <TabButton
            active={activeTab === 'settings'}
            onClick={() => setActiveTab('settings')}
          >
            Settings
          </TabButton>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        {activeTab === 'chat' && <ChatInterface />}
        {activeTab === 'actions' && <ActionViewer />}
        {activeTab === 'settings' && <SettingsPanel />}
      </main>
    </div>
  );
}

interface TabButtonProps {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

function TabButton({ active, onClick, children }: TabButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
        active
          ? 'bg-primary text-primary-foreground'
          : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
      }`}
    >
      {children}
    </button>
  );
}
