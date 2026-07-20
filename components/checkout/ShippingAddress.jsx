"use client";

export default function ShippingAddress() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

      {/* Heading */}

      <div className="mb-8">

        <h2 className="text-3xl font-bold text-slate-900">
          Shipping Address
        </h2>

        <p className="mt-2 text-slate-500">
          Enter the address where you would like your order delivered.
        </p>

      </div>

      {/* Form */}

      <form className="space-y-6">

        {/* Full Name */}

        <div>

          <label className="mb-2 block font-semibold text-slate-700">
            Recipient Name
          </label>

          <input
            type="text"
            placeholder="Muhammad Usama"
            className="h-14 w-full rounded-2xl border border-slate-200 px-5 outline-none transition-all duration-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
          />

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

        {/* City State */}

        <div className="grid gap-6 md:grid-cols-2">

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
              Province / State
            </label>

            <input
              type="text"
              placeholder="Punjab"
              className="h-14 w-full rounded-2xl border border-slate-200 px-5 outline-none transition-all duration-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            />

          </div>

        </div>

        {/* Country Zip */}

        <div className="grid gap-6 md:grid-cols-2">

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
              ZIP / Postal Code
            </label>

            <input
              type="text"
              placeholder="44000"
              className="h-14 w-full rounded-2xl border border-slate-200 px-5 outline-none transition-all duration-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            />

          </div>

        </div>

        {/* Delivery Instructions */}

        <div>

          <label className="mb-2 block font-semibold text-slate-700">
            Delivery Instructions (Optional)
          </label>

          <textarea
            rows={4}
            placeholder="Any special instructions for the delivery person..."
            className="w-full rounded-2xl border border-slate-200 p-5 outline-none transition-all duration-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
          />

        </div>

      </form>

    </div>
  );
}