const toolkit = [
  {
    area: "Frontend",
    tools: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Chakra UI"],
  },
  {
    area: "Product and backend",
    tools: ["Node.js", "REST APIs", "MongoDB", "Supabase", "CI/CD", "Vercel"],
  },
  {
    area: "Web3",
    tools: ["Solidity", "viem", "Ethers.js", "Hardhat", "Foundry", "EIP-712", "Account abstraction"],
  },
  {
    area: "Quality and growth",
    tools: ["Jest", "Accessibility", "Web performance", "SEO"],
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
    <section id="about" className="mx-auto max-w-page px-4 py-20 sm:px-6 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="display-title">
            About me
          </h2>
          <div data-reveal className="mt-6 max-w-prose space-y-5 text-lg leading-relaxed">
            <p>
              I&apos;m a product-focused frontend engineer in Lagos. I help startups and growing
              teams turn ideas into products people actually use, across ticketing, education,
              publishing and retail.
            </p>
            <p>
              My work starts with the user outcome, not the ticket. Lately I&apos;ve been
              taking that into web3, building apps where the hard part is making on-chain
              proof feel simple to someone who has never used a wallet.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <ul className="divide-y divide-line border-y border-line">
            {ways.map((way) => (
              <li key={way.title} data-reveal className="py-6">
                <h3 className="text-2xl font-bold tracking-[-0.02em] [font-stretch:88%]">{way.title}</h3>
                <p className="mt-2 leading-relaxed">{way.text}</p>
              </li>
            ))}
          </ul>

          <h3 data-reveal className="mt-12 text-xl font-semibold">Tools I use</h3>
          <dl className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {toolkit.map((group) => (
              <div key={group.area} data-reveal>
                <dt className="font-medium text-ink">{group.area}</dt>
                <dd className="mt-1.5 leading-relaxed text-muted">{group.tools.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
