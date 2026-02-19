import { Code2, Lightbulb, Rocket, Server, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Full-Stack MERN",
    description:
      "Building end-to-end apps with React, Node, Express & MongoDB.",
  },
  {
    icon: Rocket,
    title: "Real Project Experience",
    description:
      "Hands-on work through internship and portfolio applications that solve real problems.",
  },
  {
    icon: Server,
    title: "API & Backend Logic",
    description:
      "Designing REST APIs, auth flow, and database integration using Node.js and MongoDB.",
  },
  {
    icon: Lightbulb,
    title: "Skill Development",
    description:
      "Staying ahead with the latest technologies and best practices.",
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
              Full-stack web developer,
              <span className="font-serif italic font-normal text-white">
                {" "}
                 building real-world MERN applications.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
               I’m a full-stack web developer focused on building practical, user-friendly MERN applications. I enjoy turning ideas into real products and continuously improving my backend, frontend, and problem-solving skills.
              </p>

              <p>
                I have hands-on experience with React.js, Node.js, Express, and
                MongoDB through academic and personal projects, along with
                internship experience where I worked on real-world features and
                improved my understanding of backend logic, APIs, and frontend
                performance.
              </p>

              <p>
                Currently, I’m focused on strengthening my problem-solving
                skills, learning scalable backend architecture, and building
                portfolio-ready projects that solve real problems while
                continuously improving my JavaScript and full-stack development
                skills.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                “I build clean, practical web apps that solve real problems and help me grow as a developer.”
              </p>
            </div>
          </div>

          {/* Right Column - Hilights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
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
