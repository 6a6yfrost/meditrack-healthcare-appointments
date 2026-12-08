import { ReactNode } from 'react';

export function EmptyState({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="text-center py-12">
      <p className="text-slate-500 text-lg font-medium">{title}</p>
      {description && <p className="text-slate-400 mt-2">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}