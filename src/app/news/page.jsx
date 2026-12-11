import React from 'react';
import NewsView from '../../components/news/NewsView';

export const metadata = {
  title: 'News & Events',
  description:
    'Latest clinical milestones, super-speciality expansions, health camps, and announcements from NHBH Jaipur.',
};

export default function NewsPage() {
  return (
    <div>
      <section className="py-14 sm:py-20 text-white relative overflow-hidden bg-[#1E255E]">
        <img
          src="/images/banners/news-banner.jpg"
          alt="News, Events & Milestones at NHBH Jaipur"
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
            Hospital Updates
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-2 drop-shadow-sm">
            News, Events &amp; Milestones
          </h1>
          <p className="text-slate-100 mt-3 max-w-3xl text-sm sm:text-base drop-shadow-sm">
            Stay updated with new clinical wings, medical camps, and patient care initiatives at NIMS Heart &amp; Brain Hospital.
          </p>
        </div>
      </section>
      <NewsView />
    </div>
  );
}
