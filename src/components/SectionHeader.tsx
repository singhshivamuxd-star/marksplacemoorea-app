interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  light = false,
}: SectionHeaderProps) {
  return (
    <div
      className={`mb-5 ${
        align === "center" ? "text-center mx-auto max-w-md" : "text-left"
      }`}
    >
      {eyebrow && (
        <p
          className={`text-[11px] uppercase tracking-[0.2em] font-semibold mb-1.5 ${
            light ? "text-[#D9E8E2]" : "text-[#78A99A]"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif text-2xl sm:text-3xl font-medium leading-tight ${
          light ? "text-[#F7F3E9]" : "text-[#173F35]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-2 text-sm sm:text-base leading-relaxed ${
            light ? "text-[#D9E8E2]/90" : "text-[#242A26]/75"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
