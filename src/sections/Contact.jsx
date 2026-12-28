import { AlertCircle, CheckCircle, Download, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/Button";
import { SectionHeader } from "@/components/SectionHeader";
import { SocialIcon } from "@/components/SocialIcon";
import { profile, socials } from "@/data/profile";

const contactInfo = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: "Phone", value: profile.phone.display, href: profile.phone.href },
  { icon: MapPin, label: "Location", value: profile.location, href: profile.mapUrl, external: true },
];

const inputClass =
  "w-full rounded-xl border border-border bg-surface px-4 py-3 text-foreground placeholder:text-muted-foreground/70 outline-none transition-all focus:border-primary focus:ring-1 focus:ring-primary";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: null, message: "" });

  const update = (field) => (e) => setFormData((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error("Email service is not configured.");
      }

      // Loaded on demand so the EmailJS SDK isn't part of the initial page load.
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(serviceId, templateId, formData, publicKey);

      setSubmitStatus({ type: "success", message: "Message sent! I'll get back to you soon." });
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("EmailJS error:", err);
      setSubmitStatus({
        type: "error",
        message: `Couldn't send the message. Please email me directly at ${profile.email}.`,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden py-24 md:py-32" aria-labelledby="contact-title">
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-highlight/5 blur-3xl" />
      </div>

      <div className="container relative z-10 mx-auto px-6">
        <SectionHeader id="contact-title" eyebrow="Get in touch" title="Hiring a junior" accent="full-stack developer?">
          I&apos;m open to full-time junior / associate developer roles (MERN, React or Node.js), on-site
          in Ahmedabad, hybrid or remote. Send a message and I&apos;ll get back to you soon.
        </SectionHeader>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <div data-reveal className="glass rounded-3xl border border-primary/30 p-6 sm:p-8">
            <form className="space-y-5" onSubmit={handleSubmit} noValidate={false}>
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-medium">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={100}
                  placeholder="Your name"
                  value={formData.name}
                  onChange={update("name")}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-medium">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@company.com"
                  value={formData.email}
                  onChange={update("email")}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  maxLength={4000}
                  placeholder="Tell me about the role or project"
                  value={formData.message}
                  onChange={update("message")}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <Button className="w-full" type="submit" size="lg" disabled={isLoading}>
                {isLoading ? (
                  "Sending…"
                ) : (
                  <>
                    Send message
                    <Send className="h-5 w-5" aria-hidden="true" />
                  </>
                )}
              </Button>

              <div aria-live="polite">
                {submitStatus.type && (
                  <div
                    className={`flex items-center gap-3 rounded-xl p-4 ${
                      submitStatus.type === "success"
                        ? "border border-green-500/20 bg-green-500/10 text-green-400"
                        : "border border-red-500/20 bg-red-500/10 text-red-400"
                    }`}
                  >
                    {submitStatus.type === "success" ? (
                      <CheckCircle className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                    )}
                    <p className="text-sm">{submitStatus.message}</p>
                  </div>
                )}
              </div>
            </form>
          </div>

          <div data-reveal className="space-y-6">
            <div className="glass rounded-3xl p-6 sm:p-8">
              <h3 className="mb-5 text-xl font-semibold">Contact information</h3>
              <ul className="space-y-2">
                {contactInfo.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center gap-3 rounded-xl py-3 sm:gap-4 sm:px-3 transition-colors hover:bg-surface"
                    >
                      <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 transition-colors sm:h-12 sm:w-12 group-hover:bg-primary/20">
                        <item.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm text-muted-foreground">{item.label}</span>
                        <span className="block text-sm font-medium wrap-anywhere sm:text-base">{item.value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-5">
                {socials.map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} (opens in a new tab)`}
                    className="glass rounded-full p-2.5 transition-all hover:bg-primary/10 hover:text-primary"
                  >
                    <SocialIcon id={s.id} />
                  </a>
                ))}
              </div>
            </div>

            <div className="glass rounded-3xl border border-primary/30 p-6 sm:p-8">
              <div className="mb-3 flex items-center gap-3">
                <span className="h-3 w-3 animate-pulse rounded-full bg-green-500" aria-hidden="true" />
                <span className="font-medium">Open to opportunities</span>
              </div>
              <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                Looking for my first full-time developer role, where I can ship real features, learn
                from a strong team and grow into AI-enabled full-stack work.
              </p>
              <Button href={profile.resume} variant="ghost" size="sm" target="_blank" rel="noopener noreferrer">
                <Download className="h-4 w-4" aria-hidden="true" />
                Download résumé
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
