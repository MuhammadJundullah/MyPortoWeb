type LoadingProps = {
  label?: string;
  variant?: "page" | "section" | "inline";
};

const placement = {
  page: "flex min-h-dvh items-center justify-center bg-[#fafaf8] text-[#174c43]",
  section: "flex w-full items-center justify-center py-16 text-[#174c43]",
  inline: "inline-flex items-center align-middle",
};

export default function Loading({ label = "Memuat", variant = "section" }: LoadingProps) {
  const inline = variant === "inline";
  return (
    <span role="status" className={`${placement[variant]} gap-2.5 text-sm font-medium`}>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        className={`shrink-0 motion-safe:animate-spin ${inline ? "size-4" : "size-5"}`}>
        <circle cx="12" cy="12" r="9" opacity="0.2" />
        <path d="M12 3a9 9 0 0 1 9 9" strokeLinecap="round" />
      </svg>
      {label}…
    </span>
  );
}
