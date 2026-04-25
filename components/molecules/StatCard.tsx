import AnimatedCounter from "@/components/atoms/AnimatedCounter";
import type { StatItem } from "@/types";

export default function StatCard({ stat }: { stat: StatItem }) {
  return (
    <div className="flex flex-col items-center p-6 text-center">
      <div className="text-3xl md:text-4xl font-bold text-navy dark:text-teal-400" style={{ fontFamily: "var(--font-heading)" }}>
        <AnimatedCounter target={stat.value} suffix={stat.suffix} />
      </div>
      <div className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-1">
        {stat.label}
      </div>
      <div className="text-xs text-slate-400 mt-0.5">{stat.sublabel}</div>
    </div>
  );
}
