"use client";

export default function BillingForm() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

      {/* Heading */}

      <div className="mb-8">

        <h2 className="text-3xl font-bold text-slate-900">
          Billing Information
        </h2>

        <p className="mt-2 text-slate-500">
          Please enter your billing details to complete your purchase.
        </p>

      </div>

      {/* Form */}

      <form className="space-y-6">

        {/* Row 1 */}

        <div className="grid gap-6 md:grid-cols-2">

          <div>

            <label className="mb-2 block font-semibold text-slate-700">
              Full Name
            </label>

            <input
              type="text"
              placeholder="John Doe"
              className="h-14 w-full rounded-2xl border border-slate-200 px-5 outline-none transition-all duration-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            />

          </div>

          <div>

            <label className="mb-2 block font-semibold text-slate-700">
              Email Address
            </label>

            <input
              type="email"
              placeholder="john@example.com"
              className="h-14 w-full rounded-2xl border border-slate-200 px-5 outline-none transition-all duration-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            />

          </div>

        </div>

        {/* Row 2 */}

        <div className="grid gap-6 md:grid-cols-2">

          <div>

            <label className="mb-2 block font-semibold text-slate-700">
              Phone Number
            </label>

            <input
              type="tel"
              placeholder="+92 300 1234567"
              className="h-14 w-full rounded-2xl border border-slate-200 px-5 outline-none transition-all duration-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            />

          </div>

          <div>

            <label className="mb-2 block font-semibold text-slate-700">
              Company (Optional)
            </label>

            <input
              type="text"
              placeholder="Company Name"
              className="h-14 w-full rounded-2xl border border-slate-200 px-5 outline-none transition-all duration-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            />

          </div>

        </div>

        {/* Row 3 */}

        <div className="grid gap-6 md:grid-cols-3">

          <div>

            <label className="mb-2 block font-semibold text-slate-700">
              Country
            </label>

            <select className="h-14 w-full rounded-2xl border border-slate-200 px-5 outline-none transition-all duration-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100">

              <option>Pakistan</option>
              <option>United States</option>
              <option>United Kingdom</option>
              <option>Canada</option>
              <option>Australia</option>

            </select>

          </div>

          <div>

            <label className="mb-2 block font-semibold text-slate-700">
              City
            </label>

            <input
              type="text"
              placeholder="Islamabad"
              className="h-14 w-full rounded-2xl border border-slate-200 px-5 outline-none transition-all duration-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            />

          </div>

          <div>

            <label className="mb-2 block font-semibold text-slate-700">
              ZIP Code
            </label>

            <input
              type="text"
              placeholder="44000"
              className="h-14 w-full rounded-2xl border border-slate-200 px-5 outline-none transition-all duration-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            />

          </div>

        </div>

        {/* Address */}

        <div>

          <label className="mb-2 block font-semibold text-slate-700">
            Street Address
          </label>

          <input
            type="text"
            placeholder="Street, House No, Area"
            className="h-14 w-full rounded-2xl border border-slate-200 px-5 outline-none transition-all duration-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
          />

        </div>

        {/* Notes */}

        <div>

          <label className="mb-2 block font-semibold text-slate-700">
            Order Notes (Optional)
          </label>

          <textarea
            rows={5}
            placeholder="Additional delivery instructions..."
            className="w-full rounded-2xl border border-slate-200 p-5 outline-none transition-all duration-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
          />

        </div>

      </form>

    </div>
  );
}