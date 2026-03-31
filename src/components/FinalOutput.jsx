import React from 'react';
import { Trophy, FileText, ExternalLink, Quote, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FinalOutput({ output }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-20 mt-12 bg-gradient-to-br from-[#0c0c0d] to-[#080808] border border-sky-500/30 rounded-3xl p-10 shadow-[0_40px_100px_-20px_rgba(56,189,248,0.25)] overflow-hidden"
    >
      {/* Decorative Gradient Background */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-sky-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="flex items-center justify-between mb-10 relative">
        <div className="flex items-center gap-5">
          <div className="flex h-14 w-14 items-center justify-center bg-sky-500/10 border-2 border-sky-500/30 rounded-2xl shadow-[0_0_20px_rgba(56,189,248,0.2)]">
            <Trophy className="h-7 w-7 text-sky-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight leading-none mb-2">Final Research Synthesis</h2>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-sky-400">Intelligence Report Verified</span>
              <Sparkles className="h-3 w-3 text-sky-500/60" />
            </div>
          </div>
        </div>
      </div>

      <div className="relative mb-12">
        <Quote className="absolute -top-6 -left-6 h-20 w-20 text-white/[0.03] -rotate-12 pointer-events-none" />
        <div className="relative rounded-2xl bg-white/[0.02] border border-white/[0.06] p-8 md:p-10 shadow-inner">
          <p className="text-xl md:text-2xl font-medium text-slate-100 leading-[1.6] tracking-tight">
            {output.summary}
          </p>
        </div>
      </div>

      {output.citations && output.citations.length > 0 && (
        <div className="relative pt-8 border-t border-white/[0.06]">
          <div className="flex items-center gap-3 mb-6">
            <FileText className="h-4 w-4 text-slate-500" />
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em]">Data Provenance & Citations</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {output.citations.map((cite, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -4, borderColor: 'rgba(56, 189, 248, 0.4)' }}
                className="flex items-center justify-between p-4 bg-white/[0.03] border border-white/[0.06] rounded-xl transition-all cursor-pointer group shadow-lg"
              >
                <div>
                  <h4 className="text-[13px] font-semibold text-slate-300 group-hover:text-sky-400 transition-colors mb-1 truncate">
                    {cite.title}
                  </h4>
                  <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono italic">
                    <span className="bg-slate-800/80 px-1.5 rounded">{cite.source}</span>
                    <span>•</span>
                    <span>Page {cite.page}</span>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-slate-700 group-hover:text-sky-500 transition-colors opacity-0 group-hover:opacity-100" />
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
