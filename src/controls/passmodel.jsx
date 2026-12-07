import { useState } from "react";

export default function PassModal({ onClose, onApplyPass }) {
  const [form, setForm] = useState({
    vehicleNumber: "",
    vehicleType: "CAR",
    makeModel: "",
    color: "White",
    fuelType: "PETROL",
    ownerName: "",
    ownerPhone: "",
    passTier: "MONTHLY_PASS",
  });
  const [error, setError] = useState("");

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = onApplyPass(form);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <h3>Apply for Parking Membership Pass</h3>
        <p className="muted-text">Registered passes unlock automatic gate verification & ₹0 exit billing.</p>

        <form className="modal-form" onSubmit={handleSubmit}>
          <select
            className="select-input"
            value={form.passTier}
            onChange={(e) => handleChange("passTier", e.target.value)}
          >
            <option value="MONTHLY_PASS">Monthly Pass (30 Days — ₹1,200 Car / ₹500 Bike)</option>
            <option value="VIP_PASS">VIP Annual Pass (365 Days — ₹3,000 Car / ₹1,500 Bike)</option>
          </select>

          <input
            type="text"
            className="text-input"
            placeholder="Owner Full Name"
            value={form.ownerName}
            onChange={(e) => handleChange("ownerName", e.target.value)}
          />

          <input
            type="text"
            className="text-input"
            placeholder="License Plate (e.g. TN-09-XY-8899)"
            value={form.vehicleNumber}
            onChange={(e) => handleChange("vehicleNumber", e.target.value)}
          />

          <div className="two-col-inputs">
            <select
              className="select-input"
              value={form.vehicleType}
              onChange={(e) => handleChange("vehicleType", e.target.value)}
            >
              <option value="CAR">Car</option>
              <option value="BIKE">Motorcycle</option>
            </select>

            <input
              type="text"
              className="text-input"
              placeholder="Make & Model"
              value={form.makeModel}
              onChange={(e) => handleChange("makeModel", e.target.value)}
            />
          </div>

          <div className="two-col-inputs">
            <input
              type="text"
              className="text-input"
              placeholder="Vehicle Color"
              value={form.color}
              onChange={(e) => handleChange("color", e.target.value)}
            />

            <input
              type="text"
              className="text-input"
              placeholder="Owner Phone"
              value={form.ownerPhone}
              onChange={(e) => handleChange("ownerPhone", e.target.value)}
            />
          </div>

          {error && <p className="error-text">{error}</p>}

          <div className="modal-actions">
            <button type="button" className="secondary-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="primary-btn">
              Issue Pass
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}