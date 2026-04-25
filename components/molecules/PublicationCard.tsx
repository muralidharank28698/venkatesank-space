import { motion } from "framer-motion";
import { ExternalLink, BookOpen, Users, Calendar } from "lucide-react";
import Badge from "@/components/atoms/Badge";
import type { Publication } from "@/types";

export default function PublicationCard({ pub }: { pub: Publication }) {
  return (
    <motion.div
      whileHover={{ 
        y: -4, 
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
        borderColor: "rgba(20, 184, 166, 0.3)" 
      }}
      className="group relative h-full p-7 bg-white/70 dark:bg-slate-900/40 backdrop-blur-xl border border-slate-200 dark:border-slate-800/50 rounded-[24px] transition-all duration-500 flex flex-col overflow-hidden"
    >
      {/* SaaS Gloss Effect - Refined to prevent edge bleed */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.05] pointer-events-none" />
      
      <div className="flex-1 flex flex-col gap-5 relative z-10">
        {/* Header: Meta Info */}
        <div className="flex items-center gap-3">
          <div className="px-2 py-0.5 bg-teal/10 border border-teal/20 rounded text-[10px] font-mono font-bold text-teal tracking-wider">
            {pub.year}
          </div>
          <span className="text-slate-300 dark:text-slate-700">•</span>
          <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 font-mono text-[10px] uppercase tracking-[0.1em]">
            <BookOpen size={12} />
            <span className="truncate max-w-[180px]">{pub.journal}</span>
          </div>
        </div>
        
        {/* Body: Title & Authors */}
        <div className="space-y-3">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-[1.4] tracking-tight group-hover:text-teal transition-colors duration-300 line-clamp-3">
            {pub.title}
          </h3>
          
          {pub.coauthors && (
            <div className="flex items-start gap-2 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              <Users size={12} className="mt-0.5 text-slate-400 dark:text-slate-600 flex-shrink-0" />
              <span className="font-medium line-clamp-2">{pub.coauthors}</span>
            </div>
          )}
        </div>
      </div>

      {/* Footer: Actions & Status */}
      <div className="mt-8 pt-5 border-t border-slate-200/50 dark:border-white/[0.05] flex items-center justify-between relative z-10">
        <div className="flex items-center gap-4">
          {pub.doi !== "#" ? (
            <a
              href={pub.doi}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link flex items-center gap-2 text-[11px] font-bold text-teal hover:text-teal-dark transition-colors"
            >
              <span className="border-b border-teal/30 group-hover/link:border-teal transition-colors">READ PAPER</span>
              <ExternalLink size={12} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
            </a>
          ) : (
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
              In Press
            </span>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          <span className="h-1 w-1 rounded-full bg-teal animate-pulse" />
          <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">
            Verified
          </span>
        </div>
      </div>

      {/* Hover Background Accent */}
      <div className="absolute -right-20 -bottom-20 h-40 w-40 bg-teal/5 blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
    </motion.div>
  );
}
