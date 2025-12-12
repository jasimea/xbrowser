import { ActionStep } from './action-step';
import type { ActionRecord } from '@shared/types/actions';

export function ActionHistory() {
  // TODO: Get from store
  const actions: ActionRecord[] = [];

  if (actions.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 mb-4 rounded-full bg-muted flex items-center justify-center">
          <svg
            className="w-8 h-8 text-muted-foreground"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        </div>
        <h3 className="text-sm font-medium text-foreground mb-1">
          No actions yet
        </h3>
        <p className="text-xs text-muted-foreground max-w-xs">
          Actions will appear here as the AI agent automates your browser.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto space-y-2">
      {actions.map((action) => (
        <ActionStep key={action.id} action={action} />
      ))}
    </div>
  );
}
