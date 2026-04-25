import type { Metadata } from "next";
import PageWrapper from "@/components/templates/PageWrapper";
import SectionLayout from "@/components/templates/SectionLayout";
import Badge from "@/components/atoms/Badge";
import Button from "@/components/atoms/Button";
import { profile } from "@/lib/data/profile";
import { Download, Building2, FlaskConical, BookOpen, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${profile.name} — PhD Biomedical Engineer specializing in additive manufacturing and titanium implants.`,
};

const highlights = [
  { icon: <Building2 size={20} />, label: "Deakin University", sub: "PhD Research" },
  { icon: <FlaskConical size={20} />, label: "CSIR-CECRI", sub: "R&D India" },
  { icon: <BookOpen size={20} />, label: "14+ Publications", sub: "Peer-reviewed" },
  { icon: <Award size={20} />, label: "h-index 9+", sub: "Google Scholar" },
];

const researchAreas = [
  "Metal AM", "Ti Implants", "Surface Modification", "Osseointegration",
  "Bioceramics", "Nanomaterials", "In-vitro Studies", "Antimicrobial Coatings",
  "Scaffold Design", "Pulsed Laser Deposition",
];

export default function AboutPage() {
  return (
    <PageWrapper>
      <SectionLayout title="About Me">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Bio */}
          <div className="lg:col-span-3">
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              {profile.bio}
            </p>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
              Currently based between Puducherry, India and Geelong, Australia, working at the
              intersection of materials science and biomedical engineering. My research focuses on
              creating next-generation implant technologies through advanced additive manufacturing
              and nano-architectured surface engineering.
            </p>
            <Button href="/resume.pdf" icon={<Download size={18} />}>
              Download CV PDF
            </Button>
          </div>

          {/* Highlights */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-3">
            {highlights.map((h) => (
              <div
                key={h.label}
                className="bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-600/30 p-4 text-center hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 mx-auto rounded-lg bg-teal-50 dark:bg-teal/20 flex items-center justify-center text-teal mb-2">
                  {h.icon}
                </div>
                <div className="text-sm font-bold text-navy dark:text-slate-200">{h.label}</div>
                <div className="text-xs text-slate-400">{h.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Research Focus Areas */}
        <div className="mt-16">
          <h3
            className="text-xl font-bold text-navy dark:text-slate-200 mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Research Focus Areas
          </h3>
          <div className="flex flex-wrap gap-2">
            {researchAreas.map((area) => (
              <Badge key={area} color="teal">{area}</Badge>
            ))}
          </div>
        </div>
      </SectionLayout>
    </PageWrapper>
  );
}
