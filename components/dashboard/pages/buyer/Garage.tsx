import { VehicleSelect } from "@/components/vehicle/VehicleSelect";
import { Card, DashTitle, DataTable, EmptyBlock, Field, PendingButton } from "../../ui";

export function Garage() {
  return (
    <>
      <DashTitle sub="Save your vehicles to see parts that fit.">My garage</DashTitle>
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <div className="min-w-0 space-y-5">
          <Card><EmptyBlock icon="car" title="No vehicles saved" text="Add a vehicle and Tòrkárà shows parts that fit it." /></Card>
          <Card>
            <h2 className="font-display font-bold">Fault codes</h2>
            <p className="my-1 text-sm text-muted">Enter a code from your scanner to see parts that usually fix it.</p>
            <div className="flex gap-2">
              <input className="fld !mt-0 flex-1" maxLength={5} placeholder="e.g. P0300" aria-label="Fault code" />
              <PendingButton>Check</PendingButton>
            </div>
          </Card>
        </div>
        <div className="min-w-0 space-y-5">
          <Card title="Add a vehicle">
            <VehicleSelect />
            <Field label="VIN or frame number" placeholder="17 characters, e.g. JTDBR32E720012345" />
            <PendingButton className="mt-4">Save vehicle</PendingButton>
          </Card>
          <Card title="Service reminders">
            <DataTable columns={["Item", "Due"]} min={280} empty={{ icon: "clock", title: "No reminders yet", text: "Reminders appear when you save a vehicle." }} />
          </Card>
        </div>
      </div>
    </>
  );
}
