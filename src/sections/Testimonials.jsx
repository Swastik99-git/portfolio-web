import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";
import { SectionHeader } from "@/components/SectionHeader";

// Stock photos removed: avatars are initials, so nothing implies a real face that isn't theirs.
const testimonials = [
  {
    quote:
      "Swastik quickly picked up the MERN stack during his internship and delivered a working Society Feedback System with good UI and API structure.",
    author: "Internship Mentor",
    role: "Parnasoft Technology Pvt. Ltd.",
  },
  {
    quote:
      "He is consistent in building projects and understands React fundamentals well. Shows strong willingness to learn and improve.",
    author: "Project Teammate",
    role: "College Project Team",
  },
];

const initials = (name) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

export const Testimonials = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const t = testimonials[activeIdx];
  const go = (d) => setActiveIdx((prev) => (prev + d + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="relative scroll-mt-20 py-24 md:py-28" aria-labelledby="testimonials-title">
      <div className="container relative z-10 mx-auto px-6">
        <SectionHeader id="testimonials-title" eyebrow="Feedback" title="What people" accent="have said." />

        <div data-reveal className="mx-auto max-w-3xl">
          <figure className="glass glow-border relative rounded-3xl p-8 md:p-12" aria-live="polite">
            <div className="absolute -top-5 left-8 flex h-11 w-11 items-center justify-center rounded-full bg-primary">
              <Quote className="h-5 w-5 text-primary-foreground" aria-hidden="true" />
            </div>
            <blockquote className="pt-2 text-lg font-medium leading-relaxed md:text-2xl">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <span
                className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 font-semibold text-primary ring-2 ring-primary/20"
                aria-hidden="true"
              >
                {initials(t.author)}
              </span>
              <span>
                <span className="block font-semibold">{t.author}</span>
                <span className="block text-sm text-muted-foreground">{t.role}</span>
              </span>
            </figcaption>
          </figure>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="glass rounded-full p-3 transition-all hover:bg-primary/10 hover:text-primary"
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((item, idx) => (
                <button
                  key={item.author}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Show testimonial ${idx + 1}`}
                  aria-current={idx === activeIdx ? "true" : undefined}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === activeIdx ? "w-8 bg-primary" : "w-2 bg-muted-foreground/40 hover:bg-muted-foreground/60"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="glass rounded-full p-3 transition-all hover:bg-primary/10 hover:text-primary"
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
