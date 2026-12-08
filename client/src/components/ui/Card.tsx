import { HTMLAttributes } from 'react';

export function Card({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`bg-white rounded-xl shadow-sm border border-slate-200 p-5 ${className}`} {...props} />;
}