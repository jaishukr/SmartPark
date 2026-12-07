import { useState } from "react";
import { formatDuration } from "../data/parkingUtils";

export default function ParkingLotMap({ slots, now, onExpandSlots, onCheckout }) {
  const [filter, setFilter] = useState("ALL");
  const [visibleLimit, setVisibleLimit] = useState(24);

  const filteredSlots = slots.filter((slot) => {
    if (filter === "AVAILABLE") return slot.status === "AVAILABLE";
    if (filter === "OCCUPIED") return slot.status === "OCCUPIED";
    if (filter === "CAR") return slot.allowedType === "CAR";
    if (filter === "BIKE") return slot.allowedType === "BIKE";
    return true;
  });

  const shownSlots = filteredSlots.slice(0, visibleLimit);

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>Live 2D Parking Lot Map ({slots.length} Total Bays)</h2>
          <p className="muted-text">Scalable Zone Grid — Add bays dynamically anytime</p>
        </div>

        <div className="lot-controls">
          <select className="select-input" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="ALL">Filter: All Bays ({slots.length})</option>
            <option value="AVAILABLE">Available Only</option>
            <option value="OCCUPIED">Occupied Only</option>
            <option value="CAR">Car Zone (A-Series)</option>
            <option value="BIKE">Bike Zone (B-Series)</option>
          </select>

          <button type="button" className="secondary-btn" onClick={() => onExpandSlots("CAR", 5)}>
            +5 Car Bays
          </button>
          <button type="button" className="secondary-btn" onClick={() => onExpandSlots("BIKE", 5)}>
            +5 Bike Bays
          </button>
        </div>
      </div>

      <div className="parking-lot">
        <div className="driving-lane">
          <span>ENTRY GATE ➔</span>
          <span>AUTOMATED SENSOR CORRIDOR</span>
          <span>➔ EXIT & BILLING</span>
        </div>

        <div className="slot-grid">
          {shownSlots.map((slot) => (
            <div
              key={slot.slotId}
              className={`slot-card ${slot.status === "OCCUPIED" ? "occupied" : "available"}`}
            >
              <div className="slot-header">
                <span className="slot-id">
                  {slot.slotId} {slot.isVipZone ? "★" : ""}
                </span>
                <span className="type-pill">{slot.allowedType}</span>
              </div>

              {slot.status === "OCCUPIED" ? (
                <div className="slot-body">
                  <strong className="plate-tag">{slot.vehicleNumber}</strong>
                  <span className="vehicle-meta">{slot.color} • {slot.makeModel}</span>
                  <div className="slot-footer-row">
                    <span className="timer-tag">{formatDuration(now - slot.entryTime)}</span>
                    <button
                      type="button"
                      className="mini-exit-btn"
                      onClick={() => onCheckout(slot)}
                    >
                      Exit
                    </button>
                  </div>
                </div>
              ) : (
                <div className="slot-body">
                  <span className="open-text">
                    {slot.isVipZone ? "VIP Priority Bay" : "Open Bay"}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredSlots.length > visibleLimit && (
          <div className="load-more-row">
            <button
              type="button"
              className="secondary-btn"
              onClick={() => setVisibleLimit((prev) => prev + 24)}
            >
              Show More Bays ({filteredSlots.length - visibleLimit} remaining)
            </button>
          </div>
        )}
      </div>
    </section>
  );
}