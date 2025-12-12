import { useState } from 'react';

interface ProviderKey {
  provider: string;
  label: string;
  placeholder: string;
}

const providers: ProviderKey[] = [
  {
    provider: 'openai',
    label: 'OpenAI',
    placeholder: 'sk-...',
  },
  {
    provider: 'anthropic',
    label: 'Anthropic',
    placeholder: 'sk-ant-...',
  },
  {
    provider: 'gemini',
    label: 'Google Gemini',
    placeholder: 'AI...',
  },
  {
    provider: 'ollama',
    label: 'Ollama (Local)',
    placeholder: 'http://localhost:11434',
  },
];

export function ProviderConfig() {
  const [keys, setKeys] = useState<Record<string, string>>({});
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({});

  const handleKeyChange = (provider: string, value: string) => {
    setKeys((prev) => ({ ...prev, [provider]: value }));
  };

  const toggleShowKey = (provider: string) => {
    setShowKeys((prev) => ({ ...prev, [provider]: !prev[provider] }));
  };

  const handleSave = async () => {
    // TODO: Save to encrypted storage
    console.log('Saving keys:', keys);
  };

  return (
    <div className="space-y-4">
      {providers.map(({ provider, label, placeholder }) => (
        <div key={provider}>
          <label
            htmlFor={provider}
            className="block text-sm font-medium text-foreground mb-1"
          >
            {label}
          </label>
          <div className="relative">
            <input
              id={provider}
              type={showKeys[provider] ? 'text' : 'password'}
              value={keys[provider] || ''}
              onChange={(e) => handleKeyChange(provider, e.target.value)}
              placeholder={placeholder}
              className="w-full px-3 py-2 pr-10 text-sm border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <button
              type="button"
              onClick={() => toggleShowKey(provider)}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground"
            >
              {showKeys[provider] ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      ))}

      <button
        onClick={handleSave}
        className="w-full px-4 py-2 text-sm font-medium rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
      >
        Save API Keys
      </button>
    </div>
  );
}
