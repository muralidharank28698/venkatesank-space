"use client";

import { motion } from "framer-motion";
import Button from "@/components/atoms/Button";
import { profile } from "@/lib/data/profile";
import { ArrowRight, Mail } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { SiGooglescholar, SiResearchgate, SiOrcid } from "react-icons/si";
import Image from "next/image";

const words = profile.title.split(" ");
const subtitleParts = profile.subtitle.split(": ");

export default function HeroSection() {
  return (
    <section className="relative flex flex-col justify-center px-2 sm:px-6 py-12 md:py-16 overflow-hidden">
      <style jsx global>{`
        .bg-grid-slate-200 {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgb(226 232 240 / 0.4)'%3E%3Cpath d='M0 .5H31.5V32'/%3E%3C/svg%3E");
        }
        .dark .bg-grid-slate-200 {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgb(30 41 59 / 0.2)'%3E%3Cpath d='M0 .5H31.5V32'/%3E%3C/svg%3E");
        }
        .text-gradient {
          background: linear-gradient(to right, #14b8a6, #2DD4BF, #0D9488);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-size: 200% auto;
          animation: textGradient 4s linear infinite;
        }
        @keyframes textGradient {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
      {/* SaaS Background Elements */}
      <div className="absolute inset-0 bg-grid-slate-200 [mask-image:radial-gradient(ellipse_at_center,white,transparent)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-6xl mx-auto w-full flex flex-col md:flex-row items-center gap-12 md:gap-16 relative z-10">
        {/* Left: Text */}
        <div className="flex-1 text-center md:text-left">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-sm font-medium text-teal tracking-widest uppercase mb-4"
          >
            Welcome to my portfolio
          </motion.p>

          <h1
            className="text-3xl sm:text-5xl lg:text-7xl font-extrabold text-navy dark:text-white leading-[1.1] mb-6 tracking-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            <span className="text-gradient">
              {words.map((word, i) => (
                <span key={i} className="inline-block mr-3">
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 + i * 0.05 }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-xl sm:text-2xl text-navy dark:text-slate-200 font-bold mb-2"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {profile.name}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-400 mb-2 max-w-2xl"
          >
            {subtitleParts.length > 1 ? (
              <>
                <span className="font-bold text-navy dark:text-slate-100">Specialization:</span> {subtitleParts[1]}
              </>
            ) : profile.subtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="text-sm text-slate-400 mb-8 max-w-xl"
          >
            {profile.location}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
            className="flex flex-wrap gap-3 justify-center md:justify-start"
          >
            <Button href="/projects" icon={<ArrowRight size={18} />}>
              View My Work
            </Button>
            <Button variant="ghost" href="/contact" icon={<Mail size={18} />}>
              Contact
            </Button>

            <div className="flex items-center gap-3 ml-2">
              <div className="w-px h-8 bg-slate-200 dark:bg-slate-700 hidden sm:block mx-1" />
              <motion.a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-slate-100 text-slate-600 hover:bg-teal hover:text-white transition-all duration-300 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-teal dark:hover:text-white shadow-sm"
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                title="LinkedIn Profile"
              >
                <FaLinkedin size={22} />
              </motion.a>
              <motion.a
                href={profile.googleScholar}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-slate-100 text-slate-600 hover:bg-teal hover:text-white transition-all duration-300 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-teal dark:hover:text-white shadow-sm"
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                title="Google Scholar Profile"
              >
                <SiGooglescholar size={22} />
              </motion.a>
              <motion.a
                href={profile.researchGate}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-slate-100 text-slate-600 hover:bg-teal hover:text-white transition-all duration-300 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-teal dark:hover:text-white shadow-sm"
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                title="ResearchGate Profile"
              >
                <SiResearchgate size={22} />
              </motion.a>
              <motion.a
                href={profile.orcid}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-slate-100 text-slate-600 hover:bg-teal hover:text-white transition-all duration-300 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-teal dark:hover:text-white shadow-sm"
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                title="ORCID Profile"
              >
                <SiOrcid size={22} />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Right: Profile Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex-shrink-0"
        >
          <div className="animate-float">
            <div className="w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 flex items-center justify-center">
              <Image
                src="/memelogo1.png"
                alt="Logo"
                width={400}
                height={400}
                className="w-full h-full object-contain transition-transform duration-500 hover:scale-105"
                priority
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
