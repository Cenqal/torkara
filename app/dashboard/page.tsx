import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { Icon } from "@/components/ui/Icon";
import { PageHead } from "@/components/ui/primitives";
import { ROLE_LABEL, dashHref, DASH_ROLES } from "@/components/dashboard/nav";

export const metadata = { title: "Dashboards | Tòrkárà" };

const ICON = { buyer: "user", merchant: "store", distributor: "layers", admin: "shield" } as const;

export default function DashboardsIndex() {
  return (
    <SiteShell>
      <PageHead eyebrow="DASHBOARDS" title="Choose a dashboard" sub="Each dashboard is shown with its full layout and no data." icon="dash" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {DASH_ROLES.map((r) => (
          <Link key={r} href={dashHref(r)} className="pn">
            <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-tint text-brand"><Icon name={ICON[r]} size={22} /></span>
            <b className="font-display">{ROLE_LABEL[r]}</b>
          </Link>
        ))}
      </div>
    </SiteShell>
  );
}
