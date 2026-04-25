"use client";

import { motion } from "framer-motion";
import type { EducationEntry } from "@/types";
import { BookOpen, MapPin, Award } from "lucide-react";

interface EducationCardProps {
  entry: EducationEntry;
  index: number;
  isLast?: boolean;
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const } },
};

export default function EducationCard({ entry, index }: EducationCardProps) {
  return (
    <motion.div
      variants={itemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className="group relative mb-8 last:mb-0"
    >
      {/* Left accent bar on hover */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-full bg-slate-200 dark:bg-slate-800 group-hover:bg-teal transition-colors duration-300" />

      <div className="pl-6 md:pl-8">
        {/* Year chip */}
        <div className="mb-3">
          <span className="inline-block px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800/60 text-[11px] font-mono font-bold text-slate-500 dark:text-slate-400 tracking-wide">
            {entry.startDate} — {entry.endDate}
          </span>
        </div>

        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-6 mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2">
               <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-teal-50 text-teal-700 border border-teal-400/30 dark:bg-teal/10 dark:text-teal-400 dark:border-teal/30">
                {entry.badgeLabel}
              </span>
            </div>

            <h3 className="text-lg md:text-xl font-bold text-navy dark:text-white leading-snug tracking-tight group-hover:text-teal transition-colors duration-300">
              {entry.degree}
            </h3>
            
            <div className="flex flex-wrap items-center gap-y-2 gap-x-4 mt-2">
              <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300 font-semibold text-sm">
                <BookOpen size={14} className="text-teal" />
                <span>{entry.field}</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-sm">
                <MapPin size={14} className="text-teal/70" />
                <span>{entry.institution}</span>
              </div>
            </div>
          </div>
          
          {entry.grade && (
            <div className="flex-shrink-0 sm:pt-1">
               <div className="text-left sm:text-right">
                 <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-0.5">Grade / CGPA</span>
                 <span className="text-sm font-bold text-navy dark:text-teal">{entry.grade.includes(': ') ? entry.grade.split(': ')[1] : entry.grade}</span>
               </div>
            </div>
          )}
        </div>

        {entry.thesis && (
          <div className="mt-4 pt-4 border-t border-dashed border-slate-200 dark:border-slate-800">
            <p className="text-[10px] font-bold text-teal uppercase tracking-[0.2em] mb-2">Research Focus / Thesis</p>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed italic">
              "{entry.thesis}"
            </p>
          </div>
        )}

        {entry.achievements && entry.achievements.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {entry.achievements.map((a, i) => (
              <span 
                key={i} 
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/[0.06] text-[10px] font-semibold text-slate-500 dark:text-slate-400 tracking-wider"
              >
                <Award size={12} className="text-teal" />
                <span>{a}</span>
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
