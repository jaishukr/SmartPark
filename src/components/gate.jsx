import { useState } from "react";

export default function GateSimulator({ slots, findActivePass, onParkVehicle }) {
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [vehicleType, setVehicleType] = useState("CAR");
  const [makeModel, setMakeModel] = useState("");
  const [color, setColor] = useState("White");
  const [fuelType, setFuelType] = useState("PETROL");
  const [ownerPhone, setOwnerPhone] = useState("");
  const [preferredSlotId, setPreferredSlotId] = useState("");
  const [autoExpand, setAutoExpand] = useState(true);
  const [feedback, setFeedback] = useState({ type: "", text: "" });

  const matchedPass = vehicleNumber.trim() ? findActivePass(vehicleNumber) : null;
  const effectiveType = matchedPass ? matchedPass.vehicleType : vehicleType;
  const openMatchingSlots = slots.filter(
    (s) => s.status === "AVAILABLE" && s.allowedType === effectiveType
  );

  const fillPreset = (type) => {
    const num = Math.floor(1000 + Math.random() * 9000);
    if (type === "CAR") {
      setVehicleType("CAR");
      setVehicleNumber(`TN-09-CR-${num}`);
      setMakeModel("Tata Nexon");
      setColor("Grey");
      setFuelType("EV");
    } else {
      setVehicleType("BIKE");
      setVehicleNumber(`TN-22-BK-${num}`);
      setMakeModel("Honda CB350");
      setColor("Red");
      setFuelType("PETROL");
    }
    setPreferredSlotId("");
    setFeedback({ type: "", text: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = onParkVehicle({
      vehicleNumber,
      vehicleType,
      makeModel,
      color,
      fuelType,
      ownerPhone,
      preferredSlotId,
      autoExpand,
    });

    if (!result.ok) {
      setFeedback({ type: "error", text: result.error });
      return;
    }

    setFeedback({
      type: "success",
      text: `Gate Opened: Assigned ${result.assignedSlotId} (${result.passTier.replace("_", " ")})`,
    });
    setVehicleNumber("");
    setMakeModel("");
    setOwnerPhone("");
    setPreferredSlotId("");
  };

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Gate Entry Sensor Simulator</h2>
        <div className="preset-group">
          <button type="button" className="secondary-btn" onClick={() => fillPreset("CAR")}>
            Random Car Preset
          </button>
          <button type="button" className="secondary-btn" onClick={() => fillPreset("BIKE")}>
            Random Bike Preset
          </button>
        </div>
      </div>

      <form className="entry-grid" onSubmit={handleSubmit}>
        <input
          type="text"
          className="text-input"
          placeholder="License Plate (e.g. TN-09-AB-1234)"
          value={vehicleNumber}
          onChange={(e) => setVehicleNumber(e.target.value)}
        />

        <select
          className="select-input"
          value={effectiveType}
          disabled={Boolean(matchedPass)}
          onChange={(e) => {
            setVehicleType(e.target.value);
            setPreferredSlotId("");
          }}
        >
          <option value="CAR">Car (4-Wheeler)</option>
          <option value="BIKE">Motorcycle (2-Wheeler)</option>
        </select>

        <input
          type="text"
          className="text-input"
          placeholder="Make & Model (e.g. Swift, Activa)"
          value={matchedPass ? matchedPass.makeModel : makeModel}
          disabled={Boolean(matchedPass)}
          onChange={(e) => setMakeModel(e.target.value)}
        />

        <input
          type="text"
          className="text-input"
          placeholder="Color (e.g. White, Black)"
          value={matchedPass ? matchedPass.color : color}
          disabled={Boolean(matchedPass)}
          onChange={(e) => setColor(e.target.value)}
        />

        <select
          className="select-input"
          value={matchedPass ? matchedPass.fuelType : fuelType}
          disabled={Boolean(matchedPass)}
          onChange={(e) => setFuelType(e.target.value)}
        >
          <option value="PETROL">Petrol</option>
          <option value="DIESEL">Diesel</option>
          <option value="EV">Electric (EV)</option>
        </select>

        <select
          className="select-input"
          value={preferredSlotId}
          onChange={(e) => setPreferredSlotId(e.target.value)}
        >
          <option value="">Auto-Assign Optimal Bay</option>
          {openMatchingSlots.map((slot) => (
            <option key={slot.slotId} value={slot.slotId}>
              {slot.slotId} ({slot.allowedType})
            </option>
          ))}
        </select>

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={autoExpand}
            onChange={(e) => setAutoExpand(e.target.checked)}
          />
          Auto-Expand Lot When Full
        </label>

        <button type="submit" className="primary-btn">
          Simulate Gate Entry
        </button>
      </form>

      {matchedPass && (
        <p className="pass-banner">
          Verified {matchedPass.passTier.replace("_", " ")} ({matchedPass.passId}) — Registered to {matchedPass.ownerName}. Exit fee waived (₹0).
        </p>
      )}

      {feedback.text && (
        <p className={feedback.type === "error" ? "error-text" : "success-text"}>
          {feedback.text}
        </p>
      )}
    </section>
  );
}