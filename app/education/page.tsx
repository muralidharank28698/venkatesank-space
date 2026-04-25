import type { Metadata } from "next";
import PageWrapper from "@/components/templates/PageWrapper";
import SectionLayout from "@/components/templates/SectionLayout";
import EducationCard from "@/components/molecules/EducationCard";
import { education } from "@/lib/data/education";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Education background of Venkatesan Kesavan — PhD, M.Tech, and B.Tech from Deakin University and Pondicherry University.",
};

export default function EducationPage() {
  return (
    <PageWrapper>
      <SectionLayout title="Education">
        <div className="max-w-4xl mx-auto">
          {education.map((entry, i) => (
            <EducationCard 
              key={entry.id} 
              entry={entry} 
              index={i} 
              isLast={i === education.length - 1} 
            />
          ))}
        </div>
      </SectionLayout>
    </PageWrapper>
  );
}
