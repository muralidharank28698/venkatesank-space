"use client";

import Link from "next/link";
import { ExternalLink, GraduationCap, Mail, MapPin } from "lucide-react";
import { profile } from "@/lib/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Column 1: Profile & Bio */}
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold text-navy dark:text-slate-200 mb-4" style={{ fontFamily: "var(--font-heading)" }}>
              {profile.name}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 max-w-sm leading-relaxed">
              {profile.title}. Dedicated to advancing the field of biomedical engineering through innovative materials research and additive manufacturing.
            </p>
            <div className="flex items-center gap-4">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-teal hover:text-white dark:hover:bg-teal dark:hover:text-white transition-all shadow-sm" aria-label="LinkedIn">
                <ExternalLink size={18} />
              </a>
              <a href={profile.googleScholar} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-teal hover:text-white dark:hover:bg-teal dark:hover:text-white transition-all shadow-sm" aria-label="Google Scholar">
                <GraduationCap size={18} />
              </a>
              <a href={`mailto:${profile.email}`} className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-teal hover:text-white dark:hover:bg-teal dark:hover:text-white transition-all shadow-sm" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-navy dark:text-slate-200 uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-sm text-slate-600 dark:text-slate-400 hover:text-teal transition-colors">About Me</Link></li>
              <li><Link href="/experience" className="text-sm text-slate-600 dark:text-slate-400 hover:text-teal transition-colors">Experience</Link></li>
              <li><Link href="/projects" className="text-sm text-slate-600 dark:text-slate-400 hover:text-teal transition-colors">Research & Publications</Link></li>
              <li><Link href="/education" className="text-sm text-slate-600 dark:text-slate-400 hover:text-teal transition-colors">Education</Link></li>
              <li><Link href="/contact" className="text-sm text-slate-600 dark:text-slate-400 hover:text-teal transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h4 className="text-sm font-bold text-navy dark:text-slate-200 uppercase tracking-wider mb-4">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-teal flex-shrink-0 mt-0.5" />
                <span className="text-sm text-slate-600 dark:text-slate-400 leading-tight">{profile.location}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-teal flex-shrink-0" />
                <a href={`mailto:${profile.email}`} className="text-sm text-slate-600 dark:text-slate-400 hover:text-teal transition-colors break-all">{profile.email}</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500 dark:text-slate-500">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-teal transition-colors">
              Download CV
            </a>
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-teal transition-colors cursor-pointer">
              Back to Top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
