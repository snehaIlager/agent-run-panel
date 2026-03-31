import React, { useState, useEffect } from 'react';
import { 
  Bot, 
  Cpu, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  XSquare, 
  RotateCcw, 
  Zap, 
  ChevronRight,
  Database,
  Search,
  FileSearch,
  MessageSquare,
  AlertCircle,
  Eye,
  EyeOff,
  History,
  Terminal,
  Activity,
  ArrowRight,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';
import DependencyPill from './DependencyPill';

const statusConfig = {
  running: { icon: Clock, color: 'text-sky-400', label: 'Running', bgColor: 'bg-sky-400/5', borderColor: 'border-sky-500/20', shadow: 'shadow-sky-500/20' },
  complete: { icon: CheckCircle2, color: 'text-emerald-400', label: 'Complete', bgColor: 'bg-emerald-400/5', borderColor: 'border-emerald-500/20', shadow: 'shadow-emerald-500/20' },
  failed: { icon: XSquare, color: 'text-rose-500', label: 'Failed', bgColor: 'bg-rose-500/5', borderColor: 'border-rose-500/40', shadow: 'shadow-rose-500/20' },
  cancelled: { icon: Zap, color: 'text-teal-400', label: 'Cancelled', bgColor: 'bg-teal-400/5', borderColor: 'border-teal-500/20', shadow: 'shadow-teal-500/20' },
  retrying: { icon: RotateCcw, color: 'text-amber-500', label: 'Retrying', bgColor: 'bg-amber-500/5', borderColor: 'border-amber-500/40', shadow: 'shadow-amber-500/20' },
  tool_call: { icon: Terminal, color: 'text-indigo-400', label: 'Tooling', bgColor: 'bg-indigo-400/5', borderColor: 'border-indigo-500/20', shadow: 'shadow-indigo-500/20' }
};

const toolIcons = {
  sec_edgar_search: Search,
  filing_analyzer: FileSearch,
  market_api: Database,
  default: Cpu
};

// --- Sub-components ---

const StatusTimeline = ({ history }) => {
  return (
    <div className="flex items-center gap-1.5 p-1 bg-black/40 rounded-lg border border-white/5 w-fit shadow-inner">
      {history.map((h, i) => {
        const cfg = statusConfig[h.status] || statusConfig.running;
        const Icon = cfg.icon;
        return (
          <div key={i} className="flex items-center gap-1.5">
            {i > 0 && <ArrowRight className="w-2.5 h-2.5 text-slate-700" />}
            <div 
              title={`${h.status} at ${new Date(h.timestamp).toLocaleTimeString()}`} 
              className={clsx(
                "p-1 rounded-md transition-all duration-300 border",
                cfg.color,
                cfg.borderColor,
                cfg.bgColor,
                h.status === 'running' && "pulse-ring"
              )}
            >
              <Icon className="w-2.5 h-2.5" />
            </div>
          </div>
        );
      })}
    </div>
  );
};

const StreamingContent = ({ content, isFinal }) => {
  return (
    <div className={clsx(
      "font-mono text-[11px] leading-relaxed relative",
      !isFinal && "streaming-cursor text-slate-300"
    )}>
      {content}
    </div>
  );
};

// --- Main TaskCard ---

export default function TaskCard({ task, isParallel = false }) {
  const [showThoughts, setShowThoughts] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [showLog, setShowLog] = useState(false);
  
  const currentStatus = statusConfig[task.status] || statusConfig.running;
  const isCancelledSufficient = task.status === 'cancelled' && task.reason === 'sufficient_data';
  const latestOutput = task.outputs[task.outputs.length - 1];
  const historyOutputs = task.outputs.slice(0, -1);

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={clsx(
        "group relative flex flex-col overflow-hidden rounded-xl border bg-[#0d0d0d] transition-all duration-300",
        task.status === 'running' ? "border-sky-500/30 shadow-[0_0_20px_-5px_rgba(56,189,248,0.15)]" : "border-white/[0.06] hover:border-white/[0.12] shadow-xl",
        isParallel ? "p-4" : "p-5"
      )}
    >
      {/* Subtle indicator for active status */}
      {task.status === 'running' && (
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-sky-500/50 to-transparent animate-shimmer" style={{ backgroundSize: '200% 100%' }} />
      )}

      {/* Header section */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div className={clsx(
            "flex h-9 w-9 items-center justify-center rounded-lg border transition-all duration-500",
            task.status === 'running' ? "bg-sky-500/10 border-sky-500/30 text-sky-400" : "bg-white/[0.03] border-white/[0.08] text-slate-400"
          )}>
            <Bot className="h-4.5 w-4.5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-[13px] font-semibold text-slate-100 tracking-tight leading-none">
                {task.label}
              </h3>
              <StatusTimeline history={task.history} />
            </div>
            <div className="mt-1.5 flex items-center gap-3">
              <div className="flex items-center gap-1.5 rounded-full bg-white/[0.05] border border-white/[0.08] px-2 py-0.5">
                <Cpu className="h-2.5 w-2.5 text-slate-500" />
                <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">{task.agent}</span>
              </div>
              {task.dependsOn?.length > 0 && (
                <div className="flex items-center gap-1">
                  {task.dependsOn.map(depId => (
                    <DependencyPill key={depId} taskId={depId} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button 
            onClick={() => setShowLog(!showLog)}
            className={clsx(
              "flex h-7 w-7 items-center justify-center rounded-md border transition-all",
              showLog ? "bg-white/10 border-white/20 text-white" : "bg-transparent border-white/[0.06] text-slate-500 hover:text-slate-300 hover:bg-white/[0.05]"
            )}
            title="Toggle Process Log"
          >
            <Activity className="h-3.5 w-3.5" />
          </button>
          <button 
            onClick={() => setShowThoughts(!showThoughts)}
            className={clsx(
              "flex h-7 w-7 items-center justify-center rounded-md border transition-all",
              showThoughts ? "bg-white/10 border-white/20 text-white" : "bg-transparent border-white/[0.06] text-slate-500 hover:text-slate-300 hover:bg-white/[0.05]"
            )}
            title="Toggle Agent Reasoning"
          >
            <MessageSquare className="h-3.5 w-3.5" />
          </button>
          
          <div className={clsx(
            "ml-1 flex items-center gap-1.5 px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border",
            currentStatus.color,
            currentStatus.borderColor,
            currentStatus.bgColor
          )}>
            {isCancelledSufficient ? (
              <>
                <Zap className="h-3 w-3" />
                <span>Pruned</span>
              </>
            ) : (
              <>
                <currentStatus.icon className={clsx("h-3 w-3", task.status === 'running' && "animate-spin")} />
                <span>{currentStatus.label}</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Internal Log (Detailed machine timeline replacement) */}
      <AnimatePresence>
        {showLog && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mb-4 overflow-hidden border-t border-white/[0.06] pt-4"
          >
            <div className="space-y-2 rounded-lg bg-black/40 p-3 font-mono text-[10px] leading-relaxed text-slate-500 border border-white/[0.04]">
              {task.history.map((h, i) => (
                <div key={i} className="flex gap-3">
                  <span className="text-slate-700">[{new Date(h.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}]</span>
                  <span className={clsx(
                     h.status === 'failed' ? "text-rose-500" : 
                     h.status === 'complete' ? "text-emerald-500" :
                     h.status === 'retrying' ? "text-amber-500" :
                     "text-sky-400"
                  )}>{h.status.toUpperCase()}</span>
                  <span>{h.message || (h.status === 'running' ? 'Process initialized' : h.status === 'complete' ? 'Task validated successfully' : '')}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {/* Agent Reasoning Section */}
        {showThoughts && task.thoughts.length > 0 && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mb-4 overflow-hidden"
          >
            <div className="rounded-xl bg-sky-500/[0.03] border border-sky-500/10 p-4">
              <div className="flex items-center gap-2 mb-2 text-[10px] font-bold text-sky-500/60 uppercase tracking-widest">
                <Search className="h-3 w-3" />
                <span>Internal Reasoning</span>
              </div>
              <div className="space-y-3">
                {task.thoughts.map((thought, i) => (
                  <p key={i} className="text-xs text-slate-400 italic leading-relaxed pl-3 border-l border-sky-500/20">
                    "{thought.thought}"
                  </p>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tool usage area */}
      {task.toolCalls.length > 0 && (
        <div className="mb-4 space-y-2">
          {task.toolCalls.map((tc, i) => {
            const ToolIcon = toolIcons[tc.tool] || toolIcons.default;
            return (
              <div key={i} className="rounded-lg bg-white/[0.02] border border-white/[0.04] overflow-hidden">
                <div className="flex items-center justify-between px-3 py-2 bg-white/[0.04]">
                  <div className="flex items-center gap-2">
                    <ToolIcon className="h-3 w-3 text-indigo-400" />
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">{tc.tool}</span>
                  </div>
                </div>
                <div className="p-3 text-[10px] font-mono">
                  <div className="flex gap-2">
                    <span className="text-indigo-400/60 shrink-0">IN:</span>
                    <span className="text-slate-400 line-clamp-1">{tc.input}</span>
                  </div>
                  {tc.result && (
                    <div className="mt-2 flex gap-2 border-t border-white/[0.04] pt-2">
                      <span className="text-emerald-400/60 shrink-0">OUT:</span>
                      <span className="text-slate-300 line-clamp-2">{tc.result}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Partial Output Area (Collapsible History) */}
      {latestOutput && (
        <div className="space-y-3">
          {historyOutputs.length > 0 && (
            <div>
              <button 
                onClick={() => setShowHistory(!showHistory)}
                className="flex items-center gap-2 text-[10px] font-bold text-slate-600 hover:text-slate-400 transition-colors uppercase tracking-widest"
              >
                <History className="h-3 w-3" />
                <span>{showHistory ? "Hide" : "Show"} previous updates ({historyOutputs.length})</span>
              </button>
              <AnimatePresence>
                {showHistory && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="mt-2 space-y-2 overflow-hidden border-l border-white/[0.06] ml-1.5 pl-3"
                  >
                    {historyOutputs.map((out, i) => (
                      <div key={i} className="text-[11px] text-slate-500 italic first-letter:uppercase">
                        {out.content}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          <div className={clsx(
            "relative rounded-xl border p-4 transition-all duration-500",
            latestOutput.isFinal ? "bg-emerald-500/[0.04] border-emerald-500/20" : "bg-sky-500/[0.04] border-sky-500/20"
          )}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className={clsx("h-1.5 w-1.5 rounded-full", latestOutput.isFinal ? "bg-emerald-400" : "bg-sky-400 animate-pulse")} />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                  {latestOutput.isFinal ? "Finalized Result" : "Streaming Intelligence"}
                </span>
              </div>
              {latestOutput.qualityScore !== null && (
                <div className="flex items-center gap-1.5 px-1.5 py-0.5 rounded-md bg-black/40 border border-white/[0.06]">
                  <span className="text-[8px] font-bold text-slate-600 uppercase">QA</span>
                  <span className="text-[10px] font-bold text-emerald-400">{(latestOutput.qualityScore * 100).toFixed(0)}%</span>
                </div>
              )}
            </div>
            <StreamingContent content={latestOutput.content} isFinal={latestOutput.isFinal} />
          </div>
        </div>
      )}

      {/* Card Error Banner */}
      {task.error && (
         <div className="mt-4 flex gap-3 rounded-lg bg-rose-500/10 border border-rose-500/20 p-3">
            <AlertCircle className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-[11px] font-bold text-rose-400 uppercase tracking-wider">Operational Halted</p>
              <p className="text-xs text-rose-300 leading-relaxed font-medium">{task.error}</p>
            </div>
         </div>
      )}
    </motion.div>
  );
}


