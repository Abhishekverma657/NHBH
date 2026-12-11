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
      <section className="py-14 sm:py-20 text-white relative overflow-hidden bg-[#1E255E]">
        <img
          src="/images/banners/doctors-banner.jpg"
          alt="Super-Specialist Doctors at NHBH Jaipur"
          className="absolute inset-0 w-full h-full object-cover object-top"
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
            Medical Faculty
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold drop-shadow-sm">
            Super-Specialist Doctors
          </h1>
          <p className="text-slate-100 mt-3 text-base sm:text-lg max-w-3xl drop-shadow-sm">
            Dedicated team of interventional cardiologists, stroke neurologists, and neurosurgeons.
          </p>
        </div>
      </section>
      <DoctorsDirectory />
    </div>
  );
}
