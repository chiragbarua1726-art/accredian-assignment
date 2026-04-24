type SectionHeadingProps = {
  align?: "center" | "left";
  description: string;
  eyebrow: string;
  title: string;
  tone?: "dark" | "light";
};

export function SectionHeading({
  align = "left",
  description,
  eyebrow,
  title,
  tone = "light",
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col ${alignClass}`}>
      <p
        className={`text-xs font-semibold uppercase tracking-[0.26em] ${
          isDark ? "text-blue-200" : "text-[var(--brand)]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-4 max-w-3xl text-balance font-semibold leading-tight sm:text-4xl ${
          isDark ? "text-white" : "text-slate-950"
        } text-3xl`}
      >
        {title}
      </h2>
      <p
        className={`mt-4 max-w-2xl text-base leading-7 ${
          isDark ? "text-slate-300" : "text-slate-600"
        }`}
      >
        {description}
      </p>
    </div>
  );
}
