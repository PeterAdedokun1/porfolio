import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import AdirePattern from "./AdirePattern";
import ProjectImage from "./ProjectImage";
import { hackathonProjects } from "@/lib/projects";

/*
  On large screens with motion allowed, globals.css turns .h-track into one
  row and Motion pins this band while the row slides sideways. Everywhere else
  it is a plain two-column grid.
*/
export default function Hackathons() {
  return (
    <section id="web3" data-h-pin className="px-2 sm:px-3">
      <div className="h-band relative isolate overflow-hidden rounded-[28px] bg-dye text-white sm:rounded-[36px]">
        <div
          aria-hidden
          className="absolute -right-24 -top-24 -z-10 h-[34rem] w-[34rem] text-white opacity-60 [mask-image:radial-gradient(circle,black,transparent_70%)]"
        >
          <div data-h-pattern className="h-full w-full">
            <AdirePattern className="h-full w-full" />
          </div>
        </div>

        <div className="w-full px-5 py-14 sm:px-8 sm:py-20 lg:py-16">
          <div data-h-track className="h-track mx-auto grid max-w-page gap-x-10 gap-y-16 md:grid-cols-2">
            <div className="h-intro md:col-span-2">
              <h2 className="display-title text-white">Web3 projects</h2>
              <p data-reveal className="mt-6 max-w-prose text-lg leading-relaxed text-white/75">
                Smart-contract products I designed and built. Each one has deployed contracts, a
                working app and public code.
              </p>
              <div aria-hidden className="mt-8 hidden h-1 max-w-[16rem] overflow-hidden rounded-full bg-white/15 lg:block">
                <div data-h-bar className="h-full origin-left scale-x-0 rounded-full bg-marigold" />
              </div>
            </div>

            {hackathonProjects.map((project) => (
              <article key={project.name} className="h-card group flex flex-col">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={-1}
                  aria-hidden
                  className="block rounded-[20px] bg-white/[0.06] p-2.5 transition-colors group-hover:bg-white/10 sm:p-3"
                >
                  <ProjectImage src={project.image} name={project.name} sizes="(min-width: 1024px) 530px, (min-width: 768px) 50vw, 100vw" />
                </a>

                <p data-scramble className="mt-6 text-[0.95rem] text-marigold">
                  {project.event}, on {project.chain}
                </p>
                <h3 className="mt-1 text-[2.1rem] font-bold leading-tight tracking-[-0.03em] text-white [font-stretch:86%]">
                  {project.name}
                </h3>
                <p className="h-summary mt-3 max-w-prose leading-relaxed text-white/80">{project.summary}</p>
                <p data-scramble className="mt-4 text-sm text-white/60">Built with {project.stack.join(", ")}</p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-magnetic
                    className="inline-flex items-center gap-1.5 rounded-full bg-marigold px-5 py-3 text-sm font-semibold text-[#161D4F] active:scale-[0.97]"
                  >
                    Open {project.name}
                    <FiArrowUpRight aria-hidden />
                  </a>
                  <a
                    href={project.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-magnetic
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/30 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10 active:scale-[0.97]"
                  >
                    <FiGithub aria-hidden />
                    Read the code
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
