"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X, Download, Moon, Sun } from "lucide-react";
import { useTheme } from "@/lib/context/ThemeContext";
import { cn } from "@/lib/utils/cn";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Education", href: "/education" },
  { label: "Contact", href: "/contact" },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Desktop NavBar - Floating Island */}
      <div className="fixed top-0 left-0 right-0 z-50 hidden md:flex justify-center p-4 pointer-events-none">
        <nav
          className={cn(
            "pointer-events-auto transition-all duration-500 ease-out flex items-center gap-2 px-3 py-2 rounded-full border border-slate-200/50 dark:border-slate-700/50 shadow-lg shadow-black/5",
            scrolled 
              ? "bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-slate-200/80 dark:border-slate-700/80" 
              : "bg-white/60 dark:bg-slate-900/60 backdrop-blur-md"
          )}
        >
          <Link href="/" className="pl-1 group flex items-center gap-2" aria-label="Home">
            <div className="w-9 h-9 rounded-full overflow-hidden flex items-center justify-center border border-slate-200 dark:border-slate-800 shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:border-teal/50">
              <Image src="/profile1.png" alt="Profile" width={36} height={36} className="w-full h-full object-contain" />
            </div>
          </Link>

          <div className="flex items-center gap-1">
            <div className="h-4 w-[1px] bg-slate-200 dark:bg-slate-700 mx-2" />
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-300 z-10",
                  pathname === item.href
                    ? "text-navy dark:text-white"
                    : "text-slate-500 dark:text-slate-400 hover:text-navy dark:hover:text-slate-200"
                )}
              >
                {pathname === item.href && (
                  <motion.div
                    layoutId="navPill"
                    className="absolute inset-0 bg-slate-100 dark:bg-slate-800 rounded-full -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-1 ml-1 sm:ml-2">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <div className="h-4 w-[1px] bg-slate-200 dark:bg-slate-700 mx-1" />
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-teal text-white rounded-full hover:bg-teal-dark transition-all hover:scale-[1.02] active:scale-95 shadow-md shadow-teal/20"
            >
              <Download size={14} /> Resume
            </a>
          </div>
        </nav>
      </div>

      {/* Mobile NavBar - Full Width Glass Top Bar */}
      <nav className={cn(
        "fixed top-0 left-0 right-0 z-50 flex md:hidden flex-col transition-all duration-300 border-b",
        scrolled || mobileOpen
          ? "bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-slate-200 dark:border-slate-800 shadow-sm"
          : "bg-transparent border-transparent"
      )}>
        <div className="flex items-center justify-between h-16 px-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm">
              <Image src="/profile1.png" alt="Profile" width={36} height={36} className="w-full h-full object-contain" />
            </div>
          </Link>
          <div className="flex items-center gap-1">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2.5 text-navy dark:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="overflow-hidden"
            >
              <div className="px-6 pb-8 pt-2 flex flex-col gap-3">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "block px-5 py-3.5 text-base font-bold rounded-2xl transition-all",
                        pathname === item.href
                          ? "bg-teal/10 text-teal"
                          : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: navItems.length * 0.05 + 0.2 }}
                  className="mt-4"
                >
                  <a
                    href="/resume.pdf"
                    download
                    className="flex items-center justify-center gap-2 px-4 py-4 bg-teal text-white font-bold rounded-2xl shadow-lg shadow-teal/20 transition-transform active:scale-[0.98]"
                  >
                    <Download size={18} /> Resume
                  </a>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile Backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-[2px] md:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}
