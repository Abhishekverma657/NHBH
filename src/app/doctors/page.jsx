import React from 'react';
import DoctorsDirectory from '../../components/doctors/DoctorsDirectory';

export const metadata = {
  title: 'Our Heart & Brain Specialists',
  description:
    'Find experienced Cardiologists, Cardiac Surgeons, Neurologists, Neurosurgeons, and Intensivists at NHBH Jaipur.',
};

export default function DoctorsPage() {
  return (
    <div>
      <section
        className="py-14 sm:py-16 text-white"
        style={{ background: 'linear-gradient(120deg, var(--nhbh-primary-dark), var(--nhbh-primary))' }}
      >
        <div className="nhbh-container max-w-4xl">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-rose-300 mb-2">
            Medical Faculty
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Super-Specialist Doctors
          </h1>
          <p className="text-slate-200 mt-3 text-base sm:text-lg">
            Dedicated team of interventional cardiologists, stroke neurologists, and neurosurgeons.
          </p>
        </div>
      </section>
      <DoctorsDirectory />
    </div>
  );
}
