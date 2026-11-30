const rows: [string, string][] = [
  ["Rent halts during vacancies", "Guaranteed rent, even in vacancy, after 3-month stabilisation"],
  ["Deposit paid only after move-in", "3-month upfront deposit paid to you on signing"],
  ["Multiple brokers and vendors", "One integrated relationship"],
  ["Deposit sits idle until returned", "Deposit earns an indicative ~1.67% monthly via BHuME Pay"],
  ["Retail tenant sourcing", "Corporate-grade, verified premium tenants"],
  ["Hidden fees & reconciliation gaps", "A clean 10% transparent structure"],
  ["Unfurnished homes fetch lower rent", "Premium furnishing & styling included"],
  ["No protection on your deposit", "BHuME Pay protection layer on your deposit"],
  ["Owner manages the managers", "YoFo manages the experience"],
];

export function OwnerExtras() {
  return (
    <section className="v2-sec" id="difference">
      <div className="v2-wrap">
        <div className="v2-head rv">
          <p className="eyebrow">The Difference</p>
          <h2>
            Typical rental <em>vs YoFo.</em>
          </h2>
        </div>
        <div className="v2-diff rv">
          <div className="v2-diff-row head">
            <span>Typical rental</span>
            <b>With YoFo</b>
          </div>
          {rows.map((r) => (
            <div key={r[0]} className="v2-diff-row">
              <span>{r[0]}</span>
              <b>{r[1]}</b>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
