import { DashTitle, EmptyBlock, Card } from "../ui";
import type { DashPageProps } from "../registry";

/** Temporary page used while a section is being converted. */
export function Placeholder({ title }: { title: string } & Partial<DashPageProps>) {
  return (
    <>
      <DashTitle>{title}</DashTitle>
      <Card><EmptyBlock title="Nothing here yet" /></Card>
    </>
  );
}
