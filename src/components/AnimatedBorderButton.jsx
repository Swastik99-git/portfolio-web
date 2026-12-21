/** Outline pill with a teal line that runs around the border on hover. Renders a link when `href` is set. */
export const AnimatedBorderButton = ({ href, children, className = "", ...props }) => {
  const Tag = href ? "a" : "button";
  return (
    <Tag
      href={href}
      type={href ? undefined : "button"}
      className={`animated-border group relative inline-flex items-center justify-center rounded-full border border-border bg-transparent px-7 py-3.5 text-base font-medium text-foreground transition-colors duration-500 hover:border-primary/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background md:px-8 md:py-4 md:text-lg ${className}`}
      {...props}
    >
      <svg
        className="pointer-events-none absolute left-0 top-0 h-full w-full overflow-visible"
        viewBox="0 0 200 60"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M 30,1 A 29,29 0 0 0 1,30 L 1,30 A 29,29 0 0 0 30,59 L 170,59 A 29,29 0 0 0 199,30 L 199,30 A 29,29 0 0 0 170,1 Z"
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth="2"
          strokeDasharray="400 550"
          strokeDashoffset="400"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animated-border-path"
        />
      </svg>
      <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
    </Tag>
  );
};

export default AnimatedBorderButton;
