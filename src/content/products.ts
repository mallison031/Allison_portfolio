export type Product = {
  name: string;
  tag: string;
  lead: string;
  body: string;
  detail: string;
  proof: { value: string; label: string }[];
  links: { label: string; href: string; external?: boolean }[];
  figure?: { src: string; alt: string; caption: string; width: number; height: number };
};

export const PRODUCTS: Product[] = [
  {
    name: 'Stride',
    tag: 'Accountability, private build',
    lead: 'Goals that only count once they are proved.',
    body: 'Stride is a mobile-first goal tracker and adaptive coach. Every check-in carries evidence: a scale photo, a gym session, a commit, a trade log, a written reflection. Rules and a vision model inspect that evidence before a goal is credited, so the streak means something.',
    detail: 'Weeks are pro-rated and weight rolls over seven days. Rest days are first-class. A missed weekday carries a ₦1,000 fine through Paystack; weekends are exempt. The build runs Next.js, Better Auth and PostgreSQL, with a twenty-two-table schema.',
    proof: [
      { value: '658 + 102 + 9', label: 'unit, Postgres and Playwright tests' },
      { value: '22', label: 'tables' },
      { value: 'Phase 4', label: 'interface, in progress' },
    ],
    links: [{ label: 'Private build, ask for a walkthrough ↓', href: '#contact' }],
    figure: {
      src: '/images/stride-today.png',
      alt: 'Stride interface sheet: Today view plus four check-in drawers for weigh-in, gym session, rest day and reflection, each showing the proof it requires.',
      caption:
        'Stride interface specification, segment 2: the Today view and its four proof drawers. Nothing is credited without the evidence it names.',
      width: 2000,
      height: 1409,
    },
  },
  {
    name: 'Admit',
    tag: 'Health finance, NEAR testnet',
    lead: 'A hospital deposit, guaranteed in seconds.',
    body: 'Admit turns an emergency admission into an instant deposit voucher. Community USDC pools back the guarantee, and the patient pays nothing at the desk while the claim is checked.',
    detail: 'Built on NEAR with NEP-366 meta-transactions, so the fee is sponsored and the patient needs no gas. A QR code and a six-character claim code carry the voucher; a TEE audits the bill before the pool settles it.',
    proof: [
      { value: '171 + 91', label: 'Rust and JavaScript tests' },
      { value: '10,000', label: 'Monte Carlo runs, 0.00% insolvency' },
    ],
    links: [
      { label: 'admit', href: 'https://github.com/mallison031/admit', external: true },
    ],
  },
  {
    name: 'Ecommerce',
    tag: 'Commerce, Next.js',
    lead: 'A store that reconciles itself.',
    body: 'A four-sector storefront with guest checkout, built so the payment provider, not the browser, decides what was paid. Orders, invoices, and the ledger agree because they all come from the same verified event.',
    detail: "Paystack's webhook and Verify API are the source of truth. Fulfilment runs on the WhatsApp Cloud API with email as backstop; invoices and receipts are generated as PDFs; every sale lands in a sales ledger. Next.js 14, Prisma, PostgreSQL.",
    proof: [{ value: '72', label: 'commits in 2026' }],
    links: [
      { label: 'Ecommerce', href: 'https://github.com/mallison031/Ecommerce', external: true },
    ],
  },
  {
    name: 'Telegram Bot',
    tag: 'Markets, Python',
    lead: 'A signal desk in a chat window.',
    body: 'Send a chart screenshot and get a structured setup back. The bot reads the chart with a vision model, names the trade, and then watches it live, including the news that would invalidate it.',
    detail: 'Five order types, TP1 and TP2 monitoring, and news warnings while a position is open. Groq is the primary reader, Gemini the backup; state lives in Upstash and the bot runs on Render. /stats reports its own record. Analysis tooling, not financial advice.',
    proof: [{ value: '34', label: 'commits in 2026' }],
    links: [
      { label: 'Telegram-Bot', href: 'https://github.com/mallison031/Telegram-Bot', external: true },
    ],
  },
  {
    name: 'AGY workflow',
    tag: 'Agent tooling, open source',
    lead: 'The way I run a coding agent, written down and installed.',
    body: 'A reusable Antigravity (AGY) skill for the work before the code: triage the request, route it to the right installed skill, search for the exact symbol instead of dumping whole files into context, and change as little as the fix needs. Ideas get researched across the codebase, the docs and design references before the first line is written.',
    detail: 'The package is one skill file plus an issue-research playbook and a catalog of installed skills, with an install script that symlinks it into the global skills directory or into a repo’s .agents/skills. Verification is part of the loop: a fix only counts once the tests, lint or build ran after the final edit. The README also documents the AGY CLI flags and slash commands the loop routes through.',
    proof: [{ value: '3', label: 'commits in 2026' }],
    links: [
      {
        label: 'allison-agy-workflow-skill',
        href: 'https://github.com/mallison031/allison-agy-workflow-skill',
        external: true,
      },
    ],
  },
  {
    name: 'The beginning of us.',
    tag: 'Interactive note, personal build',
    lead: 'A question, asked properly.',
    body: 'A one-page invitation built for one person: your name on the cover, an envelope to open, and a note that ends in a question. The No button dodges three times, then settles and takes either answer with grace.',
    detail: 'Vanilla JavaScript and Vite, with the Web Animations API. The answer becomes a receipt that lives in its own link, can be copied, or mailed through a Gmail Apps Script webhook; a serverless route also pings ntfy when the note is opened. Reduced motion gets a static, keyboard-first path, and the page stays out of search by design.',
    proof: [
      { value: 'Playwright + axe', label: 'interaction and accessibility tests' },
      { value: 'Noindex', label: 'personal, kept out of search' },
      { value: 'Receipt', label: 'shareable after either answer' },
    ],
    links: [
      {
        label: 'the-beginning-of-us',
        href: 'https://github.com/mallison031/the-beginning-of-us',
        external: true,
      },
    ],
  },
];
