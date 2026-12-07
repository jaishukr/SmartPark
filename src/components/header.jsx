export default function Header({ slots, revenue, activePassesCount, onOpenPassModal }) {
  const availableCount = slots.filter((s) => s.status === "AVAILABLE").length;
  const occupiedCount = slots.length - availableCount;

  return (
    <header className="topbar">
      <div>
        <div className="brand-row">
          <h1>SmartPark Monitor</h1>
          <span className="live-pill">LIVE TELEMETRY</span>
        </div>
        <p className="subtitle">Automated Vehicle Detection, Pass Verification & Slab Billing</p>
      </div>

      <div className="topbar-actions">
        <div className="kpi-group">
          <div className="kpi-card">
            <span className="kpi-label">Available Bays</span>
            <strong className="kpi-value green-text">{availableCount} / {slots.length}</strong>
          </div>
          <div className="kpi-card">
            <span className="kpi-label">Occupied</span>
            <strong className="kpi-value red-text">{occupiedCount}</strong>
          </div>
          <div className="kpi-card">
            <span className="kpi-label">Active Passes</span>
            <strong className="kpi-value blue-text">{activePassesCount}</strong>
          </div>
          <div className="kpi-card">
            <span className="kpi-label">Today's Revenue</span>
            <strong className="kpi-value">₹{revenue}</strong>
          </div>
        </div>

        <button type="button" className="vip-cta-btn" onClick={onOpenPassModal}>
          + Apply VIP / Monthly Pass
        </button>
      </div>
    </header>
  );
}