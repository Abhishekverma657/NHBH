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
      <section className="py-14 sm:py-20 text-white relative overflow-hidden bg-[#1E255E]">
        <img
          src="/images/banners/contact-banner.jpg"
          alt="Contact NHBH Jaipur 24x7 Helpdesk"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(15,23,42,0.78) 0%, rgba(15,23,42,0.42) 55%, rgba(15,23,42,0.1) 100%)',
          }}
        />
        <div className="nhbh-container relative z-10">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-rose-300 mb-2">
            24×7 Support
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold drop-shadow-sm">Contact NHBH Jaipur</h1>
          <p className="text-slate-100 mt-3 text-base sm:text-lg max-w-3xl drop-shadow-sm">
            Reach our Heart &amp; Brain Emergency Command Desk or schedule an OPD visit.
          </p>
        </div>
      </section>
      <ContactView />
    </div>
  );
}
