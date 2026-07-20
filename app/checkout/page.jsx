import {
  CheckoutHeader,
  BillingForm,
  ShippingAddress,
  PaymentMethod,
  OrderReview,
  CheckoutSummary,
} from "@/components/checkout";

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-slate-50">

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">

        {/* Header */}

        <CheckoutHeader />

        {/* Checkout Layout */}

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_400px]">

          {/* Left Side */}

          <div className="space-y-8">

            <BillingForm />

            <ShippingAddress />

            <PaymentMethod />

            <OrderReview />

          </div>

          {/* Right Side */}

          <aside>

            <CheckoutSummary />

          </aside>

        </div>

      </section>

    </main>
  );
}