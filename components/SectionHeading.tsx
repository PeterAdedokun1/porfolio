import type { ReactNode } from "react";

type SectionHeadingProps = {
  title: string;
  note?: string;
  inverse?: boolean;
  children: ReactNode;
};

export default function SectionHeading({ title, note, inverse = false, children }: SectionHeadingProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        {note && <p className={`mb-4 text-[0.95rem] ${inverse ? "text-marigold" : "text-cobalt"}`}>{note}</p>}
        <h2 className={`display-title ${inverse ? "text-white" : ""}`}>{title}</h2>
      </div>
      <p data-reveal className={`max-w-prose text-lg leading-relaxed lg:col-span-5 ${inverse ? "text-white/75" : ""}`}>
        {children}
      </p>
    </div>
  );
}
