"use client";

import { motion } from "framer-motion";
import Badge from "@/components/atoms/Badge";
import type { SkillGroup as SkillGroupType } from "@/types";

export default function SkillGroup({ group, index }: { group: SkillGroupType; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <h3 className="text-sm font-bold text-navy dark:text-slate-200 uppercase tracking-wide mb-3">
        {group.category}
      </h3>
      <div className="flex flex-wrap gap-2">
        {group.skills.map((skill, i) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.1 + i * 0.05 }}
          >
            <Badge color="teal">{skill}</Badge>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
