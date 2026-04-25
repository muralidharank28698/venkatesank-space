import type { Metadata } from "next";
import PageWrapper from "@/components/templates/PageWrapper";
import SectionLayout from "@/components/templates/SectionLayout";
import ExperienceTimeline from "@/components/organisms/ExperienceTimeline";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience of Venkatesan Kesavan — Research, Teaching, and Industry roles at Deakin University and CSIR-CECRI.",
};

export default function ExperiencePage() {
  return (
    <PageWrapper>
      <SectionLayout title="Experience">
        <ExperienceTimeline />
      </SectionLayout>
    </PageWrapper>
  );
}
