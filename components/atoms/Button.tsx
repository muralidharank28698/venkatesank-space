import React from "react";
import { cn } from "@/lib/utils/cn";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
  href?: string;
}

export default function Button({
  variant = "primary",
  size = "md",
  icon,
  href,
  children,
  className,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-teal focus:ring-offset-2";

  const variants = {
    primary:
      "bg-teal text-white hover:bg-teal-dark hover:-translate-y-0.5 hover:shadow-lg",
    ghost:
      "text-navy hover:bg-navy/5 hover:-translate-y-0.5 dark:text-slate-200 dark:hover:bg-white/10",
    outline:
      "border-2 border-navy text-navy hover:bg-navy hover:text-white hover:-translate-y-0.5 dark:border-slate-200 dark:text-slate-200 dark:hover:bg-slate-200 dark:hover:text-navy",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    return (
      <a href={href} className={classes} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
        {children}
        {icon}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
      {icon}
    </button>
  );
}
