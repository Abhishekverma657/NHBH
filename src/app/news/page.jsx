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
      <section
        className="py-12 sm:py-16 text-white"
        style={{ background: 'linear-gradient(120deg, var(--nhbh-primary-dark), var(--nhbh-primary))' }}
      >
        <div className="nhbh-container">
          <span className="text-xs font-extrabold uppercase tracking-widest text-rose-300">
            Hospital Updates
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-2">News, Events &amp; Milestones</h1>
          <p className="text-slate-200 mt-3 max-w-2xl text-sm sm:text-base">
            Stay updated with new clinical wings, medical camps, and patient care initiatives at NIMS Heart &amp; Brain Hospital.
          </p>
        </div>
      </section>
      <NewsView />
    </div>
  );
}
