import React from 'react';
import BookAppointmentView from '../../components/booking/BookAppointmentView';

export const metadata = {
  title: 'Book Consultation',
  description: 'Book an OPD consultation with Heart & Brain specialists at NHBH Jaipur.',
};

export default function BookAppointmentPage() {
  return (
    <div>
      <section className="py-14 sm:py-20 text-white relative overflow-hidden bg-[#1E255E]">
        <img
          src="/images/banners/book-appointment-banner.jpg"
          alt="Book Consultation at NHBH Jaipur"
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
            Online OPD Desk
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold drop-shadow-sm">
            Book a Consultation
          </h1>
          <p className="text-slate-100 mt-3 text-base sm:text-lg max-w-3xl drop-shadow-sm">
            Choose your department, specialist, preferred date, and 15-minute OPD slot.
          </p>
        </div>
      </section>
      <BookAppointmentView />
    </div>
  );
}
