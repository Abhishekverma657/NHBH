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
      <section className="py-14 sm:py-20 text-white relative overflow-hidden bg-[#1E255E]">
        <img
          src="/images/banners/gallery-banner.jpg"
          alt="NHBH Campus & Clinical Gallery"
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
          <span className="text-xs font-extrabold uppercase tracking-widest text-rose-300">
            Visual Tour
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-2 drop-shadow-sm">
            NHBH Campus &amp; Clinical Gallery
          </h1>
          <p className="text-slate-100 mt-3 max-w-3xl text-sm sm:text-base drop-shadow-sm">
            Take a closer look at our Heart &amp; Brain Super-Speciality infrastructure, ICUs, and patient care suites.
          </p>
        </div>
      </section>
      <GalleryView />
    </div>
  );
}
