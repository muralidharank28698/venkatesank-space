import PageWrapper from "@/components/templates/PageWrapper";
import SectionLayout from "@/components/templates/SectionLayout";
import ContactForm from "@/components/molecules/ContactForm";
import { profile } from "@/lib/data/profile";
import {
  Mail,
  ExternalLink,
  GraduationCap,
  MapPin,
  Briefcase,
  Users,
  Building,
} from "lucide-react";

export const metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name} for R&D collaborations, academic positions, and industry consulting.`,
};

const openTo = [
  { icon: <Users size={16} />, label: "R&D Collaborations" },
  { icon: <Briefcase size={16} />, label: "Academic Positions" },
  { icon: <Building size={16} />, label: "Industry Consulting" },
];

export default function ContactPage() {
  return (
    <PageWrapper>
      <SectionLayout title="Get in Touch">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-600/30 p-6 space-y-5">
              <h3
                className="text-lg font-bold text-navy dark:text-slate-200"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Contact Information
              </h3>

              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400 hover:text-teal transition-colors"
              >
                <Mail size={18} className="text-teal flex-shrink-0" />
                {profile.email}
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400 hover:text-teal transition-colors"
              >
                <ExternalLink size={18} className="text-teal flex-shrink-0" />
                LinkedIn Profile
              </a>

              <a
                href={profile.googleScholar}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400 hover:text-teal transition-colors"
              >
                <GraduationCap size={18} className="text-teal flex-shrink-0" />
                Google Scholar (h-index 8)
              </a>

              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                <MapPin size={18} className="text-teal flex-shrink-0" />
                {profile.location}
              </div>
            </div>

            {/* Open to */}
            <div className="bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-600/30 p-6">
              <h3
                className="text-base font-bold text-navy dark:text-slate-200 mb-4"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Open to:
              </h3>
              <ul className="space-y-3">
                {openTo.map((item) => (
                  <li key={item.label} className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                    <span className="text-teal">{item.icon}</span>
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-600/30 p-6">
            <h3
              className="text-lg font-bold text-navy dark:text-slate-200 mb-6"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Send a Message
            </h3>
            <ContactForm />
          </div>
        </div>
      </SectionLayout>
    </PageWrapper>
  );
}
