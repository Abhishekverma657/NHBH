import React from 'react';
import BookAppointmentView from '../../components/booking/BookAppointmentView';

export const metadata = {
  title: 'Book Consultation',
  description: 'Book an OPD consultation with Heart & Brain specialists at NHBH Jaipur.',
};

export default function BookAppointmentPage() {
  return (
    <div>
      <section
        className="py-12 sm:py-14 text-white"
        style={{ background: 'linear-gradient(120deg, var(--nhbh-primary-dark), var(--nhbh-primary))' }}
      >
        <div className="nhbh-container max-w-4xl">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-rose-300 mb-2">
            Online OPD Desk
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold">Book a Consultation</h1>
        </div>
      </section>
      <BookAppointmentView />
    </div>
  );
}
