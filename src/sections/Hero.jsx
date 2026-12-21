import { Button } from "@/components/Button";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
import { SocialIcon } from "@/components/SocialIcon";
import { profile, socials } from "@/data/profile";
import { marqueeSkills } from "@/data/skills";
import { ArrowRight, ChevronDown, Download, MapPin } from "lucide-react";

// Fixed once at load, so positions don't jump when React re-renders.
const dots = Array.from({ length: 18 }, (_, i) => ({
  top: `${(i * 53 + 11) % 100}%`,
  left: `${(i * 37 + 7) % 100}%`,
  duration: `${16 + ((i * 7) % 18)}s`,
  delay: `${(i * 0.7) % 5}s`,
}));

const Hero = () => {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src="/hero-bg.webp"
          alt=""
          width="1600"
          height="900"
          fetchPriority="low"
          className="h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />
      </div>

      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {dots.map((d, i) => (
          <span
            key={i}
            className="drift-dot absolute h-1.5 w-1.5 rounded-full bg-primary opacity-50"
            style={{ top: d.top, left: d.left, animationDuration: d.duration, animationDelay: d.delay }}
          />
        ))}
      </div>

      <div className="container relative z-10 mx-auto px-6 pb-28 pt-32 md:pt-36">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-7">
            <div className="animate-fade-in">
              <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-primary sm:text-sm">
                <span className="h-2 w-2 animate-pulse rounded-full bg-primary" aria-hidden="true" />
                {profile.title}
              </span>
            </div>

            <h1
              id="hero-title"
              className="animate-fade-in animation-delay-100 text-balance text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl xl:text-6xl"
            >
              I build full-stack apps
              <br />
              <span className="glow-text text-primary">with React &amp; Node.js,</span>
              <br />
              <span className="font-serif font-normal italic text-foreground/95">
                now with AI inside.
              </span>
            </h1>

            <p className="animate-fade-in animation-delay-200 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              Hi, I&apos;m <strong className="font-semibold text-foreground">Swastik Biswal</strong>, an
              MCA graduate (2025) and MERN developer. I&apos;ve shipped a real-time chat app and a cricket
              management platform for a local club, and I&apos;m now building LLM-powered tools: a
              streaming AI assistant and an AI email-triage dashboard with its own eval set.
            </p>

            <div className="animate-fade-in animation-delay-300 flex flex-wrap gap-4">
              <Button size="lg" href="#projects">
                View my work
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Button>
              <AnimatedBorderButton href={profile.resume} target="_blank" rel="noopener noreferrer">
                <Download className="h-5 w-5" aria-hidden="true" />
                Download CV
              </AnimatedBorderButton>
            </div>

            <div className="animate-fade-in animation-delay-400 flex flex-wrap items-center gap-4">
              <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                {profile.location}
              </span>
              <span className="hidden h-4 w-px bg-border sm:block" aria-hidden="true" />
              <ul className="flex items-center gap-2">
                {socials.map((s) => (
                  <li key={s.id}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${s.label} (opens in a new tab)`}
                      className="glass block rounded-full p-2.5 transition-all duration-300 hover:bg-primary/10 hover:text-primary"
                    >
                      <SocialIcon id={s.id} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="animate-fade-in animation-delay-300 relative mx-auto w-full max-w-sm lg:max-w-md">
            <div
              className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/30 via-transparent to-primary/10 blur-2xl"
              aria-hidden="true"
            />
            <div className="glass glow-border relative rounded-3xl p-2">
              <img
                src="/profile.webp"
                alt="Portrait of Swastik Biswal"
                width="720"
                height="720"
                fetchPriority="high"
                className="aspect-[4/5] w-full rounded-2xl object-cover"
              />

              <div className="glass-strong animate-float absolute -bottom-4 -right-2 rounded-xl px-4 py-3 sm:-right-4">
                <div className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-green-500" aria-hidden="true" />
                  <span className="text-sm font-semibold text-foreground/90">Open to full-time roles</span>
                </div>
              </div>

              <div className="glass-strong animate-float animation-delay-500 absolute -left-2 -top-4 rounded-xl px-4 py-3 sm:-left-4">
                <div className="text-xl font-bold text-primary">8</div>
                <div className="text-xs font-semibold text-foreground/80">live project demos</div>
              </div>
            </div>
          </div>
        </div>

        <div className="animate-fade-in animation-delay-600 mt-20">
          <p className="mb-6 text-center text-sm font-semibold text-muted-foreground">
            Technologies I work with
          </p>
          <div className="marquee-mask relative overflow-hidden">
            <ul className="animate-marquee flex w-max" aria-label="Technologies">
              {[...marqueeSkills, ...marqueeSkills].map((skill, idx) => (
                <li
                  key={idx}
                  aria-hidden={idx >= marqueeSkills.length ? "true" : undefined}
                  className="flex-shrink-0 px-6 py-3 text-lg font-semibold text-muted-foreground/70 md:px-8 md:text-xl"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="animate-fade-in animation-delay-800 absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-primary md:flex"
        aria-label="Scroll to About section"
      >
        <span className="text-xs uppercase tracking-wider">Scroll</span>
        <ChevronDown className="h-6 w-6 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
};

export default Hero;
