import { Suspense } from "react";
import TokenAction from "@/components/TokenAction";

export const metadata = {
  title: "Confirm waitlist",
  robots: { index: false, follow: false },
};

export default function ConfirmPage() {
  return (
    <Suspense fallback={<p className="px-5 py-16">Loading…</p>}>
      <TokenAction mode="confirm" />
    </Suspense>
  );
}
