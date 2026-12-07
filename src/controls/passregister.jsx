export default function PassRegistryPanel({ passes }) {
  return (
    <section className="panel">
      <h2>Registered VIP & Monthly Pass Holders ({passes.length})</h2>
      <div className="pass-cards-grid">
        {passes.map((pass) => (
          <div key={pass.passId} className="pass-card">
            <div className="pass-card-top">
              <strong>{pass.passId}</strong>
              <span className={`tier-badge ${pass.passTier.toLowerCase()}`}>
                {pass.passTier.replace("_", " ")}
              </span>
            </div>
            <div className="pass-plate">{pass.vehicleNumber}</div>
            <p className="muted-text">
              {pass.ownerName} • {pass.vehicleType} ({pass.color} {pass.makeModel})
            </p>
            <p className="pass-validity">Valid Until: {pass.validUntil}</p>
          </div>
        ))}
      </div>
    </section>
  );
}