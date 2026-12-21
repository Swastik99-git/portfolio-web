/** Eyebrow + two-tone heading + optional intro, shared by every section. */
export const SectionHeader = ({ eyebrow, title, accent, children, align = "center", id }) => (
  <div
    data-reveal
    className={`mb-14 max-w-3xl md:mb-16 ${align === "center" ? "mx-auto text-center" : ""}`}
  >
    <span className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
      {eyebrow}
    </span>
    <h2
      id={id}
      className="mt-4 text-balance text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl"
    >
      {title}{" "}
      {accent && <span className="font-serif font-normal italic text-primary">{accent}</span>}
    </h2>
    {children && (
      <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
        {children}
      </p>
    )}
  </div>
);

export default SectionHeader;
