import { ArrowUpRight, Github, Info, Lock } from "lucide-react";
import { categoryLabels } from "@/data/projects";

const linkBase =
  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary";

export const ProjectLinks = ({ project, compact = false }) => (
  <div className="flex flex-wrap items-center gap-2">
    {project.live && (
      <a
        href={project.live}
        target="_blank"
        rel="noopener noreferrer"
        className={`${linkBase} bg-primary text-primary-foreground hover:bg-primary/90 ${compact ? "px-3 py-1.5 text-xs" : ""}`}
        aria-label={`${project.title} live demo (opens in a new tab)`}
      >
        Live demo <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>
    )}
    {project.github ? (
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className={`${linkBase} border border-border text-foreground hover:border-primary/60 hover:text-primary ${compact ? "px-3 py-1.5 text-xs" : ""}`}
        aria-label={`${project.title} source code on GitHub (opens in a new tab)`}
      >
        <Github className="h-4 w-4" aria-hidden="true" /> Code
      </a>
    ) : (
      <span
        className={`${linkBase} cursor-default border border-dashed border-border text-muted-foreground ${compact ? "px-3 py-1.5 text-xs" : ""}`}
      >
        <Lock className="h-4 w-4" aria-hidden="true" /> Private repo
      </span>
    )}
  </div>
);

const Tags = ({ tags }) => (
  <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
    {tags.map((tag) => (
      <li
        key={tag}
        className="rounded-full border border-border/60 bg-surface px-3 py-1 text-xs font-medium text-muted-foreground"
      >
        {tag}
      </li>
    ))}
  </ul>
);

const CategoryBadges = ({ categories }) => (
  <div className="flex flex-wrap gap-2">
    {categories.map((c) => (
      <span
        key={c}
        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${
          c === "ai" ? "bg-highlight/15 text-highlight" : "bg-primary/10 text-primary"
        }`}
      >
        {categoryLabels[c]}
      </span>
    ))}
  </div>
);

/** Large case-study card: problem → what I built → highlight → result → links. */
export const FeaturedProjectCard = ({ project, reverse }) => (
  <article
    id={`project-${project.slug}`}
    data-reveal
    className="glass scroll-mt-28 overflow-clip rounded-3xl transition-colors duration-500 hover:border-primary/40"
    aria-labelledby={`title-${project.slug}`}
  >
    <div className="grid lg:grid-cols-2">
      <div className={`relative bg-surface ${reverse ? "lg:order-2" : ""}`}>
        <div className="h-full p-4 sm:p-6">
          <div className="overflow-hidden rounded-2xl border border-border/60 shadow-2xl shadow-black/40 lg:sticky lg:top-28">
            <img
              src={project.image}
              alt={project.imageAlt}
              width={project.imageSize[0]}
              height={project.imageSize[1]}
              loading="lazy"
              decoding="async"
              className="h-auto w-full transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-5 p-6 sm:p-8 lg:p-10">
        <div className="space-y-3">
          <CategoryBadges categories={project.categories} />
          <h3 id={`title-${project.slug}`} className="text-2xl font-bold tracking-tight md:text-3xl">
            {project.title}
          </h3>
          <p className="font-serif text-lg italic text-primary">{project.tagline}</p>
        </div>

        <dl className="space-y-4 text-sm leading-relaxed text-muted-foreground md:text-[15px]">
          <div>
            <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-foreground/80">
              Problem
            </dt>
            <dd>{project.problem}</dd>
          </div>
          <div>
            <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-foreground/80">
              What I built
            </dt>
            <dd>
              <ul className="space-y-1.5">
                {project.built.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-foreground/80">
              Engineering highlight
            </dt>
            <dd>{project.highlight}</dd>
          </div>
          <div className="rounded-xl border border-primary/25 bg-primary/5 p-4">
            <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-primary">Result</dt>
            <dd className="text-foreground/90">{project.result}</dd>
          </div>
        </dl>

        <Tags tags={project.tags} />

        <div className="mt-auto space-y-3 pt-2">
          <ProjectLinks project={project} />
          {project.note && (
            <p className="flex items-start gap-2 text-xs text-muted-foreground">
              <Info className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
              {project.note}
            </p>
          )}
        </div>
      </div>
    </div>
  </article>
);

/** Compact card for the rest of the collection. */
export const ProjectTile = ({ project }) => (
  <article
    className="glass group flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
    aria-labelledby={`title-${project.slug}`}
  >
    {project.image ? (
      <div className="relative aspect-video overflow-hidden bg-surface">
        <img
          src={project.image}
          alt={project.imageAlt}
          width={project.imageSize[0]}
          height={project.imageSize[1]}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
      </div>
    ) : (
      <div
        className="relative flex aspect-video items-end overflow-hidden bg-gradient-to-br from-surface via-card to-primary/10 p-5"
        aria-hidden="true"
      >
        <span className="absolute -right-4 -top-6 font-serif text-[7rem] italic leading-none text-primary/10">
          {project.title.charAt(0)}
        </span>
        <span className="relative text-lg font-semibold text-foreground/80">{project.tagline}</span>
      </div>
    )}
    <div className="flex flex-1 flex-col gap-3 p-5">
      <div className="flex items-center justify-between gap-3">
        <CategoryBadges categories={project.categories} />
        <span className="text-xs text-muted-foreground">{project.year}</span>
      </div>
      <h3 id={`title-${project.slug}`} className="text-lg font-semibold group-hover:text-primary">
        {project.title}
      </h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>
      <Tags tags={project.tags} />
      <div className="mt-auto pt-2">
        <ProjectLinks project={project} compact />
      </div>
    </div>
  </article>
);
