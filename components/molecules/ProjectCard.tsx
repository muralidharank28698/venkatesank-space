"use client";

import { motion } from "framer-motion";
import Badge from "@/components/atoms/Badge";
import type { Project } from "@/types";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.03, y: -4 }}
      className="h-full bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 hover:shadow-xl transition-shadow duration-300 flex flex-col"
    >
      <div className="text-4xl mb-4">{project.icon}</div>
      <h3
        className="text-lg font-bold text-navy dark:text-slate-200 mb-2"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        {project.title}
      </h3>
      <p className="text-sm text-slate-600 dark:text-slate-400 flex-1 mb-4 leading-relaxed">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {project.techStack.map((tech) => (
          <Badge key={tech} color="navy">
            {tech}
          </Badge>
        ))}
      </div>
    </motion.div>
  );
}
