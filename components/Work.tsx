import { FiArrowUpRight } from "react-icons/fi";
import ProjectImage from "./ProjectImage";
import SectionHeading from "./SectionHeading";
import { clientProjects, featuredProjects, type ClientProject } from "@/lib/projects";

const domainOf = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-page px-4 py-14 sm:px-6 sm:py-20 lg:py-28">
      <SectionHeading title="Client work">
        Products I&apos;ve built for companies and clients. All but one are live, so you can
        open them and try them yourself.
      </SectionHeading>

      <div className="mt-10 space-y-14 sm:mt-14 sm:space-y-16 lg:space-y-20">
        {featuredProjects.map((project, index) => (
          <FeaturedProject key={project.name} project={project} flipped={index % 2 === 1} />
        ))}
      </div>

      <div className="mt-20 grid gap-x-8 gap-y-14 border-t border-line pt-16 md:grid-cols-2 lg:grid-cols-3">
        {clientProjects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}

function FeaturedProject({ project, flipped }: { project: ClientProject; flipped: boolean }) {
  return (
    <article className="group relative grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
      <div
        data-wipe={flipped ? "right" : "left"}
        className={`rounded-[24px] bg-dye/[0.07] p-3 transition-colors group-hover:bg-dye/[0.11] dark:bg-white/[0.05] sm:p-6 lg:col-span-7 ${flipped ? "lg:order-2" : ""}`}
      >
        <div data-tilt>
          <ProjectImage
            src={project.image}
            name={project.name}
            sizes="(min-width: 1024px) 640px, 100vw"
            hoverLabel={project.url ? `Visit ${domainOf(project.url)}` : undefined}
          />
        </div>
      </div>

      <div data-reveal className={`lg:col-span-5 ${flipped ? "lg:order-1" : ""}`}>
        <p className="text-[0.95rem] text-cobalt">{project.kind}</p>
        <h3 className="mt-2 text-[clamp(2.4rem,4vw,3.4rem)] font-bold leading-none tracking-[-0.03em] [font-stretch:86%]">
          <ProjectLink project={project} />
        </h3>
        <p className="mt-5 max-w-prose leading-relaxed">{project.summary}</p>

        {project.facts && (
          <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-4">
            {project.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="sr-only">{fact.label}</dt>
                <dd data-count className="font-display text-5xl font-bold tabular-nums tracking-[-0.03em] text-ink [font-stretch:86%]">{fact.value}</dd>
                <dd className="text-sm text-muted">{fact.label}</dd>
              </div>
            ))}
          </dl>
        )}

        <p className="mt-7 text-sm text-muted">Built with {project.stack.join(", ")}</p>
        {project.url && <VisitLabel url={project.url} />}
      </div>
    </article>
  );
}

function ProjectCard({ project }: { project: ClientProject }) {
  return (
    <article data-reveal className="group relative flex flex-col">
      <div data-tilt>
        <ProjectImage
          src={project.image}
          name={project.name}
          sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
          hoverLabel={project.url ? `Visit ${project.name}` : undefined}
        />
      </div>
      <p className="mt-6 text-sm text-cobalt">{project.kind}</p>
      <h3 className="mt-1 text-[1.9rem] font-bold leading-tight tracking-[-0.025em] [font-stretch:88%]">
        <ProjectLink project={project} />
      </h3>
      <p className="mt-3 leading-relaxed">{project.summary}</p>
      {project.facts?.map((fact) => (
        <p key={fact.label} className="mt-4 text-ink">
          <span data-count className="font-display text-2xl font-bold tabular-nums">{fact.value}</span>{" "}
          <span className="text-muted">{fact.label}</span>
        </p>
      ))}
      <p className="mt-4 text-sm text-muted">Built with {project.stack.join(", ")}</p>
      {project.url && <VisitLabel url={project.url} />}
    </article>
  );
}

// The project name is the link; its ::after stretches over the whole card so
// the screenshot is clickable too, without nesting a second link.
function ProjectLink({ project }: { project: ClientProject }) {
  if (!project.url) return <>{project.name}</>;
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="after:absolute after:inset-0 after:content-[''] group-hover:text-cobalt"
    >
      {project.name}
    </a>
  );
}

function VisitLabel({ url }: { url: string }) {
  return (
    <p aria-hidden className="mt-4 inline-flex items-center gap-1 text-[0.95rem] font-medium text-cobalt">
      {domainOf(url)}
      <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </p>
  );
}
