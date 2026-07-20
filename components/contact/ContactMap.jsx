"use client";

export default function ContactMap() {
  return (
    <section className="bg-slate-50 py-20">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mb-14 text-center">

          <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-600">
            Find Us
          </span>

          <h2 className="mt-6 text-4xl font-black text-slate-900">
            Visit Our Office
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-500">
            You're always welcome to visit our office during working
            hours. Our team will be happy to assist you.
          </p>

        </div>

        {/* Map */}

        <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-lg">

          <iframe
            title="TrendMart Location"
            src="https://www.google.com/maps?q=Islamabad,Pakistan&output=embed"
            width="100%"
            height="520"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            className="border-0"
          />

        </div>

      </div>

    </section>
  );
}