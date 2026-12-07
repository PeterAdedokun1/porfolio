const toolkit = [
  {
    area: "Frontend",
    tools: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Chakra UI", "Redux Toolkit", "React Query", "Vite", "Framer Motion", "GSAP"],
  },
  {
    area: "Backend and APIs",
    tools: ["Node.js", "NestJS", "Fastify", "Express", "REST APIs", "Swagger / OpenAPI", "JWT auth", "Zod", "Nodemailer"],
  },
  {
    area: "Databases",
    tools: ["PostgreSQL", "MongoDB", "Prisma", "Drizzle ORM", "Supabase"],
  },
  {
    area: "Mobile",
    tools: ["React Native", "Expo"],
  },
  {
    area: "Web3",
    tools: ["Solidity", "viem", "Ethers.js", "Hardhat", "Foundry", "EIP-712", "Account abstraction"],
  },
  {
    area: "AI",
    tools: ["Claude API", "MCP servers", "AI agents"],
  },
  {
    area: "Quality and delivery",
    tools: ["Jest", "Vitest", "Git", "CI/CD", "Vercel", "Accessibility", "Web performance", "SEO"],
  },
];

const ways = [
  {
    title: "I own the whole feature",
    text: "From the product question to the screen users touch, so you are not stitching together a designer, a frontend and a backend for every change.",
  },
  {
    title: "I write updates you don't have to chase",
    text: "Clear async notes on what shipped, what's blocked and what I need, which works well across time zones.",
  },
  {
    title: "I care about the details users notice",
    text: "Fast pages, readable layouts on cheap phones, keyboard access and forms that explain what went wrong.",
  },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-page px-4 py-14 sm:px-6 sm:py-20 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h2 className="display-title">About me</h2>
          <div data-reveal className="mt-6 max-w-prose space-y-5 text-lg leading-relaxed">
            <p>
              I&apos;m a product-focused engineer in Lagos. I help startups and growing teams
              turn ideas into products people actually use, across ticketing, education,
              publishing and retail, from the interface down to the API and database.
            </p>
            <p>
              My work starts with the user outcome, not the ticket. Lately I&apos;ve been
              taking that into web3, building apps where the hard part is making on-chain
              proof feel simple to someone who has never used a wallet.
            </p>
          </div>
        </div>

        <ul className="divide-y divide-line border-y border-line lg:col-span-6 lg:col-start-7">
          {ways.map((way) => (
            <li key={way.title} data-reveal className="py-5 sm:py-6">
              <h3 className="text-xl font-bold tracking-[-0.02em] [font-stretch:88%] sm:text-2xl">{way.title}</h3>
              <p className="mt-2 leading-relaxed">{way.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-14 sm:mt-20">
        <h3 data-reveal className="text-2xl font-bold tracking-[-0.02em] [font-stretch:88%] sm:text-3xl">
          Tools I use
        </h3>
        <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {toolkit.map((group) => (
            <div key={group.area} data-reveal className="rounded-[18px] border border-line bg-card p-4 sm:p-5">
              <dt className="font-display text-lg font-semibold text-ink">{group.area}</dt>
              <dd className="mt-3">
                <ul className="flex flex-wrap gap-2">
                  {group.tools.map((tool) => (
                    <li key={tool} className="rounded-full border border-line bg-paper px-3 py-1 text-sm text-text">
                      {tool}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
