type Project = {
  name: string;
  tag: string;
  lead: string;
  body: string;
  path: { step: string; detail: string }[];
  proof: { value: string; label: string }[];
  links: { label: string; href: string }[];
};

const PROJECTS: Project[] = [
  {
    name: 'Accensa',
    tag: 'Payments on Stellar',
    lead: 'Payment, then proof, for APIs that sell to agents.',
    body: 'x402 lets an agent pay inside the request. Accensa gives the merchant what the ledger does not: a revenue view, route attribution, and a receipt anyone can check. Four repositories carry it, from a Soroban receipts contract and a Rust refund vault to a TypeScript indexer, a facilitator, a browser SDK and a Next.js back office.',
    path: [
      {
        step: 'Accept',
        detail: 'The agent pays the 402 terms; the facilitator settles a SAC transfer on Stellar.',
      },
      {
        step: 'Record',
        detail: 'The indexer decodes every transfer, attributes the route, and writes the merchant ledger.',
      },
      {
        step: 'Prove',
        detail: 'ReceiptAnchor stores a Merkle root per batch. SDK and contract verify the same leaf independently.',
      },
    ],
    proof: [
      { value: '486', label: 'commits in 2026' },
      { value: '4', label: 'transactions in batch #1' },
      { value: '1 root', label: 'verified by both sides' },
    ],
    links: [
      { label: 'accensa-app', href: 'https://github.com/accensa/accensa-app' },
      { label: 'accensa-contracts', href: 'https://github.com/accensa/accensa-contracts' },
      { label: 'x402-facilitator-stellar', href: 'https://github.com/accensa/x402-facilitator-stellar' },
      { label: 'accensa-till', href: 'https://github.com/accensa/accensa-till' },
    ],
  },
  {
    name: 'Pactwright',
    tag: 'Agent commerce, testnet',
    lead: 'Purchases that hold, instead of hoping.',
    body: 'When an agent buys something, the buyer needs a hold on the money and a judge for the promise. Pactwright opens an escrow pact, runs the promised check through a verifier, and anchors the verdict so either side can re-check it later. The studio and the kit around it make the flow legible to people, not only to clients.',
    path: [
      {
        step: 'Hold',
        detail: 'A purchase opens a pact; funds sit in escrow until its terms are met.',
      },
      {
        step: 'Judge',
        detail: 'The verifier runs the promised check and publishes its reasoning with the result.',
      },
      {
        step: 'Prove',
        detail: 'Every verdict is anchored on Stellar, so the same evidence answers both sides.',
      },
    ],
    proof: [
      { value: '403', label: 'commits in 2026' },
      { value: '18 / 18', label: 'testnet transactions, 29 Oct 2026' },
      { value: '29 / 29', label: 'evaluation cases' },
      { value: '90 + 418', label: 'contract and Kit tests' },
    ],
    links: [
      { label: 'pactwright.github.io', href: 'https://pactwright.github.io/' },
      { label: 'Pactwright-studio', href: 'https://github.com/Pactwright/Pactwright-studio' },
      { label: 'Pactwright-Kit', href: 'https://github.com/Pactwright/Pactwright-Kit' },
      { label: 'Pactwright-contracts', href: 'https://github.com/Pactwright/Pactwright-contracts' },
    ],
  },
  {
    name: 'Tollcraft',
    tag: 'Soroban cost control',
    lead: 'Cost awareness from lint to trace.',
    body: 'On Soroban, CPU and memory are the bill. Tollcraft makes the budget visible while the contract is still being written: lint rules that stop expensive patterns, assertions that fail tests before chain, and a profiler that shows where the budget actually went.',
    path: [
      {
        step: 'Prevent',
        detail: 'Seventy-three lint rules flag cost-heavy patterns before they reach review.',
      },
      {
        step: 'Detect',
        detail: 'Budget assertions turn CPU and memory ceilings into failing tests.',
      },
      {
        step: 'Diagnose',
        detail: 'The profiler traces a fixture and shows where the budget went, measured.',
      },
    ],
    proof: [
      { value: '471', label: 'commits in 2026' },
      { value: '73', label: 'lint rules' },
      { value: 'AMM fixture', label: 'CPU divergence, measured' },
    ],
    links: [
      { label: 'tollcraft.github.io/docs', href: 'https://tollcraft.github.io/docs/' },
      { label: 'soroban-cost-linter', href: 'https://github.com/Tollcraft/soroban-cost-linter' },
      { label: 'soroban-budget-assert', href: 'https://github.com/Tollcraft/soroban-budget-assert' },
      { label: 'soroban-cost-profiler', href: 'https://github.com/Tollcraft/soroban-cost-profiler' },
    ],
  },
];

export function Projects() {
  return (
    <section className="section" id="work" aria-labelledby="projects-title">
      <div className="wrap">
        <div className="projects-head" data-reveal>
          <h2 id="projects-title">Open source, opened up.</h2>
          <p>
            Three systems, built in the open. Each started with a gap I could not close with the
            tools that existed, and each ships as repositories that fit together: contracts,
            services, SDKs, and the interface that makes them legible. The code is public, the
            suites run, and every claim below can be checked.
          </p>
        </div>

        {PROJECTS.map((project) => (
          <article className="project" key={project.name} data-reveal>
            <div className="project-head">
              <h3 className="project-name">{project.name}</h3>
              <p className="project-tag">{project.tag}</p>
              <p className="project-links">
                {project.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                    {link.label} ↗
                  </a>
                ))}
              </p>
            </div>
            <div className="project-body">
              <p className="project-lead">{project.lead}</p>
              <p>{project.body}</p>
              <ol className="project-path">
                {project.path.map((step) => (
                  <li key={step.step}>
                    <strong>{step.step}.</strong>
                    <span>{step.detail}</span>
                  </li>
                ))}
              </ol>
              <p className="project-proof">
                {project.proof.map((fact) => (
                  <span key={fact.label}>
                    <strong>{fact.value}</strong> {fact.label}
                  </span>
                ))}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
