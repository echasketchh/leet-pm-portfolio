export function SectionLabel({
  index,
  label,
  dark = false,
}: {
  index: string;
  label: string;
  dark?: boolean;
}) {
  return (
    <p
      className={`flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase ${
        dark ? "text-sig-green" : "text-teal"
      }`}
    >
      <span className={dark ? "text-mon-dim" : "text-muted"}>{index}</span>
      <span className={`h-px w-8 ${dark ? "bg-mon-line" : "bg-rule"}`} />
      {label}
    </p>
  );
}
