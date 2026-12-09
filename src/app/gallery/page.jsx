import React from 'react';
import GalleryView from '../../components/gallery/GalleryView';

export const metadata = {
  title: 'Hospital Gallery',
  description:
    'Explore NIMS Heart & Brain Hospital (NHBH) campus, Cath Labs, Modular ICUs, and clinical facilities.',
};

export default function GalleryPage() {
  return (
    <div>
      <section
        className="py-12 sm:py-16 text-white"
        style={{ background: 'linear-gradient(120deg, var(--nhbh-primary-dark), var(--nhbh-primary))' }}
      >
        <div className="nhbh-container">
          <span className="text-xs font-extrabold uppercase tracking-widest text-rose-300">
            Visual Tour
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-2">NHBH Campus &amp; Clinical Gallery</h1>
          <p className="text-slate-200 mt-3 max-w-2xl text-sm sm:text-base">
            Take a closer look at our Heart &amp; Brain Super-Speciality infrastructure, ICUs, and patient care suites.
          </p>
        </div>
      </section>
      <GalleryView />
    </div>
  );
}
