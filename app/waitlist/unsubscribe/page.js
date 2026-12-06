import { Suspense } from "react";
import TokenAction from "@/components/TokenAction";

export const metadata = {
  title: "Unsubscribe",
  robots: { index: false, follow: false },
};

export default function UnsubscribePage() {
  return (
    <Suspense fallback={<p className="px-5 py-16">Loading…</p>}>
      <TokenAction mode="unsubscribe" />
    </Suspense>
  );
}
