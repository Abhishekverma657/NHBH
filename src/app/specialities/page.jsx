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
      <section
        className="py-14 sm:py-16 text-white"
        style={{ background: 'linear-gradient(120deg, var(--nhbh-primary-dark), var(--nhbh-primary))' }}
      >
        <div className="nhbh-container max-w-4xl">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-rose-300 mb-2">
            Clinical Departments
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Super-Speciality Heart &amp; Brain Care
          </h1>
          <p className="text-slate-200 mt-3 text-base sm:text-lg">
            Evidence-based protocols, Bi-Plane Cath Labs, and 24×7 emergency intervention teams.
          </p>
        </div>
      </section>
      <SpecialitiesDirectory />
    </div>
  );
}
