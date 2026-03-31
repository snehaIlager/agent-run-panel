import React from 'react';
import { Link2 } from 'lucide-react';

export default function DependencyPill({ taskId }) {
  return (
    <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-800/60 border border-white/10 hover:border-sky-500/30 hover:bg-slate-800 transition-all cursor-default group/pill shadow-sm">
      <Link2 className="w-2.5 h-2.5 text-slate-500 group-hover/pill:text-sky-400 transition-colors" />
      <span className="text-[9px] font-bold text-slate-400 group-hover/pill:text-slate-200 transition-colors tracking-tighter">
        {taskId}
      </span>
    </div>
  );
}
