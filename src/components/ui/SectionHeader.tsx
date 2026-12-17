import type { ReactNode } from "react";

type Props = { comment: string; title: string; subtitle?: string; children?: ReactNode };

const SectionHeader = ({ comment, title, subtitle, children }: Props) => (
  <header className="mb-8">
    <p className="font-mono text-sm text-mist">
      {comment.startsWith("//") ? (
        <>
          <span className="font-semibold text-buoy-ink">//</span>
          {comment.slice(2)}
        </>
      ) : (
        comment
      )}
    </p>
    <h2 className="mt-1 font-sans text-3xl font-bold tracking-tight text-abyss md:text-4xl">{title}</h2>
    {subtitle && <p className="mt-2 font-mono text-sm text-mist">{subtitle}</p>}
    {children}
  </header>
);

export default SectionHeader;
