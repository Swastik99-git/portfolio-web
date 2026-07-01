import { Code2, Database, ShieldCheck, Rocket } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "React & Frontend",
    description:
      "Building fast, responsive, and modern user interfaces using React, JavaScript, Tailwind CSS, and Vite.",
  },
  {
    icon: Database,
    title: "Backend & Database",
    description:
      "Developing scalable backend solutions with Node.js, Express.js, Supabase, and PostgreSQL.",
  },
  {
    icon: ShieldCheck,
    title: "Authentication & APIs",
    description:
      "Implementing secure authentication, REST APIs, Supabase Auth, and database integration for real-world applications.",
  },
  {
    icon: Rocket,
    title: "Modern Development",
    description:
      "Creating production-ready projects using Git, responsive design, clean architecture, and deployment best practices.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Building modern
              <span className="font-serif italic font-normal text-white">
                {" "}
                full-stack web applications.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I'm a Full-Stack Developer passionate about building modern,
                scalable, and user-friendly web applications. I enjoy turning
                ideas into real products using React, JavaScript, Node.js, and
                Supabase.
              </p>

              <p>
                Through my internship and personal projects, I've gained
                hands-on experience in authentication, REST APIs, database
                design, responsive UI development, and full-stack application
                architecture.
              </p>

              <p>
                I'm continuously improving my problem-solving skills, learning
                modern backend technologies, and building production-ready
                applications that deliver real value and a great user
                experience.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "I enjoy transforming ideas into scalable, high-performance web
                applications with clean code and intuitive user experiences."
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in hover:border-primary/40 transition-all duration-300"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>

                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>

                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;