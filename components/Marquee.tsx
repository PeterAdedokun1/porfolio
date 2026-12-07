import { clientProjects, featuredProjects, hackathonProjects } from "@/lib/projects";

const projectNames = [...featuredProjects, ...hackathonProjects, ...clientProjects].map((project) => project.name);

const tools = ["React", "Next.js", "TypeScript", "Solidity", "Tailwind CSS", "Supabase", "viem", "Node.js", "Framer Motion", "Foundry"];

// A tiny adire motif used as the separator between words.
const Knot = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 40 40" aria-hidden className={`mx-[0.35em] inline-block h-[0.55em] w-[0.55em] align-middle ${className ?? ""}`}>
    <circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="2 4" />
    <circle cx="20" cy="20" r="9" fill="none" stroke="currentColor" strokeWidth="4" />
    <circle cx="20" cy="20" r="3" fill="currentColor" />
  </svg>
);

const Row = ({ words, outline }: { words: string[]; outline?: boolean }) => (
  <>
    {words.map((word) => (
      <span key={word} className="inline-flex items-center">
        <span className={outline ? "marquee-outline" : undefined}>{word}</span>
        <Knot className={outline ? "text-marigold" : "text-[#161D4F]/60"} />
      </span>
    ))}
  </>
);

// Two crossed strips of tape: the products, and the tools they were built with.
// Decorative, so screen readers skip it; the same names appear in the sections below.
export default function Marquee() {
  return (
    <section data-marquee aria-hidden className="relative overflow-hidden py-14 sm:py-32">
      <div
        data-marquee-tape
        className="relative z-10 -mx-[5vw] rotate-[-4deg] bg-marigold py-3 shadow-[0_18px_40px_-20px_rgba(22,29,79,0.55)] sm:py-4"
      >
        <div
          data-marquee-track
          data-direction="1"
          data-duration="45"
          className="flex w-max whitespace-nowrap font-display text-[clamp(2rem,5vw,4.25rem)] font-bold leading-none tracking-[-0.03em] text-[#161D4F] [font-stretch:84%]"
        >
          <Row words={projectNames} />
          <Row words={projectNames} />
        </div>
      </div>

      <div data-marquee-tape className="-mx-[5vw] -mt-[3.4rem] rotate-[4deg] bg-[#161D4F] py-3 sm:-mt-[5.6rem] sm:py-4 dark:bg-[#2A3690]">
        <div
          data-marquee-track
          data-direction="-1"
          data-duration="38"
          className="flex w-max whitespace-nowrap font-display text-[clamp(1.6rem,4vw,3.25rem)] font-bold leading-none tracking-[-0.02em] [font-stretch:84%]"
        >
          <Row words={tools} outline />
          <Row words={tools} outline />
        </div>
      </div>
    </section>
  );
}
