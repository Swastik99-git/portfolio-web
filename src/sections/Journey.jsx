import { ArrowRight, CheckCircle2, CircleDashed, Loader } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { journey } from "@/data/journey";

const statusStyle = {
  done: { label: "Shipped", icon: CheckCircle2, cls: "text-primary border-primary/40 bg-primary/10" },
  next: { label: "Up next", icon: Loader, cls: "text-highlight border-highlight/40 bg-highlight/10" },
  planned: { label: "Planned", icon: CircleDashed, cls: "text-muted-foreground border-border bg-surface" },
};

const done = journey.filter((s) => s.status === "done").length;

export const Journey = () => (
  <section id="journey" className="relative scroll-mt-20 py-24 md:py-32" aria-labelledby="journey-title">
    <div className="container relative z-10 mx-auto px-6">
      <SectionHeader id="journey-title" eyebrow="Learning in public" title="My path to" accent="AI-enabled full stack.">
        I&apos;m following a 10-phase, project-based roadmap: every phase ends with a working, tested
        app. Here&apos;s exactly where I am.
      </SectionHeader>

      <div data-reveal className="mx-auto mb-10 max-w-md">
        <div className="mb-2 flex justify-between text-sm">
          <span className="font-medium">Roadmap progress</span>
          <span className="text-muted-foreground">2 of 10 phases shipped</span>
        </div>
        <div
          className="h-2 overflow-hidden rounded-full bg-surface"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={10}
          aria-valuenow={2}
          aria-label="Roadmap phases shipped"
        >
          <div className="h-full w-[20%] rounded-full bg-gradient-to-r from-primary to-highlight" />
        </div>
      </div>

      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label={`Roadmap phases, ${done} stages shipped`}>
        {journey.map((step) => {
          const s = statusStyle[step.status];
          return (
            <li
              key={step.phase}
              data-reveal
              className={`glass flex flex-col rounded-2xl p-6 ${step.status === "planned" ? "opacity-75" : ""} ${
                step.status === "done" ? "border-primary/30" : ""
              }`}
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="font-serif text-3xl italic text-primary/70">{step.phase}</span>
                <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${s.cls}`}>
                  <s.icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {s.label}
                </span>
              </div>
              <h3 className="mb-1.5 font-semibold">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.topics}</p>
              {step.project && (
                <a
                  href={step.project.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                >
                  See {step.project.name}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  </section>
);

export default Journey;
