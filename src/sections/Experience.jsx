import { Briefcase, GraduationCap } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { experiences } from "@/data/experience";

export const Experience = () => {
  return (
    <section id="experience" className="relative scroll-mt-20 py-24 md:py-32" aria-labelledby="experience-title">
      <div
        className="absolute left-1/4 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="container relative z-10 mx-auto px-6">
        <SectionHeader id="experience-title" eyebrow="Career journey" title="Experience" accent="& education.">
          An internship, a lot of shipped projects, and now a structured move into AI-enabled
          development.
        </SectionHeader>

        <div className="relative mx-auto max-w-5xl">
          <div
            className="timeline-glow absolute bottom-0 left-[5px] top-0 w-[2px] bg-gradient-to-b from-primary/70 via-primary/30 to-transparent md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <ol className="space-y-10 md:space-y-12">
            {experiences.map((exp, idx) => {
              const Icon = exp.education ? GraduationCap : Briefcase;
              const left = idx % 2 === 0;
              return (
                <li key={exp.role} data-reveal className="relative grid gap-8 md:grid-cols-2">
                  <div
                    className="absolute left-[6px] top-6 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-primary ring-4 ring-background md:left-1/2"
                    aria-hidden="true"
                  >
                    {exp.current && (
                      <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-75" />
                    )}
                  </div>

                  <div className={`pl-8 md:pl-0 ${left ? "md:pr-14 md:text-right" : "md:col-start-2 md:pl-14"}`}>
                    <div className="glass rounded-2xl p-6 transition-colors duration-500 hover:border-primary/50">
                      <div className={`flex items-center gap-2 text-sm font-medium text-primary ${left ? "md:justify-end" : ""}`}>
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        {exp.period}
                        {exp.current && (
                          <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider">
                            Now
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2 text-xl font-semibold">{exp.role}</h3>
                      <p className="text-muted-foreground">{exp.company}</p>
                      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{exp.description}</p>
                      {exp.technologies.length > 0 && (
                        <ul className={`mt-4 flex flex-wrap gap-2 ${left ? "md:justify-end" : ""}`}>
                          {exp.technologies.map((tech) => (
                            <li key={tech} className="rounded-full bg-surface px-3 py-1 text-xs text-muted-foreground">
                              {tech}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Experience;
