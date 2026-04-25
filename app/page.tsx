import HeroSection from "@/components/organisms/HeroSection";
import StatsBar from "@/components/organisms/StatsBar";
import SectionLayout from "@/components/templates/SectionLayout";
import SkillsGrid from "@/components/organisms/SkillsGrid";
import Button from "@/components/atoms/Button";
import { Download, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsBar />

      <SectionLayout title="Technical Expertise">
        <SkillsGrid />
      </SectionLayout>

      {/* CTA Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="text-2xl md:text-3xl font-bold text-navy dark:text-slate-200 mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Interested in Collaboration?
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-lg mx-auto">
            Open to R&D collaborations, academic positions, and industry consulting
            in biomedical engineering and additive manufacturing.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button href="/resume.pdf" icon={<Download size={18} />}>
              Download CV
            </Button>
            <Button variant="outline" href="/contact" icon={<ArrowRight size={18} />}>
              Get in Touch
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
