import { ActionHistory } from './action-history';

export function ActionViewer() {
  return (
    <div className="flex flex-col h-full p-4">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-foreground">Action History</h2>
        <p className="text-sm text-muted-foreground">
          View and replay previous automation actions
        </p>
      </div>
      <ActionHistory />
    </div>
  );
}
