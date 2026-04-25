import SkillGroupComp from "@/components/molecules/SkillGroup";
import { skills } from "@/lib/data/skills";

export default function SkillsGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {skills.map((group, i) => (
        <SkillGroupComp key={group.category} group={group} index={i} />
      ))}
    </div>
  );
}
