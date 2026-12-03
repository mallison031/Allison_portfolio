export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="wrap">
        <div className="about-grid">
          <dl className="about-facts" data-reveal>
            <div>
              <dt>Focus</dt>
              <dd>Stellar / Soroban</dd>
            </div>
            <div>
              <dt>Second track</dt>
              <dd>AI-agent commerce</dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>TypeScript 45%, Rust 40%</dd>
            </div>
            <div>
              <dt>Studied</dt>
              <dd>BSc Agriculture, OOU</dd>
            </div>
            <div>
              <dt>Repositories in 2026</dt>
              <dd>71</dd>
            </div>
          </dl>
          <div className="about-copy" data-reveal>
            <h2 id="about-title">From the farm to the ledger.</h2>
            <p>
              I studied agriculture at Olabisi Onabanjo University, then taught myself to build
              software. It was not a detour: farming taught me that a system only works when every
              condition is right, and code is the same discipline with faster feedback.
            </p>
            <p>
              I start with the ledger, because that is where a payment is either true or not. Then I
              build the way to read it without trusting the person who built it. Contract, events,
              SDK, screen: one person can hold the whole path, so nothing in the demo is a promise
              the system cannot keep.
            </p>
            <p>
              The motion work is part of the same argument. A film should make the mechanism
              obvious, not decorate it.
            </p>
          </div>
          <div className="about-record" data-reveal>
            <div>
              <h3>Built this year</h3>
              <ul className="record-list">
                <li>
                  <span>Accensa · x402 receipts, dashboard, facilitator</span>
                  <span className="year">486 commits</span>
                </li>
                <li>
                  <span>Tollcraft · Soroban cost pipeline</span>
                  <span className="year">471 commits</span>
                </li>
                <li>
                  <span>Pactwright · escrowed agent purchases</span>
                  <span className="year">403 commits</span>
                </li>
                <li>
                  <span>NEAR · admit, Accensa Till</span>
                  <span className="year">138 commits</span>
                </li>
              </ul>
            </div>
            <div>
              <h3>Also in the portfolio</h3>
              <ul className="record-list">
                <li>
                  <span>pr-reviewer · agentic review tooling</span>
                  <span className="year">78 commits</span>
                </li>
                <li>
                  <span>Ecommerce · storefront and orders</span>
                  <span className="year">72 commits</span>
                </li>
                <li>
                  <span>Telegram Bot · Python service</span>
                  <span className="year">34 commits</span>
                </li>
                <li>
                  <span>SoroTrail + SoroBeacon · events and alerts</span>
                  <span className="year">15 commits</span>
                </li>
                <li>
                  <span>
                    <a href="#portfolio">All twenty-eight repositories ↑</a>
                  </span>
                  <span className="year">2026</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
