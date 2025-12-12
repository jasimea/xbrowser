import type { ActionRecord } from '@shared/types/actions';

interface ActionStepProps {
  action: ActionRecord;
}

export function ActionStep({ action }: ActionStepProps) {
  const statusColors = {
    pending: 'bg-yellow-500',
    running: 'bg-blue-500 animate-pulse',
    success: 'bg-green-500',
    error: 'bg-red-500',
  };

  return (
    <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
      <div
        className={`w-2 h-2 mt-1.5 rounded-full ${statusColors[action.status]}`}
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-medium text-foreground truncate">
            {action.name}
          </span>
          <span className="text-xs text-muted-foreground shrink-0">
            {formatDuration(action.duration)}
          </span>
        </div>
        {action.description && (
          <p className="text-xs text-muted-foreground mt-0.5 truncate">
            {action.description}
          </p>
        )}
        {action.error && (
          <p className="text-xs text-destructive mt-1">{action.error}</p>
        )}
      </div>
    </div>
  );
}

function formatDuration(ms: number | undefined): string {
  if (!ms) return '';
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(1)}s`;
}
