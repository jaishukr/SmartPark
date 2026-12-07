import { calculateFee, formatDuration } from "../data/parkingUtils";

export default function ActiveSessionsTable({ slots, now, onCheckout }) {
  const occupiedSlots = slots.filter((s) => s.status === "OCCUPIED");

  return (
    <section className="panel">
      <h2>Active Parked Vehicles & Live Tariff ({occupiedSlots.length})</h2>
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Bay</th>
              <th>Type</th>
              <th>Vehicle & Model</th>
              <th>Pass Tier</th>
              <th>Elapsed</th>
              <th>Live Fee</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {occupiedSlots.map((slot) => {
              const bill = calculateFee(slot.entryTime, now, slot.allowedType, slot.passTier);
              return (
                <tr key={slot.slotId}>
                  <td><strong>{slot.slotId}</strong></td>
                  <td>{slot.allowedType}</td>
                  <td>
                    <strong>{slot.vehicleNumber}</strong>
                    <div className="muted-text">{slot.color} {slot.makeModel} ({slot.fuelType})</div>
                  </td>
                  <td>
                    <span className={`tier-badge ${slot.passTier.toLowerCase()}`}>
                      {slot.passTier.replace("_", " ")}
                    </span>
                  </td>
                  <td>{formatDuration(now - slot.entryTime)}</td>
                  <td>
                    <strong>₹{bill.amount}</strong> ({bill.billedHours} hr)
                  </td>
                  <td>
                    <button
                      type="button"
                      className="checkout-btn"
                      onClick={() => onCheckout(slot)}
                    >
                      Exit & Bill
                    </button>
                  </td>
                </tr>
              );
            })}
            {occupiedSlots.length === 0 && (
              <tr>
                <td colSpan="7" className="empty-row">No vehicles currently parked.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}