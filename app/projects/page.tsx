"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageWrapper from "@/components/templates/PageWrapper";
import SectionLayout from "@/components/templates/SectionLayout";
import ProjectCard from "@/components/molecules/ProjectCard";
import PublicationCard from "@/components/molecules/PublicationCard";
import RecentWorksSlider from "@/components/molecules/RecentWorksSlider";
import { projects } from "@/lib/data/projects";
import { publications, publicationYears } from "@/lib/data/publications";
import { profile } from "@/lib/data/profile";
import { cn } from "@/lib/utils/cn";
import { GraduationCap, Library, Fingerprint } from "lucide-react";

export default function ProjectsPage() {
  const [activeTab, setActiveTab] = useState<"projects" | "publications">("projects");
  const [filterYear, setFilterYear] = useState<number | null>(null);

  const filteredPubs = filterYear
    ? publications.filter((p) => p.year === filterYear)
    : publications;

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <PageWrapper>
      {/* Immersive Marquee Intro */}

      <SectionLayout title="Research Portfolio">
        <div className="mb-12">
          <RecentWorksSlider />
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-500 dark:text-slate-400 leading-[1.8] text-base md:text-lg mb-6 tracking-wide"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              A comprehensive overview of{" "}
              <span className="text-navy dark:text-white font-semibold">additive manufacturing research</span>,{" "}
              <span className="text-navy dark:text-white font-semibold">patient-specific implant designs</span>,
              and peer-reviewed scientific contributions at the intersection of{" "}
              <span className="italic text-teal">engineering</span> and{" "}
              <span className="italic text-teal">medicine</span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href={profile.googleScholar}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:border-teal hover:text-teal transition-all shadow-sm shadow-black/5"
              >
                <GraduationCap size={16} />
                Google Scholar
              </a>
              <a
                href={profile.researchGate}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:border-teal hover:text-teal transition-all shadow-sm shadow-black/5"
              >
                <Library size={16} />
                ResearchGate
              </a>
              <a
                href={profile.orcid}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:border-teal hover:text-teal transition-all shadow-sm shadow-black/5"
              >
                <Fingerprint size={16} />
                ORCID
              </a>
            </motion.div>
          </div>
        </div>

        {/* Professional Tab Switcher - Minimalist SaaS Style */}
        <div className="relative flex items-center gap-8 mb-10 border-b border-slate-200 dark:border-white/[0.05] w-full">
          {(["projects", "publications"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "relative py-4 text-sm font-bold transition-all duration-300 capitalize cursor-pointer tracking-tight",
                activeTab === tab
                  ? "text-teal"
                  : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              <span className="relative z-10">{tab}</span>
              {activeTab === tab && (
                <motion.div
                  layoutId="activeTabUnderline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal shadow-[0_-4px_12px_rgba(20,184,166,0.5)]"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "projects" && (
            <motion.div
              key="projects-grid"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {projects.map((p) => (
                <motion.div key={p.id} variants={itemVariants} className="h-full">
                  <ProjectCard project={p} />
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === "publications" && (
            <motion.div
              key="publications-list"
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={containerVariants}
              className="w-full"
            >
              {/* Professional Filter Bar - Left Aligned Flat Style */}
              <motion.div
                variants={itemVariants}
                className="relative w-full mb-12"
              >
                <div className="flex flex-wrap items-center justify-start gap-2 p-1 bg-slate-100/30 dark:bg-white/[0.02] rounded-2xl md:rounded-full  border-slate-200/50 dark:border-white/[0.05] w-fit shadow-none">
                  <button
                    onClick={() => setFilterYear(null)}
                    className={cn(
                      "relative px-5 py-2 text-[11px] font-bold tracking-tight rounded-xl md:rounded-full transition-all duration-300 z-10 cursor-pointer whitespace-nowrap",
                      filterYear === null
                        ? "text-white"
                        : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
                    )}
                  >
                    {filterYear === null && (
                      <motion.div
                        layoutId="activeYearPill"
                        className="absolute inset-0 bg-teal rounded-xl md:rounded-full shadow-none"
                        transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                      />
                    )}
                    <span className="relative z-10">All Work</span>
                  </button>
                  {publicationYears.map((year) => (
                    <button
                      key={year}
                      onClick={() => setFilterYear(year)}
                      className={cn(
                        "relative px-5 py-2 text-[11px] font-bold tracking-tight rounded-xl md:rounded-full transition-all duration-300 z-10 cursor-pointer whitespace-nowrap",
                        filterYear === year
                          ? "text-white"
                          : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
                      )}
                    >
                      {filterYear === year && (
                        <motion.div
                          layoutId="activeYearPill"
                          className="absolute inset-0 bg-teal rounded-xl md:rounded-full shadow-none"
                          transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                        />
                      )}
                      <span className="relative z-10">{year}</span>
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Publication Grid with Staggered Entry */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredPubs.map((pub) => (
                  <motion.div key={pub.id} variants={itemVariants} className="h-full">
                    <PublicationCard pub={pub} />
                  </motion.div>
                ))}
              </div>

              <motion.p variants={itemVariants} className="text-[11px] font-mono text-slate-400 mt-12 uppercase tracking-widest">
                Showing {filteredPubs.length} of {publications.length} peer-reviewed contributions
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </SectionLayout>
    </PageWrapper>
  );
}
