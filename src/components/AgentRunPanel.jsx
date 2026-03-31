import React, { useMemo } from 'react';
import { useAgentRun } from '../hooks/useAgentRun';
import RunHeader from './RunHeader';
import TaskList from './TaskList';
import FinalOutput from './FinalOutput';
import { Terminal, AlertCircle, Loader2, ChevronDown, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export default function AgentRunPanel({ fixtureType }) {
  const { events, status, elapsedTime } = useAgentRun(fixtureType);

  const runData = useMemo(() => {
    const data = {
      query: '',
      runId: '',
      status: 'idle',
      tasks: {}, // task_id -> task object
      globalThoughts: [],
      finalOutput: null,
      error: null,
      startTime: null,
      totalTasks: 0,
      completedTasks: 0,
    };

    events.forEach(event => {
      switch (event.type) {
        case 'run_started':
          data.query = event.query;
          data.runId = event.run_id;
          data.status = 'running';
          data.startTime = event.timestamp;
          break;
        
        case 'agent_thought':
          if (event.task_id === 'coordinator' || !event.task_id) {
            data.globalThoughts.push(event);
          } else {
            if (!data.tasks[event.task_id]) {
                data.tasks[event.task_id] = { thoughts: [], toolCalls: [], outputs: [], history: [] };
            }
            data.tasks[event.task_id].thoughts.push(event);
          }
          break;

        case 'task_spawned':
          data.totalTasks += 1;
          data.tasks[event.task_id] = {
            id: event.task_id,
            label: event.label,
            agent: event.agent,
            spawnedBy: event.spawned_by,
            parallelGroup: event.parallel_group,
            dependsOn: event.depends_on,
            status: 'running',
            thoughts: data.tasks[event.task_id]?.thoughts || [],
            toolCalls: data.tasks[event.task_id]?.toolCalls || [],
            outputs: data.tasks[event.task_id]?.outputs || [],
            history: [{ status: 'running', timestamp: event.timestamp }],
            timestamp: event.timestamp
          };
          break;

        case 'tool_call':
          if (data.tasks[event.task_id]) {
            data.tasks[event.task_id].toolCalls.push({
              tool: event.tool,
              input: event.input_summary,
              timestamp: event.timestamp,
              result: null
            });
            // Also log tool calls in history for machine visualization
            data.tasks[event.task_id].history.push({ 
              status: 'tool_call', 
              tool: event.tool, 
              timestamp: event.timestamp 
            });
          }
          break;

        case 'tool_result':
          if (data.tasks[event.task_id]) {
            const toolCall = data.tasks[event.task_id].toolCalls.find(tc => tc.tool === event.tool && !tc.result);
            if (toolCall) {
              toolCall.result = event.output_summary;
              toolCall.resultTimestamp = event.timestamp;
            }
          }
          break;

        case 'partial_output':
          if (data.tasks[event.task_id]) {
            data.tasks[event.task_id].outputs.push({
              content: event.content,
              isFinal: event.is_final,
              qualityScore: event.quality_score,
              timestamp: event.timestamp
            });
          }
          break;

        case 'task_update':
          if (data.tasks[event.task_id]) {
            const prevStatus = data.tasks[event.task_id].status;
            data.tasks[event.task_id].status = event.status;
            data.tasks[event.task_id].error = event.error;
            data.tasks[event.task_id].message = event.message;
            data.tasks[event.task_id].reason = event.reason;
            
            // Track history
            data.tasks[event.task_id].history.push({
              status: event.status,
              error: event.error,
              message: event.message,
              reason: event.reason,
              timestamp: event.timestamp
            });

            if (event.status === 'complete' && prevStatus !== 'complete') {
              data.completedTasks += 1;
            }
          }
          break;

        case 'run_complete':
          data.status = 'complete';
          data.finalOutput = event.output;
          data.completedTasks = data.totalTasks; // Force 100% on complete
          break;

        case 'run_error':
          data.status = 'failed';
          data.error = event.message;
          break;
        
        default:
          break;
      }
    });

    return data;
  }, [events]);

  const progress = runData.totalTasks > 0 
    ? (runData.completedTasks / runData.totalTasks) * 100 
    : 0;

  if (fixtureType === 'none') {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-40 px-4 rounded-[2.5rem] bg-[#0d0d0d] border border-white/[0.04] relative overflow-hidden group shadow-3xl"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.05)_0%,transparent_70%)]" />
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
        
        <div className="relative z-10 flex flex-col items-center text-center">
            <div className="mb-10 relative">
                <div className="absolute inset-0 bg-sky-500/15 blur-[60px] animate-pulse rounded-full" />
                <div className="p-7 rounded-[2rem] bg-white/[0.02] border border-white/[0.08] shadow-inner relative z-10">
                    <Terminal className="w-16 h-16 text-sky-400/80" />
                </div>
            </div>
            <h3 className="text-3xl font-bold text-white tracking-tight mb-4">
                Operational Command <span className="text-sky-500 font-black">Ready</span>
            </h3>
            <p className="text-slate-500 text-lg max-w-sm leading-relaxed font-medium">
                Initialize the multi-agent research pipeline by selecting a simulation from the control bar above.
            </p>
            <div className="mt-12 flex gap-6">
                <div className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04] text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                    Core-Stable
                </div>
                <div className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04] text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
                    <Cpu className="w-3.5 h-3.5 text-slate-600" />
                    v4.8.x
                </div>
            </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-12 pb-40">
      <RunHeader 
        query={runData.query} 
        status={status} 
        elapsedTime={elapsedTime} 
        progress={progress}
      />
      
      <div className="flex flex-col gap-12">
        {runData.globalThoughts.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="group relative"
          >
            <div className="absolute -left-6 top-1/2 -translate-y-1/2 w-4 h-[2px] bg-sky-500/30" />
            <details className="bg-[#0a0a0a] border border-white/[0.06] rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 open:border-sky-500/20" open>
              <summary className="list-none cursor-pointer px-6 py-5 flex items-center justify-between hover:bg-white/[0.02] transition-colors group">
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-lg bg-sky-500/10 border border-sky-500/20">
                      <Loader2 className={`w-3.5 h-3.5 text-sky-400 ${status === 'running' ? 'animate-spin' : ''}`} />
                  </div>
                  <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em]">Coordinator Strategy & Logistics</h4>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-600 group-hover:text-slate-400 transition-all group-open:rotate-180" />
              </summary>
              <div className="px-8 pb-8 pt-2 space-y-5">
                {runData.globalThoughts.map((thought, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    key={i} 
                    className="group/thought flex gap-6"
                  >
                    <div className="mt-2.5 h-1.5 w-1.5 rounded-full bg-sky-500/20 shrink-0 group-hover/thought:bg-sky-500/50 transition-colors" />
                    <p className="text-slate-100 text-[15px] italic font-medium leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                      "{thought.thought}"
                    </p>
                  </motion.div>
                ))}
              </div>
            </details>
          </motion.div>
        )}

        <div className="relative">
          <TaskList tasks={Object.values(runData.tasks)} />
        </div>

        {runData.finalOutput && (
          <FinalOutput output={runData.finalOutput} />
        )}

        {runData.error && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative bg-rose-500/[0.03] border border-rose-500/20 rounded-[2.5rem] p-12 overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5">
                <AlertCircle className="w-64 h-64 text-rose-500" />
            </div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-start gap-8">
              <div className="p-5 rounded-3xl bg-rose-500/10 border border-rose-500/30">
                  <AlertCircle className="w-10 h-10 text-rose-500" />
              </div>
              <div className="flex-1">
                  <h4 className="text-2xl font-black text-rose-400 uppercase tracking-tight mb-3">Orchestration Halted</h4>
                  <p className="text-rose-100/70 text-lg leading-relaxed max-w-2xl font-medium">
                    The autonomous agent pipeline encountered a critical structural error. Some partial data may still be visible above for audit purposes.
                  </p>
                  <div className="mt-8 flex flex-col sm:flex-row gap-8 items-start sm:items-center">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Error context</span>
                      <p className="text-sm font-mono text-rose-300 bg-rose-500/10 px-3 py-1 rounded border border-rose-500/20">{runData.error}</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Process ID</span>
                      <p className="text-sm font-mono text-slate-400">#ERR-TASK-UPSTREAM-VOID</p>
                    </div>
                  </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

