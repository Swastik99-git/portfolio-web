import { ArrowUpRight, Github } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";

const projects = [
  {
    title: "FindYourPlace",
    description:
      "A modern full-stack travel discovery platform where users can explore destinations, create accounts, save favourite places, share hidden gems, and manage travel memories with secure authentication powered by Supabase.",
    image: "/projects/auth.png",
    tags: [
      "React",
      "Supabase",
      "JavaScript",
      "Tailwind CSS",
      "React Router",
      "Vite",
    ],
    link: " https://place-explorerr.vercel.app/",
    github: "https://github.com/Swastik99-git/place-explorerr",
  },

  {
    title: "Full Stack Chat Application",
    description:
      "A modern real-time chat application built with the MERN Stack, Socket.IO, JWT Authentication, and Cloudinary. Features include secure authentication, instant messaging, online user status, image sharing, profile management, and a fully responsive dark/light themed interface.",
    image: "/projects/chat.png",
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "JWT",
      "Cloudinary",
      "Tailwind CSS",
    ],
    link: "https://fullstack-chat-app-3-vm02.onrender.com",
    github: "https://github.com/Swastik99-git/fullstack-chat-app",
  },
  {
    title: "CineSearch – Movie Discovery Platform",

    description:
      "Developed a feature-rich movie discovery platform with TMDB API integration, dynamic routing, custom React hooks, trailer support, cast information, movie recommendations, and a fully responsive cinematic user interface.",

    image: "/projects/search-results.png",
    tags: ["React", "Vite", "Tailwind CSS", "TMDB API", "React Router"],
    link: "https://cinesearch-mu.vercel.app/",
    github: "https://github.com/Swastik99-git/cinesearch",
  },

  {
  title: "Village Cricket",
  description:
    "A modern cricket management platform designed for village cricket teams, where users can manage players, teams, matches, and track cricket-related activities through a clean and responsive interface.",
  image: "/projects/cric.png",
  tags: [
    "React",
    "TypeScript",
    "Vite",
    "Tailwind CSS",
    "Supabase",
  ],
  link: "https://village-cricket-pink.vercel.app/",
  github: "https://github.com/Swastik99-git/village-cricket",
},

  {
    title: "Marvel Verse",
    description:
      "An interactive Marvel Universe platform where users can explore heroes and villains, discover powers, origins, abilities, and detailed character information through a modern, responsive interface with smooth animations.",
    image: "/projects/marvel.png",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "GSAP",
      "Supabase",
    ],
    link: "https://marvel-verse-orpin.vercel.app/",
    github: "https://github.com/Swastik99-git/marvel-verse",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects that
            <span className="font-serif italic font-normal text-white">
              {" "}
              make an impact.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A selection of my recent work, from complex web applications to
            innovative tools that solve real-world problems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 
                bg-gradient-to-t from-card via-card/50
                 to-transparent opacity-60"
                />
                {/* Overlay Links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.link}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                  <a
                    href={project.github}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    className="w-5 h-5 
                  text-muted-foreground group-hover:text-primary
                   group-hover:translate-x-1 
                   group-hover:-translate-y-1 transition-all"
                  />
                </div>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA - Call to action */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <a
            href="https://github.com/Swastik99-git"
            target="_blank"
            rel="noopener noreferrer"
          >
            <AnimatedBorderButton>
              View All Projects
              <ArrowUpRight className="w-5 h-5" />
            </AnimatedBorderButton>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
