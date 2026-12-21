import { BookOpen, Layers, Rocket, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { skillGroups } from "@/data/skills";

const styles = {
  core: { icon: Rocket, chip: "border-primary/40 bg-primary/10 text-foreground" },
  working: { icon: Layers, chip: "border-border bg-surface text-foreground/90" },
  ai: { icon: Sparkles, chip: "border-highlight/30 bg-highlight/10 text-foreground/90" },
  next: { icon: BookOpen, chip: "border-dashed border-border bg-transparent text-muted-foreground" },
};

export const Skills = () => (
  <section id="skills" className="relative scroll-mt-20 py-24 md:py-32" aria-labelledby="skills-title">
    <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-primary/5 blur-3xl" aria-hidden="true" />
    <div className="container relative z-10 mx-auto px-6">
      <SectionHeader id="skills-title" eyebrow="Skills" title="What I work with," accent="honestly grouped.">
        Grouped by how much I&apos;ve actually used each one, from tools in several shipped projects
        to topics I&apos;m learning right now.
      </SectionHeader>

      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((group) => {
          const { icon: Icon, chip } = styles[group.id];
          return (
            <div key={group.id} data-reveal className="glass rounded-3xl p-6 md:p-8">
              <div className="mb-5 flex items-start gap-4">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{group.title}</h3>
                  <p className="text-sm text-muted-foreground">{group.description}</p>
                </div>
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className={`rounded-full border px-3.5 py-1.5 text-sm ${chip}`}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default Skills;
