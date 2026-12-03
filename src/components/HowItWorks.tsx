const STAGES = [
  {
    top: 'Frame the loop',
    clause: 'Map the real path, including the part no one owns. Name the failure before choosing a stack.',
  },
  {
    top: 'Build the spine',
    clause: 'Contract, indexer, SDK, then the interface. Every layer testable without the next one.',
  },
  {
    top: 'Prove it twice',
    clause: 'Recompute locally and ask the chain. A forged input has to fail both, not one.',
  },
  {
    top: 'Leave it legible',
    clause: 'A README, a running demo, and a receipt someone else can check without you.',
  },
];

export function HowItWorks() {
  return (
    <section className="section how" aria-labelledby="how-title">
      <div className="wrap">
        <h2 id="how-title" data-reveal>
          How the work runs.
        </h2>
        <div className="stages" data-reveal>
          {STAGES.map((stage) => (
            <div className="stage-seg" key={stage.top}>
              <span className="stage-seg__top">{stage.top}</span>
              <span className="stage-seg__clause">{stage.clause}</span>
            </div>
          ))}
        </div>
        <p className="stages-note">
          The order is the point: the data path exists before the interface explains it, and the
          proof exists before the demo claims it.
        </p>
      </div>
    </section>
  );
}
