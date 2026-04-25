"use client";

import { motion } from "framer-motion";
import ExperienceCard from "@/components/molecules/ExperienceCard";
import { experience } from "@/lib/data/experience";
import { Briefcase, GraduationCap, FlaskConical, MapPin } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

// Derive stats from data
const totalYears = new Date().getFullYear() - 2020;
const allSkills = [...new Set(experience.flatMap((e) => e.skills))];
const typeCount = {
  Research: experience.filter((e) => e.type === "Research").length,
  Teaching: experience.filter((e) => e.type === "Teaching").length,
  Industry: experience.filter((e) => e.type === "Industry").length,
};

const highlights = [
  { icon: FlaskConical, label: "Research Roles", value: typeCount.Research },
  { icon: GraduationCap, label: "Teaching Roles", value: typeCount.Teaching },
  { icon: Briefcase, label: "Industry Roles", value: typeCount.Industry },
  { icon: MapPin, label: "Countries", value: 2 },
];

export default function ExperienceTimeline() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
      {/* LEFT: Timeline entries */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="lg:col-span-2"
      >
        <div className="space-y-6">
          {experience.map((entry, i) => (
            <motion.div
              key={entry.id}
              variants={itemVariants}
              className="group relative"
            >
              {/* Left accent bar */}
              <div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-full bg-slate-200 dark:bg-slate-800 group-hover:bg-teal transition-colors duration-300" />

              <div className="pl-6 md:pl-8">
                {/* Date chip */}
                <div className="mb-3">
                  <span className="inline-block px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800/60 text-[11px] font-mono font-bold text-slate-500 dark:text-slate-400 tracking-wide">
                    {entry.startDate} — {entry.endDate || "Present"}
                  </span>
                </div>

                {/* Card */}
                <ExperienceCard entry={entry} />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* RIGHT: Sticky sidebar with stats & skills */}
      <motion.aside
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] as const }}
        className="lg:col-span-1"
      >
        <div className="sticky top-28 space-y-8">
          {/* Career Summary Card */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-white/[0.02] p-6">
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-5">
              Career Snapshot
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ y: -2 }}
                  className="text-center p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-100 dark:border-slate-800/50 transition-colors hover:border-teal/30"
                >
                  <item.icon
                    size={18}
                    className="mx-auto mb-2 text-teal"
                  />
                  <div className="text-2xl font-black text-navy dark:text-white leading-none mb-1">
                    {item.value}
                  </div>
                  <div className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    {item.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Years bar */}
            <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800/50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.15em]">
                  Total Experience
                </span>
                <span className="text-sm font-black text-teal">
                  {totalYears}+ yrs
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] as const }}
                  className="h-full rounded-full bg-gradient-to-r from-teal to-teal-400"
                />
              </div>
            </div>
          </div>

          {/* Core Skills */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-white/[0.02] p-6">
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-4">
              Technical Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {allSkills.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.4 + i * 0.04 }}
                  className="px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-white/[0.04] border border-slate-200/60 dark:border-white/[0.06] text-[10px] font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider hover:border-teal/40 hover:text-teal transition-colors cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Locations */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-white/[0.02] p-6">
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-4">
              Locations
            </h3>
            <div className="space-y-3">
              {[
                { code: "AU", place: "Geelong & Melbourne, Australia", org: "Deakin University" },
                { code: "IN", place: "Karaikudi, India", org: "CSIR-CECRI" },
              ].map((loc) => (
                <div key={loc.place} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-teal/10 border border-teal/20 flex items-center justify-center text-[10px] font-black text-teal tracking-wider">
                    {loc.code}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-navy dark:text-slate-200">
                      {loc.place}
                    </div>
                    <div className="text-xs text-slate-400 dark:text-slate-500">
                      {loc.org}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.aside>
    </div>
  );
}
