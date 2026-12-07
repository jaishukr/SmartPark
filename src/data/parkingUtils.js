export const INITIAL_PASSES = [
  {
    passId: "VIP-9001",
    vehicleNumber: "TN-09-VP-0007",
    vehicleType: "CAR",
    makeModel: "Hyundai Venue",
    color: "White",
    fuelType: "DIESEL",
    ownerName: "Arjun Krishnan",
    ownerPhone: "9840112233",
    passTier: "VIP_PASS",
    validFrom: "2026-01-01",
    validUntil: "2026-12-31",
  },
  {
    passId: "PASS-M-4012",
    vehicleNumber: "TN-22-MP-1122",
    vehicleType: "BIKE",
    makeModel: "Royal Enfield Classic 350",
    color: "Matte Black",
    fuelType: "PETROL",
    ownerName: "Karthik Raja",
    ownerPhone: "9840556677",
    passTier: "MONTHLY_PASS",
    validFrom: "2026-12-01",
    validUntil: "2026-12-31",
  },
];

export const INITIAL_SLOTS = [
  {
    slotId: "A-01",
    allowedType: "CAR",
    isVipZone: true,
    status: "OCCUPIED",
    vehicleNumber: "TN-09-VP-0007",
    makeModel: "Hyundai Venue",
    color: "White",
    fuelType: "DIESEL",
    passTier: "VIP_PASS",
    ownerPhone: "9840112233",
    entryTime: Date.now() - 42 * 60 * 1000,
  },
  { slotId: "A-02", allowedType: "CAR", isVipZone: false, status: "AVAILABLE", vehicleNumber: null, entryTime: null },
  {
    slotId: "A-03",
    allowedType: "CAR",
    isVipZone: false,
    status: "OCCUPIED",
    vehicleNumber: "TN-01-CD-5678",
    makeModel: "Maruti Swift",
    color: "Silver",
    fuelType: "PETROL",
    passTier: "VISITOR",
    ownerPhone: "9840223344",
    entryTime: Date.now() - 125 * 60 * 1000,
  },
  { slotId: "A-04", allowedType: "CAR", isVipZone: false, status: "AVAILABLE", vehicleNumber: null, entryTime: null },
  { slotId: "A-05", allowedType: "CAR", isVipZone: false, status: "AVAILABLE", vehicleNumber: null, entryTime: null },
  { slotId: "A-06", allowedType: "CAR", isVipZone: false, status: "AVAILABLE", vehicleNumber: null, entryTime: null },
  { slotId: "B-01", allowedType: "BIKE", isVipZone: true, status: "AVAILABLE", vehicleNumber: null, entryTime: null },
  {
    slotId: "B-02",
    allowedType: "BIKE",
    isVipZone: false,
    status: "OCCUPIED",
    vehicleNumber: "TN-22-EF-9012",
    makeModel: "Yamaha R15",
    color: "Blue",
    fuelType: "PETROL",
    passTier: "VISITOR",
    ownerPhone: "9840445566",
    entryTime: Date.now() - 19 * 60 * 1000,
  },
  { slotId: "B-03", allowedType: "BIKE", isVipZone: false, status: "AVAILABLE", vehicleNumber: null, entryTime: null },
  { slotId: "B-04", allowedType: "BIKE", isVipZone: false, status: "AVAILABLE", vehicleNumber: null, entryTime: null },
  { slotId: "B-05", allowedType: "BIKE", isVipZone: false, status: "AVAILABLE", vehicleNumber: null, entryTime: null },
  { slotId: "B-06", allowedType: "BIKE", isVipZone: false, status: "AVAILABLE", vehicleNumber: null, entryTime: null },
];

export function calculateFee(entryTime, exitTime = Date.now(), vehicleType = "CAR", passTier = "VISITOR") {
  const durationMs = Math.max(0, exitTime - entryTime);
  const totalMinutes = Math.max(1, Math.ceil(durationMs / (1000 * 60)));
  const billedHours = Math.max(1, Math.ceil(totalMinutes / 60));

  if (passTier === "VIP_PASS" || passTier === "MONTHLY_PASS") {
    return { totalMinutes, billedHours, amount: 0, passTier };
  }

  const baseRate = vehicleType === "BIKE" ? 10 : 20;
  const extraRate = vehicleType === "BIKE" ? 5 : 10;
  const amount = billedHours === 1 ? baseRate : baseRate + (billedHours - 1) * extraRate;

  return { totalMinutes, billedHours, amount, passTier };
}

export function formatDuration(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function createDynamicSlots(existingSlots, vehicleType, count = 1) {
  const prefix = vehicleType === "BIKE" ? "B" : "A";
  const existingCount = existingSlots.filter((s) => s.slotId.startsWith(`${prefix}-`)).length;
  const generated = [];

  for (let i = 1; i <= count; i++) {
    const num = String(existingCount + i).padStart(2, "0");
    generated.push({
      slotId: `${prefix}-${num}`,
      allowedType: vehicleType,
      isVipZone: false,
      status: "AVAILABLE",
      vehicleNumber: null,
      entryTime: null,
    });
  }

  return generated;
}