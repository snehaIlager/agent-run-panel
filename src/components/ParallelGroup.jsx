import React from 'react';
import TaskCard from './TaskCard';
import { Layers } from 'lucide-react';

export default function ParallelGroup({ groupId, tasks }) {
  const completeCount = tasks.filter(t => t.status === 'complete').length;
  const runningCount = tasks.filter(t => t.status === 'running').length;
  const failedCount = tasks.filter(t => t.status === 'failed').length;
  const prunedCount = tasks.filter(t => t.status === 'cancelled').length;

  return (
    <div className="relative rounded-2xl border border-white/[0.04] bg-white/[0.01] p-6 shadow-2xl">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/10 border border-sky-500/20">
            <Layers className="h-4 w-4 text-sky-400" />
          </div>
          <div>
            <h4 className="text-[11px] font-bold text-sky-500 uppercase tracking-[0.2em] leading-none mb-1.5">Parallel Cluster</h4>
            <div className="flex items-center gap-2 text-[10px] text-slate-500 font-medium">
              <span>Thread: {groupId}</span>
              <span className="h-3 w-[1px] bg-white/10" />
              <div className="flex items-center gap-2">
                {completeCount > 0 && <span className="text-emerald-400">{completeCount} complete</span>}
                {runningCount > 0 && <span className="text-sky-400">{runningCount} running</span>}
                {failedCount > 0 && <span className="text-rose-400">{failedCount} failed</span>}
                {prunedCount > 0 && <span className="text-teal-400">{prunedCount} pruned</span>}
              </div>
            </div>
          </div>
        </div>
        <div className="h-[1px] flex-1 bg-gradient-to-r from-white/[0.06] to-transparent ml-8" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tasks.map(t => (
          <TaskCard key={t.id} task={t} isParallel={true} />
        ))}
      </div>
    </div>
  );
}
