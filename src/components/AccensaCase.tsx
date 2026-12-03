const CONTRACT = 'CBHRJU7CF4XIFRNDITFHNQHABKBMFM2FYFHLGWN3JGSFYYCDSMDAWPRV';

const ARCH = [
  { name: 'Agent', role: 'Requests a paid resource.' },
  { name: 'x402 endpoint', role: 'Answers 402 with terms.' },
  { name: 'Facilitator', role: 'Checks the authorization, submits it, pays the fee.' },
  { name: 'Stellar', role: 'Settles the SAC transfer.' },
  { name: 'Indexer', role: 'Decodes transfers, attributes routes, advances a cursor.' },
  { name: 'PostgreSQL', role: 'Holds the payments the merchant owns.' },
  { name: 'ReceiptAnchor', role: 'Anchors a Merkle root per batch.' },
];

export function AccensaCase() {
  return (
    <section className="section" id="accensa" aria-labelledby="accensa-title">
      <div className="wrap">
        <div className="case-head" data-reveal>
          <div>
            <h2 id="accensa-title">Accensa</h2>
            <div className="case-meta">
              <div>
                Role
                <strong>Full stack: contracts, indexer, SDK, interface</strong>
              </div>
              <div>
                Year
                <strong>2026</strong>
              </div>
              <div>
                Status
                <strong>Testnet. Unaudited.</strong>
              </div>
            </div>
          </div>
          <div>
            <p>
              x402 lets an agent pay for an API call in the request. It also moves the payment onto
              a ledger the merchant does not control. Accensa gives the seller the missing record:
              revenue, route attribution, and a receipt anyone can verify.
            </p>
          </div>
        </div>

        <div className="case-body" data-reveal>
          <div>
            <h3>The gap</h3>
            <p>
              When payment settles on Stellar, the merchant&rsquo;s database never sees the event.
              There is no revenue view, no way to tell which route earned a payment, and no shared
              artifact when an agent operator disputes a charge.
            </p>
          </div>
          <div>
            <h3>The build</h3>
            <p>
              A Soroban receipts contract, a Rust refund vault, a TypeScript indexer, a facilitator
              for x402 on Stellar, a browser SDK, and a Next.js back office. Four repositories, one
              path from request to proof.
            </p>
          </div>
          <div>
            <h3>What is proven</h3>
            <p>
              Batch #1 holds four transactions. Its leaf and two-sibling proof resolve to the
              anchored root locally, and the same check returns true against the contract on
              testnet. A forged leaf fails both.
            </p>
          </div>
        </div>

        <div className="arch" data-reveal>
          <h3>One payment, seven stages.</h3>
          <div className="arch-flow">
            {ARCH.map((node, index) => (
              <div
                key={node.name}
                className={index === ARCH.length - 1 ? 'arch-node arch-node--accent' : 'arch-node'}
              >
                <span className="arch-node__name">{node.name}</span>
                <span className="arch-node__role">{node.role}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="code-block" data-reveal>
          <div>
            <h3>The check, in the SDK.</h3>
            <p>
              Sorted-pair SHA-256 hashing from leaf to root. The contract implements the same check
              independently; the verify route runs both and reports each answer. The snippet is the
              shipped function, reformatted.
            </p>
            <p className="case-link">
              <a href="https://github.com/accensa/accensa-contracts" target="_blank" rel="noreferrer">
                Read the contract ↗
              </a>
            </p>
          </div>
          <pre aria-label="verifyReceipt function from the Accensa SDK">
            <code>
              <span className="c">// packages/sdk/merkle.ts</span>
              {'\n'}
              export function verifyReceipt(
              {'\n  '}leaf: string,
              {'\n  '}proof: string[],
              {'\n  '}root: string,
              {'\n'}): boolean {'{'}
              {'\n  '}if (proof.length &gt; MAX_PROOF_LEN) {'{'}
              {'\n    '}throw new Error(
              {'\n      '}`proof length exceeds MAX_PROOF_LEN (${'{'}MAX_PROOF_LEN{'}'})`,
              {'\n    '});
              {'\n  }'}
              {'\n\n  '}let computed = decodeHash(leaf, <span className="s">&apos;leaf&apos;</span>);
              {'\n\n  '}for (const siblingHex of proof) {'{'}
              {'\n    '}const sibling = decodeHash(siblingHex, <span className="s">&apos;proof entries&apos;</span>);
              {'\n    '}const [lo, hi] =
              {'\n      '}Buffer.compare(computed, sibling) &lt;= 0
              {'\n        '}? [computed, sibling]
              {'\n        '}: [sibling, computed];
              {'\n    '}computed = createHash(<span className="s">&apos;sha256&apos;</span>)
              {'\n      '}.update(Buffer.concat([lo, hi]))
              {'\n      '}.digest();
              {'\n  }'}
              {'\n\n  '}return computed.equals(decodeHash(root, <span className="s">&apos;root&apos;</span>));
              {'\n}'}
            </code>
          </pre>
        </div>

        <div className="shot" data-reveal>
          <figure>
            <img
              src="/images/accensa-verify.png"
              alt="Accensa verify screen with batch 1, the receipt leaf, its two proof hashes, and a green Proof Verified verdict."
              width={2880}
              height={2200}
              loading="lazy"
            />
            <figcaption>
              Batch #1, verified in the local app: local recomputation and the contract agree. The
              leaf is c476fc05…b56c; the contract is {CONTRACT.slice(0, 8)}…{CONTRACT.slice(-4)}.
            </figcaption>
          </figure>
        </div>

        <div className="range" data-reveal>
          <a href="https://pactwright.github.io/" target="_blank" rel="noreferrer">
            <figure>
              <img
                src="/images/pactwright-site.png"
                alt="Pactwright landing page: refunds for AI-agent purchases, made visible and provable."
                loading="lazy"
              />
              <figcaption>
                <strong>Pactwright</strong>
                <span>Escrowed purchases, checked by a verifier. ↗</span>
              </figcaption>
            </figure>
          </a>
          <a href="https://tollcraft.github.io/docs/" target="_blank" rel="noreferrer">
            <figure>
              <img
                src="/images/tollcraft-docs.png"
                alt="Tollcraft documentation site for the Soroban cost-awareness pipeline."
                loading="lazy"
              />
              <figcaption>
                <strong>Tollcraft</strong>
                <span>Cost awareness from lint to trace. ↗</span>
              </figcaption>
            </figure>
          </a>
        </div>
      </div>
    </section>
  );
}
