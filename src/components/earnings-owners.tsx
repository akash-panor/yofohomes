const dashboardRows = [
  {
    label: "Monthly rent",
    value: "₹1,00,000",
    note: "Settled on the 5th",
    up: true,
  },
  {
    label: "Deposit earnings (BHuME Pay)",
    value: "₹8,350",
    note: "This month, at 1.67%",
    up: true,
  },
  {
    label: "Vacancy cover",
    value: "Active",
    note: "Post-stabilisation",
    up: true,
  },
  {
    label: "Maintenance ticket",
    value: "Closed",
    note: "AC service, 2 days ago",
    up: false,
  },
];

export function OwnerEarnings() {
  return (
    <section className="v2-sec band" id="dashboard">
      <div className="v2-wrap v2-dash-grid">
        <div className="rv">
          <p className="eyebrow">Real-Time Owner Dashboard</p>
          <h2>
            Your property, <em>always visible.</em>
          </h2>
          <p className="sec-sub" style={{ maxWidth: "52ch" }}>
            Rent settlements, deposit earnings, vacancy cover and maintenance, all tracked in one
            place. No phone calls, no chasing statements. Log in and see exactly what your home did
            this month.
          </p>
          <ul className="v2-dash-list">
            <li>Live rent and settlement tracking</li>
            <li>BHuME Pay deposit earnings, credited monthly</li>
            <li>Inspection reports with photos</li>
            <li>Maintenance tickets, start to closure</li>
          </ul>
        </div>
        <div className="v2-dash rv" aria-label="Illustrative owner dashboard preview">
          <div className="v2-dash-top">
            <span className="d-logo">YoFo Owner Dashboard</span>
            <span className="d-live">
              <i />
              Live
            </span>
          </div>
          <div className="v2-dash-hero">
            <span>Total received this year</span>
            <b>₹12,96,000</b>
            <span className="d-sub">Rent ₹12,00,000 · Deposit earnings ₹96,000</span>
          </div>
          <div className="v2-dash-rows">
            {dashboardRows.map((row) => (
              <div key={row.label} className="v2-dash-row">
                <div>
                  <b>{row.label}</b>
                  <span>{row.note}</span>
                </div>
                <b className={row.up ? "up" : ""}>{row.value}</b>
              </div>
            ))}
          </div>
          <p className="v2-dash-note">
            Illustrative preview. Actual dashboard reflects your property and agreement.
          </p>
        </div>
      </div>
    </section>
  );
}
