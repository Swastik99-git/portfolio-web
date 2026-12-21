import { Award, Code2, Database, GraduationCap, ShieldCheck, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { certifications } from "@/data/experience";

const highlights = [
  {
    icon: Code2,
    title: "Frontend",
    description:
      "Responsive React interfaces with Tailwind CSS, React Router, Zustand and TanStack Query.",
  },
  {
    icon: Database,
    title: "Backend & data",
    description:
      "REST APIs with Node.js and Express, MongoDB with Mongoose, and PostgreSQL through Supabase.",
  },
  {
    icon: ShieldCheck,
    title: "Reliability & security",
    description:
      "JWT auth, Row Level Security, Zod validation, rate limits and automated tests with Vitest.",
  },
  {
    icon: Sparkles,
    title: "Generative AI (learning)",
    description:
      "LLM APIs, streaming, prompt engineering, structured output and eval sets, learned by building.",
  },
];

export const About = () => {
  return (
    <section id="about" className="relative scroll-mt-20 py-24 md:py-32" aria-labelledby="about-title">
      <div className="container relative z-10 mx-auto px-6">
        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader id="about-title" eyebrow="About me" title="From MERN apps" accent="to AI-enabled products." align="left" />

            <div data-reveal className="-mt-6 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                I&apos;m a full-stack developer who finished an MCA in 2025. My foundation is the MERN
                stack: during my software developer internship at Parnasoft Technology (2024) I built a Society Feedback
                System and a Netflix-style React app, and since then I&apos;ve built and deployed my
                own projects, from a real-time chat app to a cricket management platform for a local
                club running on Supabase and PostgreSQL.
              </p>
              <p>
                Now I&apos;m learning to build AI into real applications, one project at a time. So far
                I&apos;ve shipped a streaming AI chat assistant with a cost meter and an AI email-triage
                tool with prompt versioning and an eval set. Next on my roadmap: tool calling, RAG and
                agents.
              </p>
              <p>
                I care about the parts that make apps dependable: validation, permissions, error
                handling and tests. I&apos;m looking for a junior full-stack role where I can ship
                features and keep learning from a strong team.
              </p>
            </div>

            <div data-reveal className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="glass rounded-2xl p-5">
                <div className="mb-3 flex items-center gap-2 text-primary">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  <span className="text-sm font-semibold uppercase tracking-wider">Education</span>
                </div>
                <p className="font-semibold">MCA · 2023 — 2025</p>
                <p className="text-sm text-muted-foreground">GIFT, Bhubaneswar · CGPA 8.23/10</p>
              </div>
              <div className="glass rounded-2xl p-5">
                <div className="mb-3 flex items-center gap-2 text-primary">
                  <Award className="h-5 w-5" aria-hidden="true" />
                  <span className="text-sm font-semibold uppercase tracking-wider">Certifications</span>
                </div>
                <ul className="space-y-1.5 text-sm">
                  {certifications.map((c) => (
                    <li key={c.name}>
                      <span className="text-foreground">{c.name}</span>
                      <span className="text-muted-foreground"> · {c.issuer}{c.year && `, ${c.year}`}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:mt-24">
            {highlights.map((item) => (
              <div
                key={item.title}
                data-reveal
                className="glass rounded-2xl p-6 transition-colors duration-300 hover:border-primary/40"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <item.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
