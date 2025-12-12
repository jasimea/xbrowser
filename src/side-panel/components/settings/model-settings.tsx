import { useState } from 'react';

interface AgentModel {
  agent: string;
  label: string;
  description: string;
}

const agents: AgentModel[] = [
  {
    agent: 'planner',
    label: 'Planner Agent',
    description: 'Strategic task decomposition (use powerful model)',
  },
  {
    agent: 'navigator',
    label: 'Navigator Agent',
    description: 'Execute browser actions (can use faster/cheaper model)',
  },
  {
    agent: 'validator',
    label: 'Validator Agent',
    description: 'Verify results (can use faster/cheaper model)',
  },
];

const modelOptions = [
  { value: 'openai:gpt-4o', label: 'GPT-4o (OpenAI)' },
  { value: 'openai:gpt-4o-mini', label: 'GPT-4o Mini (OpenAI)' },
  { value: 'anthropic:claude-3-5-sonnet', label: 'Claude 3.5 Sonnet (Anthropic)' },
  { value: 'anthropic:claude-3-5-haiku', label: 'Claude 3.5 Haiku (Anthropic)' },
  { value: 'gemini:gemini-2.0-flash', label: 'Gemini 2.0 Flash (Google)' },
  { value: 'ollama:llama3.2', label: 'Llama 3.2 (Ollama)' },
];

export function ModelSettings() {
  const [models, setModels] = useState<Record<string, string>>({
    planner: 'openai:gpt-4o',
    navigator: 'openai:gpt-4o-mini',
    validator: 'openai:gpt-4o-mini',
  });

  const handleModelChange = (agent: string, value: string) => {
    setModels((prev) => ({ ...prev, [agent]: value }));
  };

  const handleSave = async () => {
    // TODO: Save to storage
    console.log('Saving models:', models);
  };

  return (
    <div className="space-y-4">
      {agents.map(({ agent, label, description }) => (
        <div key={agent}>
          <label
            htmlFor={agent}
            className="block text-sm font-medium text-foreground mb-0.5"
          >
            {label}
          </label>
          <p className="text-xs text-muted-foreground mb-1.5">{description}</p>
          <select
            id={agent}
            value={models[agent] || ''}
            onChange={(e) => handleModelChange(agent, e.target.value)}
            className="w-full px-3 py-2 text-sm border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {modelOptions.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
      ))}

      <button
        onClick={handleSave}
        className="w-full px-4 py-2 text-sm font-medium rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
      >
        Save Model Settings
      </button>
    </div>
  );
}
