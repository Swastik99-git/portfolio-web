const base =
  "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-60 disabled:cursor-not-allowed";

const variants = {
  primary:
    "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25 hover:shadow-primary/40",
  ghost:
    "border border-border text-foreground hover:border-primary/60 hover:text-primary bg-surface/40",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  default: "px-6 py-3 text-base",
  lg: "px-7 py-3.5 text-base md:px-8 md:py-4 md:text-lg",
};

/** Renders an <a> when `href` is given, otherwise a <button>. */
export const Button = ({
  href,
  className = "",
  size = "default",
  variant = "primary",
  children,
  ...props
}) => {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
};

export default Button;
