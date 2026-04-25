import { cn } from "@/lib/utils/cn";

interface BadgeProps {
  children: React.ReactNode;
  color?: "teal" | "amber" | "blue" | "navy";
  className?: string;
}

const colorMap = {
  teal: "bg-teal-50 text-teal-700 border border-teal-400/30 dark:bg-teal/10 dark:text-teal-400 dark:border-teal/30",
  amber: "bg-amber-50 text-amber border border-amber/30 dark:bg-amber/10 dark:text-amber dark:border-amber/30",
  blue: "bg-blue-50 text-blue-link border border-blue-link/30 dark:bg-blue-600/10 dark:text-blue-link dark:border-blue-600/30",
  navy: "bg-navy/5 text-navy border border-navy/20 dark:bg-white/10 dark:text-slate-200 dark:border-white/20",
};

export default function Badge({ children, color = "teal", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all duration-300 hover:shadow-sm shadow-black/5",
        colorMap[color],
        className
      )}
    >
      {children}
    </span>
  );
}
