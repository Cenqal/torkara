import { SiteShell } from "@/components/layout/SiteShell";
import { PageHead } from "@/components/ui/primitives";
import { ProductBrowser } from "@/components/search/ProductBrowser";

export const metadata = { title: "Flash sales | Tòrkárà" };

export default function FlashPage() {
  return (
    <SiteShell>
      <PageHead
        eyebrow="FLASH SALES"
        title="Limited stock. Limited time."
        sub="Fixed prices, verified sellers."
        side={
          <div className="flex gap-2" role="timer" aria-label="Time left">
            {([["h", "hrs"], ["m", "min"], ["s", "sec"]] as const).map(([u, l]) => (
              <div key={u} className="min-w-[64px] rounded-xl bg-spark px-3 py-3 text-center text-[#1A1208]">
                <b className="block font-display text-2xl sm:text-3xl">00</b>
                <span className="text-xs">{l}</span>
              </div>
            ))}
          </div>
        }
      />
      <ProductBrowser products={[]} hide={["mode"]} showCategory />
    </SiteShell>
  );
}
