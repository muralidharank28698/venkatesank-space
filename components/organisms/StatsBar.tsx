import StatCard from "@/components/molecules/StatCard";
import { stats } from "@/lib/data/stats";

export default function StatsBar() {
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-800 grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-100 dark:divide-slate-800">
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
