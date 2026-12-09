'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { CheckCircle2, Cpu, Calendar, ArrowLeft, PhoneCall } from 'lucide-react';
import { specialitiesData, doctorsData } from '../../data/hospitalData';
import { siteConfig } from '../../config/siteConfig';
import { fetchPublicSpecialityById } from '../../lib/publicApi';

export default function SpecialityDetailView({ specialityId, initialSpec, initialDoctors }) {
  const [spec, setSpec] = useState(
    initialSpec || specialitiesData.find((s) => s.id === specialityId) || null
  );
  const [deptDoctors, setDeptDoctors] = useState(
    initialDoctors || doctorsData.filter((d) => d.specialityId === specialityId)
  );
  const [loading, setLoading] = useState(!initialSpec);

  useEffect(() => {
    fetchPublicSpecialityById(specialityId)
      .then((res) => {
        if (res?.speciality) setSpec(res.speciality);
        if (res?.doctors) setDeptDoctors(res.doctors);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [specialityId]);

  if (loading && !spec) {
    return (
      <div className="nhbh-container py-24 text-center">
        <div className="w-8 h-8 border-4 border-[var(--nhbh-primary)] border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs font-bold text-slate-500 mt-3">Loading Department Details...</p>
      </div>
    );
  }

  if (!spec) {
    return (
      <div className="nhbh-container py-24 text-center space-y-4">
        <h1 className="text-2xl font-extrabold text-slate-900">Department Not Found</h1>
        <Link
          href="/specialities"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white"
          style={{ background: 'var(--nhbh-primary)' }}
        >
          <ArrowLeft size={16} />
          <span>Back to All Departments</span>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <section
        className="py-12 sm:py-16 text-white"
        style={{ background: 'linear-gradient(120deg, var(--nhbh-primary-dark), var(--nhbh-primary))' }}
      >
        <div className="nhbh-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className={spec.image ? 'lg:col-span-7' : 'lg:col-span-12'}>
            <Link
              href="/specialities"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-200 hover:text-white mb-5"
            >
              <ArrowLeft size={14} />
              <span>Back to All Departments</span>
            </Link>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-xs font-extrabold uppercase tracking-widest text-rose-300">
                {spec.category}
              </span>
              {spec.badge && (
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/10 text-amber-300 border border-white/15">
                  {spec.badge}
                </span>
              )}
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold">{spec.name}</h1>
            <p className="text-slate-200 mt-4 max-w-2xl text-base sm:text-lg">
              {spec.overview || spec.shortDesc}
            </p>

            <div className="flex flex-wrap gap-3 mt-7">
              <Link
                href="/book-appointment"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white"
                style={{ background: 'var(--nhbh-accent)' }}
              >
                <Calendar size={16} />
                <span>Book Department Consultation</span>
              </Link>
              <a
                href={siteConfig.contact.emergencyTel}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm bg-white/10 border border-white/20 hover:bg-white/20"
              >
                <PhoneCall size={16} />
                <span>24×7 Emergency: {siteConfig.contact.emergencyPhone}</span>
              </a>
            </div>
          </div>

          {spec.image && (
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl aspect-[16/10] bg-slate-900">
                <img
                  src={spec.image}
                  alt={spec.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="nhbh-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl font-extrabold text-slate-900">Key Procedures &amp; Treatments</h2>
            <div className="space-y-3">
              {(spec.procedures || []).map((proc) => (
                <div
                  key={proc}
                  className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200/70"
                >
                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-slate-800">{proc}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl p-6 border border-slate-200 bg-slate-50">
              <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[var(--nhbh-primary)] mb-4">
                <Cpu size={18} />
                <span>Advanced Technology</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {(spec.technology || []).map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {deptDoctors.length > 0 && (
              <div className="rounded-2xl p-6 border border-slate-200 bg-white shadow-sm space-y-4">
                <h3 className="text-lg font-extrabold text-slate-900">Department Specialists</h3>
                {deptDoctors.map((doc) => (
                  <Link
                    key={doc.id}
                    href={`/doctors/${doc.id}`}
                    className="block p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-slate-300 transition-colors"
                  >
                    <div className="font-bold text-slate-900">{doc.name}</div>
                    <div className="text-xs font-semibold text-[var(--nhbh-accent)]">{doc.designation}</div>
                    <div className="text-xs text-slate-500 mt-1">
                      {doc.qualification} {doc.experience ? `• ${doc.experience}` : ''}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
