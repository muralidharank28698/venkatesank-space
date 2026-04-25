"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Badge from "@/components/atoms/Badge";
import type { ExperienceEntry } from "@/types";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const typeColors: Record<string, "teal" | "blue" | "amber"> = {
  Research: "teal",
  Teaching: "blue",
  Industry: "amber",
};

export default function ExperienceCard({ entry }: { entry: ExperienceEntry }) {
  const [expanded, setExpanded] = useState(false);

  const isCurrent = !entry.endDate;

  return (
    <div
      onClick={() => setExpanded(!expanded)}
      className="group cursor-pointer"
    >
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-6 mb-3">
        {/* Left: Title block */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <Badge color={typeColors[entry.type]}>{entry.type}</Badge>
            {isCurrent && (
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-teal uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
                Current
              </span>
            )}
          </div>

          <h3 className="text-lg md:text-xl font-bold text-navy dark:text-white leading-snug tracking-tight group-hover:text-teal transition-colors duration-300">
            {entry.role}
          </h3>
        </div>

        {/* Right: Meta + Expand */}
        <div className="flex items-center gap-4 sm:pt-1 flex-shrink-0">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-semibold text-slate-600 dark:text-slate-300">
              {entry.organization}
            </div>
            <div className="text-xs text-slate-400 dark:text-slate-500">
              {entry.startDate} — {entry.endDate || "Present"}
            </div>
          </div>
          <button
            className="w-7 h-7 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 group-hover:border-teal group-hover:text-teal transition-all duration-300"
            aria-label="Expand details"
          >
            <ChevronDown
              size={14}
              className={cn(
                "transition-transform duration-300",
                expanded && "rotate-180"
              )}
            />
          </button>
        </div>
      </div>

      {/* Mobile meta (visible only on small screens) */}
      <div className="sm:hidden flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-2">
        <span className="font-medium text-teal">{entry.organization}</span>
        <span className="text-slate-300 dark:text-slate-700">·</span>
        <span className="text-xs">{entry.startDate} — {entry.endDate || "Present"}</span>
      </div>

      {/* Location */}
      <p className="text-xs text-slate-400 dark:text-slate-500 mb-1">
        {entry.location}
      </p>

      {/* Description (always visible) */}
      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-3xl">
        {entry.description}
      </p>

      {/* Expandable details */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-5 mt-5 border-t border-dashed border-slate-200 dark:border-slate-800">
              {/* Bullet points */}
              <ul className="space-y-2.5 mb-5">
                {entry.bullets.map((b, i) => (
                  <li
                    key={i}
                    className="text-sm text-slate-600 dark:text-slate-400 flex gap-3 leading-relaxed"
                  >
                    <span className="text-teal mt-0.5 flex-shrink-0 text-xs">▸</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {entry.skills.map((s) => (
                  <span
                    key={s}
                    className="px-2.5 py-1 rounded-md bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/[0.06] text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
