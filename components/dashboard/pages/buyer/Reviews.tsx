import { Card, DashTitle, EmptyBlock, Stat, StatGrid } from "../../ui";

export function BuyerReviews() {
  return (
    <>
      <DashTitle sub="Write, edit and delete your reviews, and answer sellers who reply.">Reviews</DashTitle>
      <div className="mb-6"><StatGrid><Stat label="Reviews written" value="0" /><Stat label="Waiting for your review" value="0" /><Stat label="Seller replies" value="0" /></StatGrid></div>
      <div className="space-y-6">
        <section>
          <h2 className="mb-3 font-display text-xl font-extrabold">Waiting for your review</h2>
          <Card><EmptyBlock icon="star" title="Nothing to review" text="Delivered orders you have not reviewed yet appear here." /></Card>
        </section>
        <section>
          <h2 className="mb-3 font-display text-xl font-extrabold">Your reviews</h2>
          <Card><EmptyBlock icon="star" title="No reviews yet" text="Reviews you write after an order appear here. Sellers cannot delete them." /></Card>
        </section>
      </div>
    </>
  );
}
