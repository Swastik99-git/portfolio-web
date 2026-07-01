const experiences = [
  {
    period: "2026 — Present",
    role: "Full Stack Developer",
    company: "Self-Driven",
    description:
      "Building modern full-stack applications using React, Supabase, and Node.js while continuously improving backend development, authentication, database design, API integration, and deployment skills.",
    technologies: [
      "React",
      "JavaScript",
      "Supabase",
      "Node.js",
      "Git",
      "Tailwind CSS",
    ],
    current: true,
  },
  {
    period: "May 2025 — Jul 2025",
    role: "MERN Stack Intern",
    company: "Parnasoft Technology Pvt. Ltd.",
    description:
      "Developed full-stack web applications using the MERN stack. Built a Society Feedback System and a Netflix-inspired React application, implementing REST APIs, authentication, responsive UI, and database integration.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "REST API",
    ],
    current: false,
  },
  {
    period: "2026",
    role: "Full Stack Project – FindYourPlace",
    company: "Personal Project",
    description:
      "Built a modern travel discovery platform with React and Supabase where users can create accounts, explore destinations, save favourite places, and securely manage travel memories using authentication and a PostgreSQL database.",
    technologies: [
      "React",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS",
      "JavaScript",
    ],
    current: false,
  },
  {
    period: "2026",
    role: "Frontend Project – CineSearch",
    company: "Personal Project",
    description:
      "Created a responsive movie discovery application using the TMDB API with search, trending movies, detailed information pages, and a clean modern interface focused on performance and user experience.",
    technologies: [
      "React",
      "TMDB API",
      "JavaScript",
      "Tailwind CSS",
      "Vite",
    ],
    current: false,
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/4 w-96
       h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span
            className="text-secondary-foreground text-sm
           font-medium tracking-wider uppercase animate-fade-in"
          >
            Career Journey
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold
           mt-4 mb-6 animate-fade-in animation-delay-100
            text-secondary-foreground"
          >
            Experience{" "}
            <span className="font-serif italic font-normal text-white">
              {" "}
              in Progress.
            </span>
          </h2>

          <p
            className="text-muted-foreground
           animate-fade-in animation-delay-200"
          >
            A journey of learning, building real-world projects, and growing
            into a full-stack developer.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2 shadow-[0_0_25px_rgba(32,178,166,0.8)]" />

          {/* Experience Items */}
          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="relative grid md:grid-cols-2 gap-8 animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 150}ms` }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10">
                  {exp.current && (
                    <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
                  )}
                </div>

                {/* Content */}
                <div
                  className={`pl-8 md:pl-0 ${
                    idx % 2 === 0
                      ? "md:pr-16 md:text-right"
                      : "md:col-start-2 md:pl-16"
                  }`}
                >
                  <div
                    className={`glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500`}
                  >
                    <span className="text-sm text-primary font-medium">
                      {exp.period}
                    </span>
                    <h3 className="text-xl font-semibold mt-2">{exp.role}</h3>
                    <p className="text-muted-foreground">{exp.company}</p>
                    <p className="text-sm text-muted-foreground mt-4">
                      {exp.description}
                    </p>
                    <div
                      className={`flex flex-wrap gap-2 mt-4 ${
                        idx % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >
                      {exp.technologies.map((tech, techIdx) => (
                        <span
                          key={techIdx}
                          className="px-3 py-1 bg-surface text-xs rounded-full text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
