import {
  ContactHero,
  ContactInfo,
  ContactForm,
  ContactMap,
  FAQ,
} from "@/components/contact";

export const metadata = {
  title: "Contact Us | TrendMart",
  description:
    "Get in touch with TrendMart. We'd love to hear from you.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero */}

      <ContactHero />

      {/* Contact Information */}

      <ContactInfo />

      {/* Contact Form */}

      <ContactForm />

      {/* Google Map */}

      <ContactMap />

      {/* FAQ */}

      <FAQ />

    </main>
  );
}