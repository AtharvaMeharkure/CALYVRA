import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for CALYVRA — Maison de Parfum.',
};

export default function PrivacyPage() {
  return (
    <section className="calyvra-section mx-auto max-w-2xl space-y-5">
      <h1 className="text-4xl sm:text-5xl text-[#e2bd72]">Privacy Policy</h1>
      <div className="space-y-4 text-sm leading-relaxed opacity-90">
        <p>
          We collect only the information required to fulfill your order: your name, mobile number, optional email address, and delivery address with PIN code.
        </p>
        <p>
          Your shopping bag is stored locally in your browser. We do not sell or share your personal details with third-party marketers, and we do not log raw IP addresses in visit analytics.
        </p>
      </div>
    </section>
  );
}
