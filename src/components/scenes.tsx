import type { CSSProperties, ReactNode } from 'react';
import type { FilmScene } from './FilmPlayer';

export const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
export const ease = (value: number) => 1 - Math.pow(1 - clamp01(value), 3);
export const between = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));

export function reveal(p: number, delay = 0, distance = 14): CSSProperties {
  const t = ease(between(p, delay, Math.min(1, delay + 0.34)));
  return { opacity: t, transform: `translateY(${(1 - t) * distance}%)` };
}

function Arrow({ p, vertical = false }: { p: number; vertical?: boolean }) {
  return (
    <span
      className={vertical ? 'scene-arrow scene-arrow--v' : 'scene-arrow'}
      style={{ transform: `scale${vertical ? 'Y' : 'X'}(${ease(p)})` }}
      aria-hidden="true"
    />
  );
}

function Flow({ children }: { children: ReactNode }) {
  return <div className="scene-flow">{children}</div>;
}

/* ---------------- showreel ---------------- */

export const showreelScenes: FilmScene[] = [
  {
    id: 'open',
    label: 'Open',
    start: 0,
    end: 4,
    caption: 'Allison, full-stack developer and motion designer.',
    transcript:
      'Title card: Allison, systems in motion. The reel moves through four shipped systems, then the stack behind them.',
    render: (p) => (
      <div className="scene-fill">
        <div className="stage-topline">
          <span>Allison</span>
          <span>Showreel / 2026</span>
        </div>
        <div className="scene-stack">
          <div className="stage-display scene-xl" style={reveal(p, 0, 10)}>
            Systems
          </div>
          <div className="stage-display scene-xl scene-dim" style={reveal(p, 0.12, 16)}>
            in motion
          </div>
        </div>
        <div className="scene-foot">
          <span className="stage-caption">Full-stack developer. Motion designer.</span>
          <span className="stage-num">00:36</span>
        </div>
      </div>
    ),
  },
  {
    id: 'accensa',
    label: 'Accensa',
    start: 4,
    end: 11,
    caption: 'Accensa turns x402 payments into attributed, verifiable receipts.',
    transcript:
      'Accensa: an agent requests a paid resource, the endpoint answers with an x402 challenge, Stellar settles the payment, and a receipt anchors on-chain.',
    render: (p) => (
      <div className="scene-fill">
        <div className="stage-topline">
          <span>Accensa</span>
          <span>x402 payments</span>
        </div>
        <div className="scene-main">
          <div>
            <div className="stage-display scene-lg" style={reveal(p, 0, 10)}>
              402
            </div>
            <div className="stage-caption" style={reveal(p, 0.1)}>
              Payment required, then proven.
            </div>
          </div>
          <Flow>
            <div className="stage-node">
              <div className="stage-node__label">Agent</div>
              <div className="stage-node__value">requests</div>
            </div>
            <Arrow p={between(p, 0.12, 0.4)} />
            <div className="stage-node">
              <div className="stage-node__label">Endpoint</div>
              <div className="stage-node__value">challenges</div>
            </div>
            <Arrow p={between(p, 0.36, 0.64)} />
            <div className="stage-node">
              <div className="stage-node__label">Stellar</div>
              <div className="stage-node__value">settles</div>
            </div>
          </Flow>
        </div>
        <div className="scene-receipt" style={{ opacity: ease(between(p, 0.62, 0.9)) }}>
          <span className="stage-pill">Receipt anchored</span>
          <span className="stage-code">c476fc05…b56c</span>
        </div>
        <p className="stage-caption">
          Rust contracts, indexer, SDK, and a Next.js back office. One loop.
        </p>
      </div>
    ),
  },
  {
    id: 'pactwright',
    label: 'Pactwright',
    start: 11,
    end: 18,
    caption: 'Pactwright pays the seller only after a verifier reads the delivery.',
    transcript:
      'Pactwright: an AI agent buys something, the money waits in escrow on Stellar, a verifier checks the delivery, and code splits the cap between the seller and the buyer.',
    render: (p) => (
      <div className="scene-fill">
        <div className="stage-topline">
          <span>Pactwright</span>
          <span>AI-agent purchases</span>
        </div>
        <div className="stage-display scene-md" style={reveal(p, 0, 10)}>
          The cap waits for a verdict.
        </div>
        <div className="stage-split">
          <div className="stage-card" style={reveal(p, 0.2)}>
            <div className="stage-node__label">Delivered</div>
            <div className="stage-node__value">Seller paid</div>
            <div className="stage-bar" style={{ marginTop: '1.2cqw', transform: `scaleX(${ease(between(p, 0.4, 0.7))})` }} />
          </div>
          <div className="stage-card" style={reveal(p, 0.34)}>
            <div className="stage-node__label">Not delivered</div>
            <div className="stage-node__value">Buyer refunded</div>
            <div
              className="stage-bar"
              style={{
                marginTop: '1.2cqw',
                background: 'var(--fill-soft)',
                transform: `scaleX(${ease(between(p, 0.52, 0.82))})`,
              }}
            />
          </div>
        </div>
        <p className="stage-caption">Escrow on Stellar. A model reads; code decides.</p>
      </div>
    ),
  },
  {
    id: 'tollcraft',
    label: 'Tollcraft',
    start: 18,
    end: 25,
    caption: 'Tollcraft accounts for every instruction before a contract reaches mainnet.',
    transcript:
      'Tollcraft: a linter catches expensive patterns at compile time, a budget assertion fails CI with a real measured cost, and a profiler names where the instructions went.',
    render: (p) => (
      <div className="scene-fill">
        <div className="stage-topline">
          <span>Tollcraft</span>
          <span>Soroban cost pipeline</span>
        </div>
        <div className="stage-display scene-md" style={reveal(p, 0, 10)}>
          The cost you cannot see.
        </div>
        <div className="scene-budget">
          <div className="scene-budget__track">
            <span
              style={{
                width: `${100 - 46 * ease(between(p, 0.25, 0.62))}%`,
                background: 'var(--accent)',
              }}
            />
          </div>
          <div className="scene-budget__labels">
            <span>budget</span>
            <span style={{ opacity: ease(between(p, 0.55, 0.8)) }}>CI gate fails</span>
          </div>
        </div>
        <Flow>
          <div className="stage-node">
            <div className="stage-node__label">Tier 1</div>
            <div className="stage-node__value">Lint</div>
          </div>
          <Arrow p={between(p, 0.2, 0.45)} />
          <div className="stage-node">
            <div className="stage-node__label">Tier 2</div>
            <div className="stage-node__value">Assert</div>
          </div>
          <Arrow p={between(p, 0.4, 0.65)} />
          <div className="stage-node">
            <div className="stage-node__label">Tier 3</div>
            <div className="stage-node__value">Profile</div>
          </div>
        </Flow>
        <p className="stage-caption">Compile time, test time, then the trace.</p>
      </div>
    ),
  },
  {
    id: 'stack',
    label: 'Stack',
    start: 25,
    end: 31,
    caption: 'Contracts, indexers, SDKs, interfaces, and the CI that holds them together.',
    transcript:
      'The stack: Rust, TypeScript, Next.js, PostgreSQL, Soroban, and CI. Built end to end, not handed off.',
    render: (p) => (
      <div className="scene-fill">
        <div className="stage-topline">
          <span>The stack</span>
          <span>End to end</span>
        </div>
        <div className="scene-stackgrid">
          {['Rust', 'TypeScript', 'Next.js', 'PostgreSQL', 'Soroban', 'CI'].map((word, i) => (
            <span key={word} style={reveal(p, i * 0.07, 10)}>
              {word}
            </span>
          ))}
        </div>
        <p className="stage-caption">Contracts, data, product, and the checks in between.</p>
      </div>
    ),
  },
  {
    id: 'end',
    label: 'End',
    start: 31,
    end: 36,
    caption: 'Full-stack. In motion. github.com/mallison031',
    transcript: 'End card: Full-stack. In motion. github.com/mallison031.',
    render: (p) => (
      <div className="scene-fill scene-center">
        <div className="stage-topline">
          <span>Allison</span>
          <span>2026</span>
        </div>
        <div className="scene-stack">
          <div className="stage-display scene-xl" style={reveal(p, 0, 8)}>
            Full-stack.
          </div>
          <div className="stage-display scene-xl scene-dim" style={reveal(p, 0.12, 12)}>
            In motion.
          </div>
        </div>
        <div className="scene-foot">
          <span className="stage-caption">github.com/mallison031</span>
          <span className="stage-num">End</span>
        </div>
      </div>
    ),
  },
];

/* ---------------- accensa case film ---------------- */

const LEAF = 'c476fc0553303ec4275bd4cb50ab7fa8182e343dbc4c721d7e2076fd77a5b56c';
const PROOF_A = '7ca64ee60e2b975f59f2a1f1cc1526d5b001a5c29f70291f316ba1c012a01bd1';
const PROOF_B = '1733fad16ada0c23d8cdaff52bea66bea308dddddcb79348842acef0065c9615';
const ROOT = 'c6ccdcdb57896fa4999d9dea6a5ef40523d55e46cf32b621d7ea4a582d90e6ac';

export const accensaScenes: FilmScene[] = [
  {
    id: 'title',
    label: 'Title',
    start: 0,
    end: 7,
    caption: 'Accensa, the merchant back-office for x402 sellers on Stellar.',
    transcript:
      'Accensa is the merchant back-office for x402 sellers on Stellar. The stack runs from Soroban contracts to a Next.js dashboard.',
    render: (p) => (
      <div className="scene-fill">
        <div className="stage-topline">
          <span>Accensa</span>
          <span>Case film / 2026</span>
        </div>
        <div>
          <div className="stage-display scene-xl" style={reveal(p, 0, 10)}>
            Accensa
          </div>
          <p className="stage-caption" style={{ ...reveal(p, 0.16), marginTop: '1.4cqw' }}>
            The merchant back-office for x402 sellers on Stellar.
          </p>
        </div>
        <div className="scene-foot">
          <span className="stage-caption">Rust · Soroban · TypeScript · Next.js · PostgreSQL</span>
          <span className="stage-num">01:10</span>
        </div>
      </div>
    ),
  },
  {
    id: 'problem',
    label: 'Problem',
    start: 7,
    end: 17,
    caption: 'The payment happens on a ledger the merchant does not control.',
    transcript:
      'When an x402 paywall sits in front of an API, payment stops being an event the backend records. The merchant is left without a revenue view, route attribution, or a shared record for a dispute.',
    render: (p) => (
      <div className="scene-fill">
        <div className="stage-topline">
          <span>The missing record</span>
          <span>Problem</span>
        </div>
        <div className="stage-display scene-md" style={reveal(p, 0, 10)}>
          Payment settles off your ledger.
        </div>
        <div className="scene-flow scene-flow--four">
          <div className="stage-node">
            <div className="stage-node__label">Agent</div>
            <div className="stage-node__value">pays</div>
          </div>
          <Arrow p={between(p, 0.1, 0.32)} />
          <div className="stage-node">
            <div className="stage-node__label">Endpoint</div>
            <div className="stage-node__value">returns data</div>
          </div>
          <Arrow p={between(p, 0.3, 0.52)} />
          <div className="stage-node">
            <div className="stage-node__label">Stellar</div>
            <div className="stage-node__value">settles</div>
          </div>
          <Arrow p={between(p, 0.5, 0.72)} />
          <div className="stage-node stage-node--empty">
            <div className="stage-node__label">Merchant DB</div>
            <div className="stage-node__value">never hears</div>
          </div>
        </div>
        <p className="stage-caption">
          No revenue view. No route attribution. No shared record when an agent operator disputes a charge.
        </p>
      </div>
    ),
  },
  {
    id: 'payment',
    label: 'Payment',
    start: 17,
    end: 30,
    caption: 'The client signs an authorization; the facilitator verifies and settles.',
    transcript:
      'The endpoint answers 402 with payment terms. The client signs an authorization. A facilitator checks the Soroban authorization entry and settles on Stellar, covering the network fee.',
    render: (p) => (
      <div className="scene-fill">
        <div className="stage-topline">
          <span>HTTP 402</span>
          <span>Payment</span>
        </div>
        <div className="scene-main scene-main--payment">
          <div className="stage-card" style={reveal(p, 0.02)}>
            <div className="scene-card-row">
              <span className="scene-kv">scheme</span>
              <span>exact</span>
            </div>
            <div className="scene-card-row">
              <span className="scene-kv">network</span>
              <span>stellar:testnet</span>
            </div>
            <div className="scene-card-row">
              <span className="scene-kv">asset</span>
              <span>XLM / USDC</span>
            </div>
            <div className="scene-card-row">
              <span className="scene-kv">payTo</span>
              <span>GCALKS…FKJ6</span>
            </div>
            <div className="scene-card-row">
              <span className="scene-kv">timeout</span>
              <span>60 seconds</span>
            </div>
          </div>
          <div>
            <div className="stage-display scene-lg" style={reveal(p, 0.15, 10)}>
              402
            </div>
            <div className="stage-caption" style={reveal(p, 0.25)}>
              Payment required, with terms the agent can read.
            </div>
            <div className="scene-receipt" style={{ marginTop: '1.6cqw', opacity: ease(between(p, 0.5, 0.8)) }}>
              <span className="stage-pill">Settled on Stellar</span>
            </div>
          </div>
        </div>
        <p className="stage-caption">
          The facilitator validates the authorization strictly, submits the invocation, and pays the network fee.
        </p>
      </div>
    ),
  },
  {
    id: 'index',
    label: 'Index',
    start: 30,
    end: 42,
    caption: 'The indexer rebuilds payment history from Stellar and attributes every route.',
    transcript:
      'The indexer decodes Stellar Asset Contract transfer events addressed to the merchant, attributes each payment to the route that earned it, and advances a cursor so nothing is rescanned or double-counted.',
    render: (p) => (
      <div className="scene-fill">
        <div className="stage-topline">
          <span>The indexer</span>
          <span>/api/sync</span>
        </div>
        <div className="stage-display scene-md" style={reveal(p, 0, 10)}>
          Transfers become a ledger you own.
        </div>
        <div className="scene-rows">
          {[
            ['SAC transfer event', 'decoded'],
            ['route', 'attributed'],
            ['ledger cursor', 'advanced'],
          ].map(([left, right], i) => (
            <div
              className="scene-rows__row"
              key={left}
              style={{ opacity: ease(between(p, 0.12 + i * 0.1, 0.4 + i * 0.1)) }}
            >
              <span>{left}</span>
              <span className="scene-kv">{right}</span>
            </div>
          ))}
        </div>
        <div className="scene-receipt" style={{ opacity: ease(between(p, 0.55, 0.85)) }}>
          <span className="stage-pill">PostgreSQL</span>
          <span className="stage-caption">one row per payment, scoped to the merchant</span>
        </div>
        <p className="stage-caption">
          The cursor is per merchant. A quiet merchant still advances; a missed sweep cannot silently double-count.
        </p>
      </div>
    ),
  },
  {
    id: 'receipt',
    label: 'Receipt',
    start: 42,
    end: 54,
    caption: 'Batch #1 anchors a Merkle root; the same proof verifies locally and on-chain.',
    transcript:
      'Every receipt belongs to a Merkle batch. Batch one anchors a root on Stellar. The same leaf, proof, and root verify locally in the SDK and independently against the ReceiptAnchor contract.',
    render: (p) => (
      <div className="scene-fill">
        <div className="stage-topline">
          <span>ReceiptAnchor</span>
          <span>Batch #1 · 4 transactions</span>
        </div>
        <div className="scene-main">
          <div className="scene-tree">
            <div className="scene-tree-row" style={reveal(p, 0.02, 6)}>
              <span className="scene-kv">leaf</span>
              <span>{LEAF.slice(0, 16)}…</span>
            </div>
            <div className="scene-tree-row" style={reveal(p, 0.12, 6)}>
              <span className="scene-kv">proof</span>
              <span>{PROOF_A.slice(0, 16)}…</span>
            </div>
            <div className="scene-tree-row" style={reveal(p, 0.2, 6)}>
              <span className="scene-kv">proof</span>
              <span>{PROOF_B.slice(0, 16)}…</span>
            </div>
            <div className="scene-tree-row" style={{ ...reveal(p, 0.3, 6), color: 'var(--ink-bright)' }}>
              <span className="scene-kv">root</span>
              <span>{ROOT.slice(0, 16)}…</span>
            </div>
          </div>
          <div>
            <div
              className="stage-pill"
              style={{ fontSize: '2.2cqw', minHeight: '5.6cqw', opacity: ease(between(p, 0.5, 0.78)) }}
            >
              Valid · checked twice
            </div>
            <div className="stage-code" style={{ marginTop: '1.6cqw', opacity: ease(between(p, 0.62, 0.9)) }}>
              verifyReceipt(leaf, proof, root) // true
            </div>
          </div>
        </div>
        <p className="stage-caption">
          One implementation in the SDK, one on the contract. A forged leaf returns false in both.
        </p>
      </div>
    ),
  },
  {
    id: 'dashboard',
    label: 'Dashboard',
    start: 54,
    end: 64,
    caption: 'The back office turns the chain into revenue, routes, and receipts.',
    transcript:
      'The dashboard shows the payments, totals, and receipt verification a merchant can read. This is the real verify screen from the app, checked against testnet batch one.',
    render: (p) => (
      <div className="scene-fill">
        <div className="stage-topline">
          <span>The back office</span>
          <span>Verify a receipt</span>
        </div>
        <div className="scene-media-grid">
          <div className="stage-media" style={{ marginTop: 0, opacity: ease(between(p, 0.02, 0.35)) }}>
            <img className="stage-crop" src="/images/accensa-verify.png" alt="Accensa verify screen showing a valid receipt" />
          </div>
          <div className="scene-claims">
            {[
              ['Revenue view', 'What came in today, by asset.'],
              ['Attribution', 'Which route earned each payment.'],
              ['Proof', 'A receipt anyone can verify.'],
            ].map(([title, body], i) => (
              <div
                className="scene-claim"
                key={title}
                style={{ opacity: ease(between(p, 0.16 + i * 0.1, 0.46 + i * 0.1)) }}
              >
                <strong>{title}</strong>
                <span>{body}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="stage-caption">
          A real verify screen: batch one, four transactions, validated locally and by the contract.
        </p>
      </div>
    ),
  },
  {
    id: 'end',
    label: 'End',
    start: 64,
    end: 70,
    caption: 'Four repositories, one system. github.com/accensa',
    transcript: 'End card: contract to dashboard, one loop. Four repositories, one system. github.com/accensa.',
    render: (p) => (
      <div className="scene-fill scene-center">
        <div className="stage-topline">
          <span>Accensa</span>
          <span>github.com/accensa</span>
        </div>
        <div className="scene-stack">
          <div className="stage-display scene-lg" style={reveal(p, 0, 8)}>
            Contract to dashboard.
          </div>
          <div className="stage-display scene-lg scene-dim" style={reveal(p, 0.12, 12)}>
            One loop.
          </div>
        </div>
        <div className="scene-foot">
          <span className="stage-caption">accensa-app · accensa-contracts · x402-facilitator-stellar · sdk</span>
          <span className="stage-num">End</span>
        </div>
      </div>
    ),
  },
];
