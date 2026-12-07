export default function ReceiptModal({ receipt, onClose }) {
  if (!receipt) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <h3>Automated Parking Receipt</h3>
        <p className="muted-text">Receipt ID: {receipt.receiptId}</p>

        <div className="receipt-rows">
          <div className="receipt-row"><span>Vehicle Plate</span><strong>{receipt.vehicleNumber}</strong></div>
          <div className="receipt-row"><span>Vehicle Details</span><span>{receipt.color} {receipt.makeModel} ({receipt.vehicleType})</span></div>
          <div className="receipt-row"><span>Assigned Bay</span><strong>{receipt.slotId}</strong></div>
          <div className="receipt-row"><span>Pass Status</span><strong>{receipt.passTier.replace("_", " ")}</strong></div>
          <div className="receipt-row"><span>Entry / Exit</span><span>{receipt.entryTime} – {receipt.exitTime}</span></div>
          <div className="receipt-row"><span>Billed Duration</span><span>{receipt.billedHours} hr ({receipt.totalMinutes} mins)</span></div>
          <div className="receipt-row total-row"><span>Total Paid</span><strong>₹{receipt.amount}</strong></div>
        </div>

        <div className="modal-actions">
          <button type="button" className="secondary-btn" onClick={() => window.print()}>
            Print Ticket
          </button>
          <button type="button" className="primary-btn" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}