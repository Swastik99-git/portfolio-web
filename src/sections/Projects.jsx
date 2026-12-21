import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
import { FeaturedProjectCard, ProjectTile } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { categories, projects } from "@/data/projects";

const countFor = (id) =>
  id === "all" ? projects.length : projects.filter((p) => p.categories.includes(id)).length;

export const Projects = () => {
  const [filter, setFilter] = useState("all");
  const visible = projects.filter((p) => filter === "all" || p.categories.includes(filter));
  const featured = visible.filter((p) => p.featured);
  const rest = visible.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative scroll-mt-20 py-24 md:py-32" aria-labelledby="projects-title">
      <div className="absolute right-0 top-1/4 h-96 w-96 rounded-full bg-primary/5 blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-1/4 left-0 h-64 w-64 rounded-full bg-highlight/5 blur-3xl" aria-hidden="true" />

      <div className="container relative z-10 mx-auto px-6">
        <SectionHeader id="projects-title" eyebrow="Projects" title="Things I've built" accent="and shipped.">
          Featured case studies first (my AI projects and strongest full-stack apps), then the rest of
          my work, from real-time apps to frontend experiments.
        </SectionHeader>

        <div
          data-reveal
          className="mb-12 flex flex-wrap justify-center gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setFilter(c.id)}
              aria-pressed={filter === c.id}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                filter === c.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
              }`}
            >
              {c.label} <span className="opacity-70">({countFor(c.id)})</span>
            </button>
          ))}
        </div>

        <div key={filter} className="animate-fade-in">
          {featured.length > 0 && (
            <div className="space-y-8">
              {featured.map((project, idx) => (
                <FeaturedProjectCard key={project.slug} project={project} reverse={idx % 2 === 1} />
              ))}
            </div>
          )}

          {rest.length > 0 && (
            <>
              {featured.length > 0 && (
                <h3 className="mb-6 mt-16 text-center text-xl font-semibold text-muted-foreground">
                  More projects
                </h3>
              )}
              <div className={`grid gap-6 sm:grid-cols-2 ${rest.length % 3 === 0 ? "lg:grid-cols-3" : ""}`}>
                {rest.map((project) => (
                  <ProjectTile key={project.slug} project={project} />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="mt-14 text-center">
          <AnimatedBorderButton href="https://github.com/Swastik99-git" target="_blank" rel="noopener noreferrer">
            Everything on GitHub
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </AnimatedBorderButton>
        </div>
      </div>
    </section>
  );
};

export default Projects;
