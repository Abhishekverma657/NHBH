import React from 'react';
import SpecialitiesDirectory from '../../components/specialities/SpecialitiesDirectory';

export const metadata = {
  title: 'Heart & Brain Super Specialities',
  description:
    'Explore NHBH Centres of Excellence: Interventional Cardiology, CTVS, Interventional Neurology, Neurosurgery & Spine, Radiology, and Critical Care.',
};

export default function SpecialitiesPage() {
  return (
    <div>
      <section className="py-14 sm:py-20 text-white relative overflow-hidden bg-[#1E255E]">
        <img
          src="/images/banners/specialities-banner.jpg"
          alt="Heart & Brain Super Specialities at NHBH Jaipur"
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
            Clinical Departments
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold drop-shadow-sm">
            Super-Speciality Heart &amp; Brain Care
          </h1>
          <p className="text-slate-100 mt-3 text-base sm:text-lg max-w-3xl drop-shadow-sm">
            Evidence-based protocols, Bi-Plane Cath Labs, and 24×7 emergency intervention teams.
          </p>
        </div>
      </section>
      <SpecialitiesDirectory />
    </div>
  );
}
