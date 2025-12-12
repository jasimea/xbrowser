import { ProviderConfig } from './provider-config';
import { ModelSettings } from './model-settings';

export function SettingsPanel() {
  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <div className="p-4 space-y-6">
        {/* Provider Configuration */}
        <section>
          <h2 className="text-lg font-semibold text-foreground mb-1">
            LLM Providers
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            Configure your AI provider API keys
          </p>
          <ProviderConfig />
        </section>

        {/* Model Settings */}
        <section>
          <h2 className="text-lg font-semibold text-foreground mb-1">
            Agent Models
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            Assign different models to each agent
          </p>
          <ModelSettings />
        </section>

        {/* About */}
        <section className="pt-4 border-t">
          <h2 className="text-sm font-semibold text-foreground mb-2">
            About XBrowser
          </h2>
          <p className="text-xs text-muted-foreground">
            Version 1.0.0
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            AI-powered browser automation with natural language commands.
            Built with LangChain.js and Puppeteer.
          </p>
        </section>
      </div>
    </div>
  );
}
