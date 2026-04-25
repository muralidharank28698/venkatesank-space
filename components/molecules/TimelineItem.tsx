"use client";

import { motion } from "framer-motion";
import ExperienceCard from "./ExperienceCard";
import type { ExperienceEntry } from "@/types";

// TimelineItem is now a thin wrapper — all layout logic lives in ExperienceTimeline
export default function TimelineItem({
  entry,
  index,
}: {
  entry: ExperienceEntry;
  index: number;
}) {
  return <ExperienceCard entry={entry} />;
}
