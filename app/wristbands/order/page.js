import { Suspense } from "react";
import OrderStatus from "@/components/OrderStatus";

export const metadata = {
  title: "Order",
  robots: { index: false, follow: false },
};

export default function WristbandOrderPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <h1 className="font-display text-6xl leading-none text-plum">Your order</h1>
      <div className="mt-8">
        <Suspense>
          <OrderStatus />
        </Suspense>
      </div>
    </div>
  );
}
