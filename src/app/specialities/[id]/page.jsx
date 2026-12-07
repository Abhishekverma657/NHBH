import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2, Cpu, Calendar, ArrowLeft, PhoneCall } from 'lucide-react';
import { specialitiesData, doctorsData } from '../../../data/hospitalData';
import { siteConfig } from '../../../config/siteConfig';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const spec = specialitiesData.find((s) => s.id === id);
  if (!spec) return { title: 'Speciality Not Found' };
  return {
    title: spec.name,
    description: spec.shortDesc,
  };
}

export default async function SpecialityDetailPage({ params }) {
  const { id } = await params;
  const spec = specialitiesData.find((s) => s.id === id);
  if (!spec) notFound();

  const deptDoctors = doctorsData.filter((d) => d.specialityId === spec.id);

  return (
    <div>
      <section
        className="py-14 sm:py-18 text-white"
        style={{ background: 'linear-gradient(120deg, var(--nhbh-primary-dark), var(--nhbh-primary))' }}
      >
        <div className="nhbh-container">
          <Link
            href="/specialities"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-200 hover:text-white mb-5"
          >
            <ArrowLeft size={14} />
            <span>Back to All Specialities</span>
          </Link>
          <span className="block text-xs font-extrabold uppercase tracking-widest text-rose-300 mb-2">
            {spec.category}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold max-w-3xl">{spec.name}</h1>
          <p className="text-slate-200 mt-4 max-w-2xl text-base sm:text-lg">{spec.overview}</p>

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
      </section>

      <section className="py-14 bg-white">
        <div className="nhbh-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl font-extrabold text-slate-900">Key Procedures &amp; Treatments</h2>
            <div className="space-y-3">
              {spec.procedures.map((proc) => (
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
                {spec.technology.map((tech) => (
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
                  <div key={doc.id} className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="font-bold text-slate-900">{doc.name}</div>
                    <div className="text-xs font-semibold text-[var(--nhbh-accent)]">{doc.designation}</div>
                    <div className="text-xs text-slate-500 mt-1">{doc.qualification} • {doc.experience}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
