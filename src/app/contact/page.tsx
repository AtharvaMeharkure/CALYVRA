import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact CALYVRA — Maison de Parfum.',
};

export default function ContactPage() {
  const email = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'care@calyvra.in';
  return (
    <section className="calyvra-section mx-auto max-w-2xl space-y-5">
      <h1 className="text-4xl sm:text-5xl text-[#e2bd72]">Contact CALYVRA</h1>
      <p className="text-sm leading-relaxed opacity-90">
        For order inquiries, wholesale requests, or fragrance guidance, reach out to our team.
      </p>
      <div className="rounded-xl border border-[#c9a04e]/40 bg-[#120c0d]/90 p-6 space-y-3 text-sm">
        <p><b className="text-[#e2bd72]">Founder:</b> Atharva Meharkure</p>
        <p><b className="text-[#e2bd72]">Email:</b> {email}</p>
        <p><b className="text-[#e2bd72]">Support Hours:</b> Monday – Saturday, 10:00 AM – 6:00 PM IST</p>
      </div>
    </section>
  );
}
