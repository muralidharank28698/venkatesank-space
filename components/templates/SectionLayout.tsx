import SectionTitle from "@/components/atoms/SectionTitle";

interface SectionLayoutProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export default function SectionLayout({ title, children, className }: SectionLayoutProps) {
  return (
    <section className={`pt-12 pb-16 md:pt-12 md:pb-24 px-4 sm:px-6 ${className || ""}`}>
      <div className="max-w-6xl mx-auto">
        <SectionTitle>{title}</SectionTitle>
        {children}
      </div>
    </section>
  );
}
