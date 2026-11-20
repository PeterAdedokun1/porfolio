import AdirePattern from "./AdirePattern";
import { contact } from "@/lib/projects";

const record = [
  { value: "70K+", label: "ticket buyers served on Eventpadi" },
  { value: "8+", label: "client products shipped" },
  { value: "4", label: "web3 projects on 4 chains" },
];

export default function Hero() {
  return (
    <section id="top" data-hero className="px-2 pt-2 sm:px-3 sm:pt-3">
      <div
        data-hero-panel
        data-intro
        className="relative isolate overflow-hidden rounded-[28px] bg-dye text-white sm:rounded-[36px]"
      >
        <div
          aria-hidden
          className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.55),transparent_75%)] lg:left-[38%] lg:[mask-image:linear-gradient(to_right,transparent,black_38%)]"
        >
          <div data-hero-pattern className="h-full w-full text-white">
            <AdirePattern className="h-full w-full" />
          </div>
        </div>

        <div
          data-hero-content
          className="mx-auto flex min-h-[calc(100svh-5.5rem)] max-w-page flex-col justify-between gap-14 px-5 pb-8 pt-10 sm:px-8 lg:pt-14"
        >
          <div>
            <p
              data-hero-pill
              className="inline-flex items-center gap-2.5 rounded-full bg-white/10 px-4 py-2 text-[0.95rem] backdrop-blur-sm"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-marigold" aria-hidden />
              Open to contract and full-time roles
            </p>

            <h1 className="mt-7 max-w-[15ch] text-[clamp(2.9rem,6.6vw,6rem)] font-bold leading-[0.9] tracking-[-0.04em] text-white [font-stretch:84%]">
              I build web products people pay through, learn on and rely on.
            </h1>

            <p data-hero-lead className="mt-7 max-w-[34rem] text-lg leading-relaxed text-white/80">
              I&apos;m Peter Adedokun, a product and frontend engineer in Lagos. I work in React,
              Next.js and TypeScript and own features from the product decision to the shipped
              interface. Lately I&apos;ve also been building web3 apps on smart contracts.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                data-hero-cta
                data-magnetic
                className="rounded-full bg-marigold px-7 py-4 font-semibold text-[#161D4F] active:scale-[0.97]"
              >
                See my work
              </a>
              <a
                href={`mailto:${contact.email}`}
                data-hero-cta
                data-magnetic
                className="rounded-full border border-white/35 px-7 py-4 font-medium text-white transition-colors hover:border-white hover:bg-white/10 active:scale-[0.97]"
              >
                Email me
              </a>
            </div>
          </div>

          <div>
            <div data-hero-rule className="h-px bg-white/15" />
            <dl className="grid gap-6 pt-7 sm:grid-cols-3">
              {record.map((item) => (
                <div key={item.label} data-hero-stat className="flex items-baseline gap-3 sm:block">
                  <dt className="sr-only">{item.label}</dt>
                  <dd
                    data-count
                    className="font-display text-4xl font-bold tabular-nums tracking-tight text-marigold [font-stretch:86%] sm:text-5xl"
                  >
                    {item.value}
                  </dd>
                  <dd className="text-white/75 sm:mt-1">{item.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

