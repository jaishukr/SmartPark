import { useState } from "react";
import { useClock } from "../hooks/useClock";
import { useParkingSystem } from "../hooks/useParkingSystem";
import Header from "../components/header";
import GateSimulator from "../components/gate";
import ParkingLotMap from "../verification/lotmap";
import ActiveSessionsTable from "../controls/activesession";
import PassRegistryPanel from "../controls/passregister";
import PassModal from "../controls/passmodel";
import ReceiptModal from "../controls/reciptmodel";

export default function DashboardPage() {
  const now = useClock(1000);
  const {
    slots,
    passes,
    revenue,
    activeReceipt,
    setActiveReceipt,
    findActivePass,
    expandSlots,
    parkVehicle,
    checkoutVehicle,
    applyForPass,
  } = useParkingSystem();

  const [isPassModalOpen, setIsPassModalOpen] = useState(false);

  return (
    <div className="dashboard">
      <Header
        slots={slots}
        revenue={revenue}
        activePassesCount={passes.length}
        onOpenPassModal={() => setIsPassModalOpen(true)}
      />

      <GateSimulator
        slots={slots}
        findActivePass={findActivePass}
        onParkVehicle={parkVehicle}
      />

      <ParkingLotMap
        slots={slots}
        now={now}
        onExpandSlots={expandSlots}
        onCheckout={checkoutVehicle}
      />

      <ActiveSessionsTable
        slots={slots}
        now={now}
        onCheckout={checkoutVehicle}
      />

      <PassRegistryPanel passes={passes} />

      {isPassModalOpen && (
        <PassModal
          onClose={() => setIsPassModalOpen(false)}
          onApplyPass={applyForPass}
        />
      )}

      <ReceiptModal
        receipt={activeReceipt}
        onClose={() => setActiveReceipt(null)}
      />
    </div>
  );
}