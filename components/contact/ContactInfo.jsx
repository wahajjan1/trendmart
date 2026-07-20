"use client";

import {
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";

const contactInfo = [
  {
    id: 1,
    icon: MapPin,
    title: "Office Address",
    value: "Islamabad, Pakistan",
    description:
      "Federal Urdu University Road, Sector H-8, Islamabad.",
  },
  {
    id: 2,
    icon: Phone,
    title: "Phone Number",
    value: "+92 300 1234567",
    description:
      "Monday - Saturday, 9:00 AM - 6:00 PM",
  },
  {
    id: 3,
    icon: Mail,
    title: "Email Address",
    value: "support@trendmart.com",
    description:
      "We'll reply within 24 hours.",
  },
  {
    id: 4,
    icon: Clock,
    title: "Working Hours",
    value: "09:00 AM - 06:00 PM",
    description:
      "Sunday: Closed",
  },
];

export default function ContactInfo() {
  return (
    <section className="bg-slate-50 py-20">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="mb-14 text-center">

          <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-600">
            Contact Information
          </span>

          <h2 className="mt-6 text-4xl font-black text-slate-900">
            Get In Touch
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-500">
            Reach out to our team anytime. We're always ready
            to assist you with your questions and support.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {contactInfo.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-xl"
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 transition-all duration-300 group-hover:bg-emerald-600">

                  <Icon
                    size={30}
                    className="text-emerald-600 transition-all duration-300 group-hover:text-white"
                  />

                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-3 font-semibold text-emerald-600">
                  {item.value}
                </p>

                <p className="mt-3 leading-7 text-slate-500">
                  {item.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}