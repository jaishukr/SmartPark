import { useState } from "react";
import { INITIAL_PASSES, INITIAL_SLOTS, calculateFee, createDynamicSlots } from "../data/parkingUtils";

export function useParkingSystem() {
  const [slots, setSlots] = useState(INITIAL_SLOTS);
  const [passes, setPasses] = useState(INITIAL_PASSES);
  const [transactions, setTransactions] = useState([]);
  const [revenue, setRevenue] = useState(140);
  const [activeReceipt, setActiveReceipt] = useState(null);

  const findActivePass = (plate) => {
    const normalized = plate.trim().toUpperCase();
    return passes.find((p) => p.vehicleNumber === normalized) || null;
  };

  const expandSlots = (vehicleType, count = 5) => {
    setSlots((prev) => [...prev, ...createDynamicSlots(prev, vehicleType, count)]);
  };

  const parkVehicle = ({ vehicleNumber, vehicleType, makeModel, color, fuelType, ownerPhone, preferredSlotId, autoExpand }) => {
    const plate = vehicleNumber.trim().toUpperCase();
    if (!plate) {
      return { ok: false, error: "Please enter a valid vehicle registration plate." };
    }

    if (slots.some((s) => s.status === "OCCUPIED" && s.vehicleNumber === plate)) {
      return { ok: false, error: `Vehicle ${plate} is already parked inside.` };
    }

    const matchedPass = findActivePass(plate);
    const effectiveType = matchedPass ? matchedPass.vehicleType : vehicleType;
    const effectiveTier = matchedPass ? matchedPass.passTier : "VISITOR";

    let workingSlots = [...slots];
    let targetSlot = null;

    if (preferredSlotId) {
      targetSlot = workingSlots.find((s) => s.slotId === preferredSlotId && s.status === "AVAILABLE");
      if (!targetSlot) {
        return { ok: false, error: `Slot ${preferredSlotId} is unavailable.` };
      }
      if (effectiveType === "CAR" && targetSlot.allowedType !== "CAR") {
        return { ok: false, error: "Cars cannot park in a Motorcycle bay." };
      }
    } else {
      const freeMatching = workingSlots.filter(
        (s) => s.status === "AVAILABLE" && s.allowedType === effectiveType
      );

      if (effectiveTier === "VIP_PASS") {
        targetSlot = freeMatching.find((s) => s.isVipZone) || freeMatching[0];
      } else {
        targetSlot = freeMatching.find((s) => !s.isVipZone) || freeMatching[0];
      }

      if (!targetSlot && autoExpand) {
        const [newBay] = createDynamicSlots(workingSlots, effectiveType, 1);
        workingSlots = [...workingSlots, newBay];
        targetSlot = newBay;
      }
    }

    if (!targetSlot) {
      return { ok: false, error: `No open ${effectiveType} bays available. Enable Auto-Expand or add bays.` };
    }

    const updatedSlots = workingSlots.map((slot) =>
      slot.slotId === targetSlot.slotId
        ? {
            ...slot,
            status: "OCCUPIED",
            vehicleNumber: plate,
            makeModel: matchedPass ? matchedPass.makeModel : makeModel || (effectiveType === "BIKE" ? "Standard Bike" : "Standard Car"),
            color: matchedPass ? matchedPass.color : color || "White",
            fuelType: matchedPass ? matchedPass.fuelType : fuelType || "PETROL",
            passTier: effectiveTier,
            ownerPhone: matchedPass ? matchedPass.ownerPhone : ownerPhone || "",
            entryTime: Date.now(),
          }
        : slot
    );

    setSlots(updatedSlots);
    return { ok: true, assignedSlotId: targetSlot.slotId, passTier: effectiveTier };
  };

  const checkoutVehicle = (slot) => {
    const exitTime = Date.now();
    const billing = calculateFee(slot.entryTime, exitTime, slot.allowedType, slot.passTier);

    const receipt = {
      receiptId: `RCP-${Math.floor(100000 + Math.random() * 900000)}`,
      slotId: slot.slotId,
      vehicleNumber: slot.vehicleNumber,
      vehicleType: slot.allowedType,
      makeModel: slot.makeModel,
      color: slot.color,
      fuelType: slot.fuelType,
      passTier: slot.passTier,
      entryTime: new Date(slot.entryTime).toLocaleTimeString(),
      exitTime: new Date(exitTime).toLocaleTimeString(),
      ...billing,
    };

    setSlots((prev) =>
      prev.map((item) =>
        item.slotId === slot.slotId
          ? {
              ...item,
              status: "AVAILABLE",
              vehicleNumber: null,
              makeModel: null,
              color: null,
              fuelType: null,
              passTier: null,
              ownerPhone: null,
              entryTime: null,
            }
          : item
      )
    );

    setRevenue((prev) => prev + billing.amount);
    setTransactions((prev) => [receipt, ...prev]);
    setActiveReceipt(receipt);
  };

  const applyForPass = (passData) => {
    const plate = passData.vehicleNumber.trim().toUpperCase();
    if (!plate || !passData.ownerName.trim()) {
      return { ok: false, error: "Vehicle plate and owner name are required." };
    }

    const days = passData.passTier === "VIP_PASS" ? 365 : 30;
    const today = new Date();
    const validUntil = new Date(today.getTime() + days * 24 * 60 * 60 * 1000);

    const newPass = {
      passId: `${passData.passTier === "VIP_PASS" ? "VIP" : "PASS-M"}-${Math.floor(1000 + Math.random() * 9000)}`,
      vehicleNumber: plate,
      vehicleType: passData.vehicleType,
      makeModel: passData.makeModel || "Registered Vehicle",
      color: passData.color || "White",
      fuelType: passData.fuelType || "PETROL",
      ownerName: passData.ownerName.trim(),
      ownerPhone: passData.ownerPhone.trim(),
      passTier: passData.passTier,
      validFrom: today.toISOString().split("T")[0],
      validUntil: validUntil.toISOString().split("T")[0],
    };

    setPasses((prev) => [newPass, ...prev.filter((p) => p.vehicleNumber !== plate)]);
    return { ok: true, pass: newPass };
  };

  return {
    slots,
    passes,
    transactions,
    revenue,
    activeReceipt,
    setActiveReceipt,
    findActivePass,
    expandSlots,
    parkVehicle,
    checkoutVehicle,
    applyForPass,
  };
}