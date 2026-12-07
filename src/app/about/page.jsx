import React from 'react';
import Link from 'next/link';
import { Award, ShieldCheck, HeartPulse, Brain, ArrowRight, Quote, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { chairmanData } from '../../data/hospitalData';
import { FadeInUp } from '../../components/motion/SmoothMotion';

export const metadata = {
  title: 'About Us & Chairman Profile',
  description:
    'Learn about NIMS Heart & Brain Hospital (NHBH), Jaipur and our Founder & Chancellor Prof. (Dr.) Balvir S. Tomar.',
};

export default function AboutPage() {
  return (
    <div>
      {/* Hero Banner */}
      <section
        className="py-16 sm:py-20 text-white"
        style={{ background: 'linear-gradient(120deg, var(--nhbh-primary-dark), var(--nhbh-primary))' }}
      >
        <div className="nhbh-container max-w-4xl">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-rose-300 mb-3">
            About {siteConfig.brand.shortName}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
            Dedicated to Saving Hearts &amp; Healing Minds with Precision.
          </h1>
          <p className="text-slate-200 mt-4 text-base sm:text-lg leading-relaxed">
            {siteConfig.brand.fullName} ({siteConfig.brand.unitOf}) is a specialized quaternary care
            institute engineered for rapid cardiac, neurological, and critical care interventions.
          </p>
        </div>
      </section>

      {/* Real Chairman / Founder Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="nhbh-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <FadeInUp className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-50">
              <img
                src={chairmanData.image}
                alt={chairmanData.name}
                className="w-full h-[450px] object-cover object-top"
              />
              <div
                className="p-6 text-white"
                style={{ background: 'var(--nhbh-primary)' }}
              >
                <h2 className="text-xl font-extrabold">{chairmanData.name}</h2>
                <p className="text-sm text-rose-300 font-bold mt-0.5">{chairmanData.role}</p>
                <p className="text-xs text-indigo-100 mt-1">{chairmanData.organization}</p>
              </div>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.1} className="lg:col-span-7 space-y-5">
            <span
              className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest"
              style={{ color: 'var(--nhbh-accent)' }}
            >
              <Award size={15} />
              Chairman&apos;s Message &amp; Heritage
            </span>
            <h2
              className="text-3xl sm:text-4xl font-extrabold leading-tight"
              style={{ color: 'var(--nhbh-primary)' }}
            >
              {chairmanData.headline}
            </h2>
            <blockquote className="p-5 rounded-2xl bg-indigo-50/70 border-l-4 border-[var(--nhbh-accent)] text-slate-800 italic flex gap-3">
              <Quote size={22} className="shrink-0 text-[var(--nhbh-accent)] mt-0.5" />
              <span>{chairmanData.quote}</span>
            </blockquote>

            {chairmanData.bioParagraphs.map((para, idx) => (
              <p key={idx} className="text-slate-600 leading-relaxed text-base">
                {para}
              </p>
            ))}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {chairmanData.credentials.map((cred, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl border border-slate-200 bg-slate-50/80"
                >
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--nhbh-accent)]">
                    {cred.label}
                  </div>
                  <div className="text-sm font-bold text-slate-900 mt-1">{cred.value}</div>
                </div>
              ))}
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Mission, Vision & Quality Pillars */}
      <section className="py-16" style={{ background: 'var(--nhbh-surface)' }}>
        <div className="nhbh-container grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: HeartPulse,
              title: 'Zero-Delay Cardiac Care',
              desc: '24×7 Primary Angioplasty & Cardiothoracic teams ensuring rapid door-to-balloon timelines.',
            },
            {
              icon: Brain,
              title: 'Comprehensive Brain Centre',
              desc: 'Integrated Stroke ICU, Bi-Plane Neuro Cath Lab, and Awake Neurosurgery under one roof.',
            },
            {
              icon: ShieldCheck,
              title: 'NABH Patient Safety',
              desc: 'Strict infection-control, transparent protocols, and compassionate nursing ratios.',
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm space-y-3"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white"
                  style={{ background: idx === 1 ? 'var(--nhbh-accent)' : 'var(--nhbh-primary)' }}
                >
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-extrabold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="nhbh-container mt-10 text-center">
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-white shadow-md"
            style={{ background: 'var(--nhbh-accent)' }}
          >
            <CheckCircle2 size={17} />
            <span>Connect With NHBH</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
