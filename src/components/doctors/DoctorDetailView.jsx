'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Mail,
  GraduationCap,
  CheckCircle2,
  Video,
  Award,
  Stethoscope,
  PhoneCall,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { doctorsData } from '../../data/hospitalData';
import { fetchPublicDoctorById } from '../../lib/publicApi';
import { EASE_FLUID } from '../motion/SmoothMotion';

function isValidVal(v) {
  return Boolean(v && String(v).trim() && String(v).trim().toUpperCase() !== 'NA');
}

export default function DoctorDetailView({ doctorId, initialDoctor }) {
  const [doctor, setDoctor] = useState(
    initialDoctor || doctorsData.find((d) => d.id === doctorId) || null
  );
  const [loading, setLoading] = useState(!initialDoctor);

  useEffect(() => {
    fetchPublicDoctorById(doctorId)
      .then((res) => {
        if (res?.doctor) setDoctor(res.doctor);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [doctorId]);

  if (loading && !doctor) {
    return (
      <div className="nhbh-container py-24 text-center">
        <div className="w-8 h-8 border-4 border-[var(--nhbh-primary)] border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs font-bold text-slate-500 mt-3">Loading Specialist Profile...</p>
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="nhbh-container py-24 text-center space-y-4">
        <h1 className="text-2xl font-extrabold text-slate-900">Doctor Profile Not Found</h1>
        <Link
          href="/doctors"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white"
          style={{ background: 'var(--nhbh-primary)' }}
        >
          <ArrowLeft size={16} />
          <span>Back to All Specialists</span>
        </Link>
      </div>
    );
  }

  const locationParts = [
    isValidVal(doctor.cabinRoom) ? `Cabin/Room: ${doctor.cabinRoom}` : null,
    isValidVal(doctor.floorLevel) ? `Floor: ${doctor.floorLevel}` : null,
    isValidVal(doctor.opdBlock) ? `Block/Wing: ${doctor.opdBlock}` : null,
  ].filter(Boolean);

  const bioParagraphs = doctor.longBio
    ? doctor.longBio.split(/\n\s*\n/).filter(Boolean)
    : [];

  const socialEntries = [
    { label: 'LinkedIn', value: doctor.socialLinks?.linkedin },
    { label: 'YouTube', value: doctor.socialLinks?.youtube },
    { label: 'Facebook', value: doctor.socialLinks?.facebook },
    { label: 'Instagram', value: doctor.socialLinks?.instagram },
  ].filter((s) => isValidVal(s.value));

  return (
    <div>
      {/* 1. CLINICAL NAVY PROFILE HEADER */}
      <section
        className="py-12 sm:py-16 text-white relative overflow-hidden nhbh-grid-dark"
        style={{ backgroundColor: 'var(--nhbh-primary-dark)' }}
      >
        <div className="nhbh-container relative z-10">
          <Link
            href="/doctors"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-200 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to All Specialists</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_FLUID }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            {/* Photo / Avatar (Full width on mobile, no cropping) */}
            <div className="lg:col-span-4 flex justify-center lg:justify-start">
              {doctor.image ? (
                <div className="w-full lg:max-w-[300px] rounded-3xl overflow-hidden border-2 border-white/25 shadow-2xl bg-slate-100">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-auto block object-contain"
                  />
                </div>
              ) : (
                <div
                  className="w-full h-80 sm:h-96 lg:max-w-[300px] lg:h-[300px] rounded-3xl flex items-center justify-center text-white text-5xl font-extrabold border-2 border-white/25 shadow-2xl"
                  style={{
                    background:
                      'linear-gradient(135deg, var(--nhbh-primary) 0%, var(--nhbh-primary-light) 100%)',
                  }}
                >
                  {doctor.name
                    .replace('Dr. ', '')
                    .split(' ')
                    .slice(0, 2)
                    .map((n) => n[0])
                    .join('')}
                </div>
              )}
            </div>

            {/* Core Details */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-500/20 text-rose-200 border border-rose-400/30">
                  {doctor.department}
                </span>
                {isValidVal(doctor.subSpecialty) && (
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-sky-200 border border-white/15">
                    {doctor.subSpecialty}
                  </span>
                )}
                {doctor.onlineOpdAvailable !== false && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                    <Video size={12} />
                    <span>Online OPD &amp; Video Consultation Available</span>
                  </span>
                )}
              </div>

              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                  {doctor.name}
                </h1>
                <p className="text-base sm:text-lg font-bold text-rose-300 mt-1">
                  {doctor.designation}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-200">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <GraduationCap size={16} className="text-sky-300" />
                  {doctor.qualification}
                </span>
                {isValidVal(doctor.experience) && (
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <Award size={16} className="text-amber-300" />
                    {doctor.experience} Experience
                  </span>
                )}
              </div>

              {isValidVal(doctor.shortDesc) && (
                <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed max-w-3xl">
                  {doctor.shortDesc}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white shadow-lg hover:scale-[1.02] transition-transform"
                  style={{ background: 'var(--nhbh-accent)' }}
                >
                  <Calendar size={16} />
                  <span>Book In-Person / Video OPD</span>
                </Link>
                <a
                  href={siteConfig.contact.opdTel}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold bg-white/10 border border-white/20 hover:bg-white/20 transition-colors"
                >
                  <PhoneCall size={16} />
                  <span>OPD Desk: {siteConfig.contact.opdPhone}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. COMPREHENSIVE BIO, CLINICAL HIGHLIGHTS & OPD LOGISTICS */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="nhbh-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left Column: Long Bio + Clinical Highlights */}
          <div className="lg:col-span-8 space-y-8">
            {bioParagraphs.length > 0 && (
              <div className="bg-[var(--nhbh-surface)] rounded-3xl p-6 sm:p-8 border border-slate-200/80 space-y-4">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[var(--nhbh-accent)]">
                  <Stethoscope size={15} />
                  <span>Comprehensive Profile &amp; Bio</span>
                </div>
                <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                  {bioParagraphs.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            )}

            {Array.isArray(doctor.clinicalHighlights) && doctor.clinicalHighlights.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[var(--nhbh-primary)]">
                  <Sparkles size={15} className="text-[var(--nhbh-accent)]" />
                  <span>Clinical Highlights &amp; Areas of Expertise</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {doctor.clinicalHighlights.map((item, idx) => {
                    const colonIdx = item.indexOf(':');
                    const hasPrefix = colonIdx > 0 && colonIdx < 38;
                    const prefix = hasPrefix ? item.slice(0, colonIdx) : null;
                    const rest = hasPrefix ? item.slice(colonIdx + 1).trim() : item;

                    return (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start gap-3"
                      >
                        <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                        <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                          {prefix && (
                            <span className="font-extrabold text-slate-900">{prefix}: </span>
                          )}
                          <span>{rest}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {isValidVal(doctor.remark) && (
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900">
                <strong className="font-bold">Clinical Note:</strong> {doctor.remark}
              </div>
            )}
          </div>

          {/* Right Column: OPD Schedule, Location, Contact & Expertise */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-3xl p-6 border border-slate-200 bg-[var(--nhbh-surface)] space-y-4">
              <h2 className="text-base font-extrabold text-[var(--nhbh-primary)]">
                OPD Schedule &amp; Location
              </h2>

              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-slate-200/80">
                  <Clock size={18} className="text-[var(--nhbh-accent)] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[11px] font-bold uppercase text-slate-400">OPD Duty Timing</div>
                    <div className="font-bold text-slate-900">{doctor.timing}</div>
                  </div>
                </div>

                {locationParts.length > 0 && (
                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-slate-200/80">
                    <MapPin size={18} className="text-[var(--nhbh-primary)] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] font-bold uppercase text-slate-400">Chamber Location</div>
                      <div className="font-bold text-slate-900 space-y-0.5">
                        {locationParts.map((part) => (
                          <div key={part}>{part}</div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {isValidVal(doctor.email) && (
                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-slate-200/80">
                    <Mail size={18} className="text-[var(--nhbh-teal)] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold uppercase text-slate-400">Official Email</div>
                      <a
                        href={`mailto:${doctor.email}`}
                        className="font-bold text-slate-900 hover:text-[var(--nhbh-primary)] break-all"
                      >
                        {doctor.email}
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {doctor.onlineOpdAvailable !== false && (
                <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-semibold leading-relaxed">
                  Online OPD appointments &amp; video consultations are available in addition to regular in-person OPD.
                </div>
              )}
            </div>

            {Array.isArray(doctor.expertise) && doctor.expertise.length > 0 && (
              <div className="rounded-3xl p-6 border border-slate-200 bg-white shadow-sm">
                <h3 className="text-sm font-extrabold text-slate-900 mb-3">Focus Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {doctor.expertise.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-bold px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {socialEntries.length > 0 && (
              <div className="rounded-3xl p-6 border border-slate-200 bg-white shadow-sm">
                <h3 className="text-sm font-extrabold text-slate-900 mb-3">Academic &amp; Social Profiles</h3>
                <div className="flex flex-wrap gap-2">
                  {socialEntries.map((s) => (
                    <a
                      key={s.label}
                      href={s.value.startsWith('http') ? s.value : `https://${s.value}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 text-[var(--nhbh-primary)] hover:bg-slate-200"
                    >
                      <span>{s.label}</span>
                      <ExternalLink size={12} />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
