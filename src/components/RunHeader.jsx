import React from 'react';
import { Clock, Play, CheckCircle2, XCircle, Timer, Activity, Zap, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const formatTime = (ms) => {
  const seconds = Math.floor(ms / 1000);
  const milliseconds = Math.floor((ms % 1000) / 100);
  return `${seconds}.${milliseconds}s`;
};

const statusConfig = {
  running: { 
    label: 'Pipeline Active', 
    color: 'text-sky-400', 
    icon: Activity,
    bgColor: 'bg-sky-500/10',
    borderColor: 'border-sky-500/20'
  },
  complete: { 
    label: 'Synthesis Verified', 
    color: 'text-emerald-400', 
    icon: ShieldCheck,
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/20'
  },
  failed: { 
    label: 'System Halted', 
    color: 'text-rose-400', 
    icon: XCircle,
    bgColor: 'bg-rose-500/10',
    borderColor: 'border-rose-500/20'
  },
  idle: {
    label: 'Standby',
    color: 'text-slate-500',
    icon: Zap,
    bgColor: 'bg-white/5',
    borderColor: 'border-white/10'
  }
};

export default function RunHeader({ query, status, elapsedTime, progress }) {
  const current = statusConfig[status] || statusConfig.idle;
  const Icon = current.icon;

  return (
    <motion.div 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative rounded-[2rem] bg-[#0d0d0d] border border-white/[0.06] p-8 md:p-10 shadow-3xl overflow-hidden"
    >
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/5 blur-[100px] rounded-full" />
      
      <div className="relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-10">
          <div className="flex-1 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-sky-500 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Operation Directive</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight leading-tight max-w-3xl">
              {query || "Awaiting research protocol..."}
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-3 px-5 py-2.5 rounded-xl border ${current.color} ${current.bgColor} ${current.borderColor} transition-all duration-500 shadow-lg`}>
              <Icon className={`w-4 h-4 ${status === 'running' ? 'animate-pulse' : ''}`} />
              <span className="text-[11px] font-bold uppercase tracking-widest leading-none">{current.label}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-8 border-t border-white/[0.06]">
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Active Duration</span>
            <div className="flex items-center gap-2.5 text-slate-200 font-mono text-lg font-medium">
              <Timer className="w-4 h-4 text-sky-500/40" />
              {formatTime(elapsedTime)}
            </div>
          </div>
          
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">System Integrity</span>
            <div className="flex items-center gap-2.5 text-emerald-400 font-mono text-lg font-medium">
              <ShieldCheck className="w-4 h-4 opacity-40" />
              <span>OPTIMAL</span>
            </div>
          </div>

          <div className="col-span-2 space-y-3">
            <div className="flex justify-between items-end">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Orchestration Phase</span>
              <span className="text-xs font-mono text-sky-400 font-bold tracking-tighter">{Math.round(progress)}% Complete</span>
            </div>
            <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden border border-white/[0.04] p-[1px]">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-sky-600 via-sky-400 to-sky-600 rounded-full shadow-[0_0_15px_rgba(56,189,248,0.3)]"
                transition={{ duration: 1, ease: "circOut" }}
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

