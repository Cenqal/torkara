import { dashHref } from "../../nav";
import { Card, DashTitle, EmptyBlock, SubTabs } from "../../ui";
import { LinkButton } from "@/components/ui/primitives";

export function Saved({ rest }: { rest: string[] }) {
  const f = rest[0] === "drops" || rest[0] === "sellers" ? rest[0] : "parts";
  const base = dashHref("buyer", "saved");
  const empty =
    f === "sellers"
      ? { icon: "store", title: "You are not following any stores", text: "Follow merchants and distributors to see their parts on your homepage.", cta: <LinkButton href="/sellers">Find stores</LinkButton> }
      : f === "drops"
        ? { icon: "heart", title: "No price drops yet", text: "Tap the heart on any part to keep it here.", cta: <LinkButton href="/search">Browse parts</LinkButton> }
        : { icon: "heart", title: "Nothing saved yet", text: "Tap the heart on any part to keep it here.", cta: <LinkButton href="/search">Browse parts</LinkButton> };
  return (
    <>
      <DashTitle sub="Parts and stores you have saved.">Saved parts</DashTitle>
      <SubTabs active={f === "parts" ? base : `${base}/${f}`} tabs={[[base, "Parts"], [`${base}/drops`, "Price drops"], [`${base}/sellers`, "Sellers"]]} />
      <Card><EmptyBlock {...empty} /></Card>
    </>
  );
}
