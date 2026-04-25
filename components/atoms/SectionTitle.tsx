"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils/cn";

interface SectionTitleProps {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}

export default function SectionTitle({
  children,
  className,
  as: Tag = "h2",
}: SectionTitleProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("mb-10", className)}>
      {/* Label */}
      <span
        className={cn(
          "inline-block text-[11px] font-bold uppercase tracking-[0.25em] text-teal mb-3 transition-all duration-700",
          visible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-2"
        )}
      >
        Section
      </span>

      {/* Title */}
      <Tag
        className={cn(
          "text-3xl md:text-4xl font-black text-navy dark:text-white tracking-tight leading-tight transition-all duration-700 delay-100",
          visible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-3"
        )}
        style={{ fontFamily: "var(--font-heading)" }}
      >
        {children}
      </Tag>

      {/* Animated accent line */}
      <div
        className={cn(
          "mt-4 h-[3px] rounded-full bg-gradient-to-r from-teal to-teal-400 transition-all duration-1000 delay-300",
          visible ? "w-12 opacity-100" : "w-0 opacity-0"
        )}
      />
    </div>
  );
}
