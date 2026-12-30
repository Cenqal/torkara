import { Suspense } from "react";
import { TermsGate } from "@/components/auth/TermsGate";

export const metadata = { title: "One last step | Tòrkárà", robots: { index: false } };

export default function TermsReviewPage() {
  return <Suspense><TermsGate /></Suspense>;
}
