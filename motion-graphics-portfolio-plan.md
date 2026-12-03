# Motion Graphics Portfolio Plan — "Systems in Motion"

Prepared for: Allison (`mallison031`)
Date: 2026-12-03
Data window: 2026-01-01 → 2026-12-03 (account created 2026-03-25; activity begins June)

---

## 1. What the GitHub data says

Source: GitHub GraphQL `contributionsCollection`, commit contributions by repository for 2026.
Total: **1,755 commits** authored across 46+ orgs/repos. Also 2,231 issue contributions, 603 PRs, 23 reviews.

### Track ranking by commits

| Track | Commits | Share |
|---|---:|---:|
| **Stellar / Soroban (all work)** | **1,422** | **81.0%** |
| — Accensa (x402 merchant payments) | 486 | 27.7% |
| — Tollcraft (Soroban cost tooling, incl. 4 related) | 475 | 27.1% |
| — Pactwright (refundable AI-agent purchases) | 403 | 23.0% |
| — StaffPurse (spend control, BMONI + Soroban) | 3 | 0.2% |
| — Ecosystem long tail (SoroTrail, Remitwise, MergePay, TrusTrove, Fortexa, KeyLease, etc.) | 126 | 7.2% |
| NEAR (admit 70, accensa-till 67, patron 1) | 138 | 7.9% |
| Personal apps / learning (Ecommerce 72, Telegram bot 34, NT_App 5) | 111 | 6.3% |
| AI dev tooling / other (pr-reviewer 78, recoding 3, Ghost Protocol 3) | 84 | 4.8% |

### Answer

- **Primary track: Stellar/Soroban.** 81% of all commits. This is not close.
- **Most-worked product line inside it: Accensa (486),** x402 merchant payments. Tollcraft is effectively tied at 475; Pactwright is third at 403 but is the newest and fastest build (403 commits in ~5 weeks from 2026-10-28, vs ~5 months for the other two).
- **Most-worked other track: AI-agent commerce.** Pactwright (403) plus pr-reviewer and Ghost Protocol totals **484 commits**, which makes it your second thematic track, slightly ahead of Tollcraft as a theme.
- **Largest track outside Stellar: NEAR (138)** — hospital-deposit guarantees (`admit`), escrowed patronage (`patron`), and the NEAR-side seller till (`accensa-till`).

Caveat: "track" is inferred from repository clustering and commit volume; there are no GitHub labels defining tracks. Issue volume (2,231) reflects an issue-driven workflow, so commits were used as the focus signal.

**Language mix:** TypeScript 45%, Rust 40%, JavaScript 5%, CSS 4%, rest Python/Go/Vue/Dart.
This is the portfolio's proof point: you build the systems, not just animate diagrams of them.

---

## 2. Positioning

**One line:** Motion design for developer tools and on-chain payments. I make complex systems legible, and I build them myself.

**Audience:** Stellar/Soroban and AI-agent startups, dev-tool companies, ecosystem/hackathon teams, studios needing technical explainers.

**Differentiator:** Every case film is grounded in a real product with real commits, real contracts, and real UI. No stock "blockchain" visuals.

---

## 3. Portfolio architecture (website + embedded reel)

**Home**
- Tap-to-begin showreel cover (30–40s). Do not promise autoplay audio; start sound from the tap.
- Three flagship case cards + one line of positioning.
- Proof strip: 1,755 commits · 6 orgs · 81% Stellar/Soroban · Rust + TypeScript.

**Work (ordered by your actual focus)**
1. Accensa — "Paid, then proven"
2. Pactwright — "Refunds by construction"
3. Tollcraft — "The cost you can't see"
4. StaffPurse or NEAR (`admit` / `patron`) — range piece
5. One experimental piece (kinetic type or UI motion) to show craft outside diagrams

**Process**
- "Repo to film" in four boards: README → storyboard → animated diagram → render.
- Shows how you work and why the technical accuracy holds.

**About + Contact**
- Short bio, tools (After Effects, Figma, HyperFrames, ffmpeg, Blender if used), availability.
- Link to GitHub and each product site.

All pages: 1080p masters, lazy-loaded video, captions, poster frames, <2s LCP target.

---

## 4. The five pieces

### Piece 1 — Accensa: "Paid, then proven" (60s + 15s + 6s loop)
Primary track. x402 merchant payments on Stellar.
- Beat 1: an agent requests a paid resource.
- Beat 2: the 402 challenge; payment settles in XLM/USDC.
- Beat 3: the receipt anchors on-chain (`accensa-contracts`).
- Beat 4: the merchant back office (`accensa-app`) reconciles, live.
- 6s loop: receipt hash pulsing into an anchored block.
- Real artifacts: testnet transaction, dashboard capture, `@accensa/sdk` call.

### Piece 2 — Pactwright: "Refunds by construction" (60s + 15s + 6s loop)
Second thematic track, AI-agent commerce; newest work.
- Beat 1: buyer's cap is locked, not charged.
- Beat 2: seller delivers; the verifier reads and returns a signed verdict.
- Beat 3: code decides payment; the remainder auto-refunds.
- Beat 4: the studio timeline shows each pact's proof and certificate check.
- 6s loop: verdict tick splitting the cap into paid/refunded.
- Guardrail: label as testnet and unaudited; never imply an audit.

### Piece 3 — Tollcraft: "The cost you can't see" (60s + 15s + 6s loop)
Deepest technical piece. Soroban cost-awareness pipeline.
- Beat 1: linter flags an input-independent cost anti-pattern.
- Beat 2: `soroban-budget-assert` fails CI with a real instruction count.
- Beat 3: `soroban-cost-profiler` traces where the instructions went (data-viz motion).
- Beat 4: the fix lands; CI goes green; the budget headroom is shown.
- 6s loop: instruction budget bar draining and recovering.

### Piece 4 — Range piece: StaffPurse or NEAR (45s)
Choose one:
- **StaffPurse:** capped virtual cards, instant freeze, daily Merkle roots anchored on Soroban. Strongest "fintech for real people" story.
- **NEAR (admit + patron):** hospital-deposit guarantees and quorum-released patronage. Strongest escrow/refund mechanics story.
Recommended: StaffPurse, because the Soroban anchoring is yours and the visual language (cards, freeze, live spend) is more distinctive than another escrow diagram.

### Piece 5 — Experimental (15–20s)
Kinetic typography or a pure sound-design loop. Purpose: show taste and craft, not just explainers.

---

## 5. Motion system

One portfolio brand, product-specific accents:
- Type: one display face + one mono for code/terminal.
- Palette: neutral base; sample each product's accent from its live site (pactwright.github.io, Tollcraft docs, Accensa app) so case films feel native but the portfolio reads as one body of work.
- Grid: consistent 12-col layout for diagrams; diagrams always animate from real system steps, never decorative blocks.
- Sound: one sonic identity (soft UI ticks, low synth bed). Loudness target -14 LUFS.
- Motion rules: 24fps for film feel or 30fps for UI clarity; consistent easing tokens; captions burned in plus SRT.

---

## 6. Production pipeline

1. **Script from source.** Pull mechanics from READMEs, contracts, and product docs. No invented metrics.
2. **Storyboard.** Figma boards, one per beat, with the real artifact named on each board.
3. **Build diagrams as data.** SVG/HTML driven by the actual steps; animate with After Effects or HyperFrames (HTML → video).
4. **Capture real product.** Screen-record `accensa-app`, `Pactwright-studio`, docs sites; capture CLI with asciinema; screenshot testnet explorers.
5. **Edit + sound.** Master 4K, deliver 1080p; cuts for 16:9, 9:16, 1:1.
6. **QA.** Check every on-screen number against the repo or explorer; confirm testnet labels; check captions and safe areas.

---

## 7. Four-week schedule

| Week | Work | Output |
|---|---|---|
| 1 | Positioning, 3 scripts, storyboards, motion system, site skeleton | Locked boards + brand tokens |
| 2 | Produce Accensa film + loops; storyboard Pactwright | 1 film, 2 cuts, 3 stills |
| 3 | Produce Pactwright + Tollcraft films; start range piece | 2 films, loops, stills |
| 4 | Range + experimental pieces, reel edit, site build, copy, QA, launch | Full site + 30–40s reel |

If time is tight, ship Weeks 1–3 (three flagship films + reel) and add the range pieces after launch.

---

## 8. Launch and distribution

- Publish site; embed each film on the matching org page (`pactwright.github.io`, Tollcraft docs, Accensa).
- GitHub: add a portfolio banner/link to the org READMEs you control.
- X and LinkedIn: one post per case, 6s loop + 3 stills, plain-language hook ("How a refund happens without a support ticket").
- Vimeo/YouTube: full films with chapters; site links out.
- Optional: Dribbble/Behance for stills, not as primary.

---

## 9. Success metrics (60 days)

- 3 flagship films + 1 reel + at least 6 short loops shipped.
- Site Lighthouse performance ≥ 90; LCP < 2s.
- 50%+ average watch-through on the 60s films.
- 3 inbound conversations from Stellar, AI-agent, or dev-tool companies.
- At least one product org embeds or links a film.

---

## 10. Guardrails

- Never claim an audit. Pactwright is explicitly testnet and unaudited.
- Never publish a cost or performance number that was not measured; cite the repo or explorer.
- Get a quick OK from collaborators before using Ghost Protocol or StaffPurse assets.
- Keep client/org branding accurate; do not restyle logos.
- Do not promise autoplay audio anywhere in the site or launch copy.

---

## Appendix — Data table (commits by repository, 2026)

Top repositories:
Tollcraft/soroban-cost-linter 226 · Tollcraft/soroban-budget-assert 203 · accensa/accensa-app 169 · accensa/accensa-contracts 163 · Pactwright/Pactwright-Kit 151 · Pactwright/Pactwright-studio 103 · wagmiiii/pr-reviewer 78 · accensa/x402-facilitator-stellar 78 · mallison031/Ecommerce 72 · mallison031/admit 70 · Pactwright/pactwright.github.io 68 · accensa/accensa-till 67 · Pactwright/Pactwright-contracts 60.

Long tail (1–15 commits each): SoroTrail/SoroBeacon, Remitwise, MergePay, TrusTrove, Xelma, Invoice-Liquidity-Network, Fortexa, Payflow, QuickLendX, Credence, SoroLens, KeyLease, ProtocolCanary, Wayfare, Airlock, StaffPurse, NairaTrader (`NT_App`), and others.
