import React from 'react';
import ContactView from '../../components/contact/ContactView';

export const metadata = {
  title: 'Contact Us & 24x7 Emergency',
  description:
    'Contact NIMS Heart & Brain Hospital (NHBH), Jaipur on NH-11C for 24x7 Cardiac & Stroke Emergency (0141-2388999) or OPD appointments.',
};

export default function ContactPage() {
  return (
    <div>
      <section
        className="py-14 sm:py-16 text-white"
        style={{ background: 'linear-gradient(120deg, var(--nhbh-primary-dark), var(--nhbh-primary))' }}
      >
        <div className="nhbh-container max-w-4xl">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-rose-300 mb-2">
            24×7 Support
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold">Contact NHBH Jaipur</h1>
          <p className="text-slate-200 mt-3 text-base sm:text-lg">
            Reach our Heart &amp; Brain Emergency Command Desk or schedule an OPD visit.
          </p>
        </div>
      </section>
      <ContactView />
    </div>
  );
}
