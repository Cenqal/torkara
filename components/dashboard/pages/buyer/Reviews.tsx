"use client";
import { DashTitle } from "../../ui";
import { AccountList } from "../../account/Account";

/** Reviews a buyer has written or still owes. Submitting, editing and deleting are server actions on /me/reviews. */
export function BuyerReviews() {
  return (
    <>
      <DashTitle sub="Write, edit and delete your reviews, and answer sellers who reply.">Reviews</DashTitle>
      <AccountList role="buyer" resource="reviews" initialTab="to_write" />
    </>
  );
}
