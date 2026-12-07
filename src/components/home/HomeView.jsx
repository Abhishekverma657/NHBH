'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HeartPulse,
  Brain,
  Stethoscope,
  Activity,
  PhoneCall,
  Calendar,
  ArrowRight,
  CheckCircle2,
  User,
  Phone,
  Sparkles,
  Quote,
  Award,
  Microscope,
  Clock,
  ShieldCheck,
  Cpu,
  Zap,
  Star,
} from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import {
  chairmanData,
  specialitiesData,
  doctorsData,
  facilitiesData,
  testimonialsData,
} from '../../data/hospitalData';
import {
  FadeInUp,
  AnimatedStatValue,
  EASE_FLUID,
} from '../motion/SmoothMotion';
import { fetchPublicHome, submitAppointmentRequest } from '../../lib/publicApi';

function getSpecialityIcon(id) {
  if (id.includes('cardio') || id.includes('ctvs')) return HeartPulse;
  if (id.includes('neuro')) return Brain;
  if (id.includes('radiology')) return Microscope;
  if (id.includes('critical')) return Activity;
  return Stethoscope;
}

const SPEC_CATEGORIES = [
  'All',
  'Heart Centre',
  'Brain Centre',
  'Diagnostics & Intervention',
  'Emergency & ICU',
];

const TECH_SPECS = [
  {
    readiness: '24×7 Cath Lab Team On-Site',
    highlights: ['3D Rotational Angiography', 'Simultaneous Heart & Brain Mapping', 'IVUS & OCT Precision'],
  },
  {
    readiness: 'Report Turnaround < 12 mins',
    highlights: ['Silent 3-Tesla Bore', 'Non-Invasive CT Coronary Angio', 'Functional Brain Tractography'],
  },
  {
    readiness: 'Sub-Millimeter Neuronavigation',
    highlights: ['StealthStation Optical Tracking', 'Zeiss Pentero Microscopes', 'Intra-op Neuromonitoring'],
  },
  {
    readiness: 'Zero-Queue Emergency Triage',
    highlights: ['Direct Ambulance-to-Cath-Lab', 'Code-Stroke Rapid Thrombolysis', 'ECMO & Life-Support Ready'],
  },
];

function TechBgAnimation({ index }) {
  if (index === 0) {
    // Bi-Plane Hybrid Cath Lab: Live ECG Heartbeat Trace + Pulsing Heart
    return (
      <div className="pointer-events-none absolute right-2 top-3 w-80 h-56 opacity-[0.18]">
        <motion.div
          animate={{ scale: [1, 1.12, 1, 1.08, 1] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-6 top-2 text-rose-400"
        >
          <HeartPulse size={72} strokeWidth={1.3} />
        </motion.div>
        <svg viewBox="0 0 280 90" className="w-full h-28 mt-14">
          <path
            d="M0 48 L42 48 L54 14 L66 76 L78 28 L88 48 L138 48 L150 14 L162 76 L174 28 L184 48 L280 48"
            fill="none"
            stroke="#FB7185"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="nhbh-ecg-line"
          />
        </svg>
      </div>
    );
  }

  if (index === 1) {
    // 3T MRI & 128-Slice CT: Brain Silhouette + Synaptic Neural Firing Pulses
    return (
      <div className="pointer-events-none absolute right-3 top-3 w-72 h-60 opacity-[0.18]">
        <motion.div
          animate={{ opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-6 top-2 text-teal-300"
        >
          <Brain size={84} strokeWidth={1.2} />
        </motion.div>
        <svg viewBox="0 0 240 120" className="w-full h-32 mt-12">
          <motion.path
            d="M20 70 Q80 20 140 65 T230 50"
            fill="none"
            stroke="#5EEAD4"
            strokeWidth="1.8"
            strokeDasharray="6 6"
            animate={{ strokeDashoffset: [0, -24] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
          />
          <motion.circle
            cx="85"
            cy="42"
            r="4"
            fill="#5EEAD4"
            animate={{ r: [3, 7, 3], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
          <motion.circle
            cx="155"
            cy="64"
            r="4"
            fill="#93C5FD"
            animate={{ r: [3, 7, 3], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.1, repeat: Infinity, delay: 0.5 }}
          />
        </svg>
      </div>
    );
  }

  if (index === 2) {
    // Modular Laminar-Airflow OTs: Dual-Channel Surgical Vitals Monitor (SpO2 + ABP)
    return (
      <div className="pointer-events-none absolute right-2 top-3 w-80 h-56 opacity-[0.18]">
        <svg viewBox="0 0 260 110" className="w-full h-36">
          <motion.path
            d="M0 32 Q25 12 45 32 T90 32 T135 32 T180 32 T225 32 T260 32"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeDasharray="240"
            animate={{ strokeDashoffset: [240, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
          />
          <motion.path
            d="M0 78 L30 78 L42 54 L54 92 L66 66 L76 78 L120 78 L132 54 L144 92 L156 66 L166 78 L260 78"
            fill="none"
            stroke="#34D399"
            strokeWidth="2"
            strokeDasharray="240"
            animate={{ strokeDashoffset: [240, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
          />
        </svg>
      </div>
    );
  }

  // 24x7 Code-Stroke & STEMI ER: Live Emergency ECG + Medical Cross Beacon
  return (
    <div className="pointer-events-none absolute right-2 top-3 w-80 h-56 opacity-[0.20]">
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-8 top-4"
      >
        <svg width="52" height="52" viewBox="0 0 52 52">
          <rect x="20" y="6" width="12" height="40" rx="3" fill="#FB7185" />
          <rect x="6" y="20" width="40" height="12" rx="3" fill="#FB7185" />
        </svg>
      </motion.div>
      <svg viewBox="0 0 260 80" className="w-full h-28 mt-14">
        <path
          d="M0 44 L45 44 L58 16 L70 68 L84 30 L94 44 L142 44 L154 20 L166 64 L178 34 L188 44 L260 44"
          fill="none"
          stroke="#FB7185"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="nhbh-ecg-line"
        />
      </svg>
    </div>
  );
}

export default function HomeView() {
  const [specialities, setSpecialities] = useState(specialitiesData);
  const [doctors, setDoctors] = useState(doctorsData);
  const [facilities, setFacilities] = useState(facilitiesData);
  const [testimonials, setTestimonials] = useState(testimonialsData);
  const [liveSettings, setLiveSettings] = useState(null);

  const [callbackForm, setCallbackForm] = useState({
    name: '',
    phone: '',
    department: 'Heart Centre',
  });
  const [submitted, setSubmitted] = useState(false);
  const [specFilter, setSpecFilter] = useState('All');
  const [activeTech, setActiveTech] = useState(0);
  const [docFilter, setDocFilter] = useState('all');
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    fetchPublicHome()
      .then((data) => {
        if (data?.specialities?.length) setSpecialities(data.specialities);
        if (data?.doctors?.length) setDoctors(data.doctors);
        if (data?.facilities?.length) setFacilities(data.facilities);
        if (data?.testimonials?.length) setTestimonials(data.testimonials);
        if (data?.settings) setLiveSettings(data.settings);
      })
      .catch(() => {
        // Fallback to static hospitalData silently if backend is offline
      });
  }, []);

  const handleCallbackSubmit = async (e) => {
    e.preventDefault();
    if (!callbackForm.name.trim() || callbackForm.phone.trim().length < 10) return;
    try {
      await submitAppointmentRequest({
        type: 'callback',
        name: callbackForm.name,
        phone: callbackForm.phone,
        department: callbackForm.department,
      });
    } catch {
      // Keep UX smooth even if backend is temporarily unreachable
    }
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setCallbackForm({ name: '', phone: '', department: 'Heart Centre' });
    }, 5000);
  };

  const filteredSpecs =
    specFilter === 'All'
      ? specialities
      : specialities.filter((s) => s.category === specFilter);

  const filteredDocs = doctors
    .filter((d) => {
      if (docFilter === 'all') return true;
      if (docFilter === 'heart') return d.specialityId.includes('cardio') || d.specialityId.includes('ctvs');
      if (docFilter === 'brain') return d.specialityId.includes('neuro');
      return d.specialityId.includes('critical') || d.specialityId.includes('radiology');
    })
    .slice(0, 3);

  const currentTech = facilities[activeTech] || facilities[0] || facilitiesData[0];
  const currentTechSpec = TECH_SPECS[activeTech] || TECH_SPECS[0];
  const statsList = liveSettings?.stats?.length ? liveSettings.stats : siteConfig.stats;

  return (
    <div>
      {/* 1. CRYSTAL-CLEAR UNOBSTRUCTED VIDEO HERO (FIXED CONSISTENT HEIGHT, NO POSTER FLASH) */}
      <section
        className="relative w-full h-[440px] sm:h-[520px] lg:h-[600px] overflow-hidden"
        style={{ backgroundColor: 'var(--nhbh-primary-dark)' }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={() => setVideoReady(true)}
          onPlaying={() => setVideoReady(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <source src={siteConfig.hero.videoUrl} type="video/mp4" />
          <source src={siteConfig.hero.fallbackVideoUrl} type="video/quicktime" />
        </video>

        {/* Subtle bottom-edge gradient ONLY so the video stays 100% clear & bright */}
        <div
          className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(9, 26, 44, 0.90) 0%, rgba(9, 26, 44, 0.38) 55%, transparent 100%)',
          }}
        />

        {/* Bottom-Aligned Hero Headline, CTAs & Live Telemetry Pill */}
        <div className="nhbh-container relative z-10 h-full flex flex-col justify-end pb-8 sm:pb-12 lg:pb-14 text-white">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_FLUID }}
              className="max-w-2xl space-y-3 sm:space-y-4"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/65 backdrop-blur-md border border-white/25 text-[11px] sm:text-xs font-bold text-white">
                <span
                  className="w-2 h-2 rounded-full nhbh-live-dot"
                  style={{ background: 'var(--nhbh-accent)' }}
                />
                <span>{liveSettings?.heroBadge || siteConfig.hero.badge}</span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] drop-shadow-md">
                {liveSettings?.heroTitleLine1 || siteConfig.hero.titleLine1}{' '}
                <span className="text-rose-400">
                  {liveSettings?.heroTitleHighlight || siteConfig.hero.titleHighlight}
                </span>
              </h1>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-white shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-transform"
                  style={{ background: 'var(--nhbh-accent)' }}
                >
                  <Calendar size={16} />
                  <span>{siteConfig.hero.primaryCta}</span>
                  <ArrowRight size={15} />
                </Link>
                <Link
                  href="/specialities"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold bg-white/95 text-[var(--nhbh-primary)] hover:bg-white shadow-lg transition-colors"
                >
                  <span>{siteConfig.hero.secondaryCta}</span>
                </Link>
              </div>
            </motion.div>

            {/* Compact Live Readiness Telemetry Card (Desktop only, bottom-right) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15, ease: EASE_FLUID }}
              className="hidden lg:flex items-center gap-4 px-4 py-3 rounded-2xl bg-slate-950/70 backdrop-blur-xl border border-white/15 shadow-2xl shrink-0"
            >
              <svg width="58" height="28" viewBox="0 0 120 40" className="shrink-0">
                <path
                  d="M0 22 L24 22 L32 8 L40 34 L48 16 L54 22 L80 22 L88 10 L95 31 L102 18 L108 22 L120 22"
                  fill="none"
                  stroke="#FB7185"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="nhbh-ecg-line"
                />
              </svg>
              <div className="border-l border-white/15 pl-4 space-y-0.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-300 uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 nhbh-live-dot" />
                  <span>Cath Lab &amp; Stroke ER Active</span>
                </div>
                <div className="text-xs font-semibold text-slate-200">
                  Door-to-Balloon &lt; 30m • 24×7 Triage
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. SLEEK STATS + PRIORITY CALLBACK BAR */}
      <section className="py-8 sm:py-10 bg-white border-b border-slate-100">
        <div className="nhbh-container grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Stats Grid with Animated Counters */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {statsList.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: EASE_FLUID }}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="p-4 rounded-2xl bg-[var(--nhbh-surface)] border border-slate-200/70 hover:border-slate-300 hover:shadow-md transition-all"
              >
                <div
                  className="text-xl sm:text-2xl font-extrabold"
                  style={{ color: i % 2 === 0 ? 'var(--nhbh-primary)' : 'var(--nhbh-accent)' }}
                >
                  <AnimatedStatValue value={stat.value} />
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5">{stat.label}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{stat.sub}</div>
              </motion.div>
            ))}
          </div>

          {/* Compact Inline Callback Card with Pill Selector */}
          <div className="lg:col-span-5">
            <div
              className="rounded-2xl p-5 text-white shadow-xl border border-white/10"
              style={{ background: 'linear-gradient(135deg, var(--nhbh-primary-dark), var(--nhbh-primary))' }}
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, ease: EASE_FLUID }}
                    className="py-6 text-center space-y-2"
                  >
                    <CheckCircle2 size={36} className="mx-auto text-emerald-400" />
                    <p className="font-bold text-sm">Callback Scheduled! Our desk will call you shortly.</p>
                    <p className="text-xs text-slate-300">Priority desk response within 10 minutes.</p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleCallbackSubmit}
                    className="space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <PhoneCall size={16} className="text-rose-400" />
                        <h2 className="text-sm font-extrabold">Request Priority Call-back</h2>
                      </div>
                      <span className="text-[11px] text-sky-200 font-semibold">
                        OPD: 9 AM – 4 PM
                      </span>
                    </div>

                    {/* Quick Department Pills */}
                    <div className="flex flex-wrap gap-1.5">
                      {['Heart Centre', 'Brain Centre', 'Emergency'].map((dept) => {
                        const active = callbackForm.department === dept;
                        return (
                          <button
                            key={dept}
                            type="button"
                            onClick={() => setCallbackForm({ ...callbackForm, department: dept })}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                              active
                                ? 'bg-white text-[var(--nhbh-primary)] shadow-sm'
                                : 'bg-white/10 text-slate-200 hover:bg-white/20'
                            }`}
                          >
                            {dept}
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div className="relative">
                        <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" />
                        <input
                          type="text"
                          required
                          placeholder="Full Name"
                          value={callbackForm.name}
                          onChange={(e) => setCallbackForm({ ...callbackForm, name: e.target.value })}
                          className="w-full pl-8 pr-3 py-2.5 rounded-xl bg-white/12 border border-white/20 text-white placeholder-slate-300 text-xs font-medium focus:outline-none focus:border-white transition-colors"
                        />
                      </div>
                      <div className="relative">
                        <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" />
                        <input
                          type="tel"
                          required
                          minLength={10}
                          placeholder="10-Digit Mobile"
                          value={callbackForm.phone}
                          onChange={(e) => setCallbackForm({ ...callbackForm, phone: e.target.value })}
                          className="w-full pl-8 pr-3 py-2.5 rounded-xl bg-white/12 border border-white/20 text-white placeholder-slate-300 text-xs font-medium focus:outline-none focus:border-white transition-colors"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl font-bold text-xs text-white shadow-md hover:opacity-95 active:scale-[0.99] transition-all cursor-pointer"
                      style={{ background: 'var(--nhbh-accent)' }}
                    >
                      Request Instant Call-back ({callbackForm.department})
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CENTRES OF EXCELLENCE (INTERACTIVE FILTERABLE SPECIALITIES) */}
      <section className="py-14 sm:py-20 nhbh-grid-bg" style={{ backgroundColor: 'var(--nhbh-surface)' }}>
        <div className="nhbh-container">
          <FadeInUp className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div>
              <span
                className="text-xs font-extrabold uppercase tracking-widest"
                style={{ color: 'var(--nhbh-accent)' }}
              >
                Centres of Excellence
              </span>
              <h2
                className="text-2xl sm:text-4xl font-extrabold mt-1.5"
                style={{ color: 'var(--nhbh-primary)' }}
              >
                Specialized Heart &amp; Brain Institutes
              </h2>
            </div>
            <Link
              href="/specialities"
              className="inline-flex items-center gap-2 text-sm font-bold hover:gap-3 transition-all"
              style={{ color: 'var(--nhbh-primary)' }}
            >
              <span>View All Specialities</span>
              <ArrowRight size={16} />
            </Link>
          </FadeInUp>

          {/* Animated Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {SPEC_CATEGORIES.map((cat) => {
              const active = specFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSpecFilter(cat)}
                  className={`relative px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    active ? 'text-white' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="home-spec-pill"
                      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                      className="absolute inset-0 rounded-full"
                      style={{ background: 'var(--nhbh-primary)' }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredSpecs.map((spec) => {
                const Icon = getSpecialityIcon(spec.id);
                return (
                  <motion.div
                    key={spec.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 8 }}
                    transition={{ duration: 0.35, ease: EASE_FLUID }}
                    whileHover={{ y: -4, transition: { duration: 0.22 } }}
                  >
                    <Link
                      href={`/specialities/${spec.id}`}
                      className="group block h-full bg-white rounded-2xl p-6 border border-slate-200/80 border-t-4 border-t-[var(--nhbh-primary)] hover:border-t-[var(--nhbh-accent)] shadow-sm hover:shadow-xl transition-all"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className="w-11 h-11 rounded-xl flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform"
                          style={{ background: 'var(--nhbh-primary)' }}
                        >
                          <Icon size={22} />
                        </div>
                        <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-rose-50 text-[var(--nhbh-accent)]">
                          {spec.category}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 group-hover:text-[var(--nhbh-primary)] transition-colors mb-2">
                        {spec.name}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-5">
                        {spec.shortDesc}
                      </p>
                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-500">
                        <span>{spec.doctorsCount} Specialists • {spec.bedsCount} Beds</span>
                        <span
                          className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                          style={{ color: 'var(--nhbh-accent)' }}
                        >
                          Explore <ArrowRight size={14} />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 4. REAL CHAIRMAN / FOUNDER SPOTLIGHT */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="nhbh-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <FadeInUp className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-slate-100 max-w-md mx-auto lg:max-w-none group">
              <div className="overflow-hidden">
                <img
                  src={chairmanData.image}
                  alt={chairmanData.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-[360px] sm:h-[430px] object-cover object-top group-hover:scale-[1.02] transition-transform duration-700"
                />
              </div>
              <div
                className="p-5 text-white"
                style={{
                  background: 'linear-gradient(90deg, var(--nhbh-primary-dark), var(--nhbh-primary))',
                }}
              >
                <h3 className="text-lg font-extrabold">{chairmanData.name}</h3>
                <p className="text-xs text-rose-300 font-bold">{chairmanData.role}</p>
                <p className="text-xs text-slate-300 mt-0.5">{chairmanData.organization}</p>
              </div>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.1} className="lg:col-span-7 space-y-4">
            <span
              className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest"
              style={{ color: 'var(--nhbh-accent)' }}
            >
              <Award size={15} />
              Visionary Leadership
            </span>
            <h2
              className="text-2xl sm:text-4xl font-extrabold leading-tight"
              style={{ color: 'var(--nhbh-primary)' }}
            >
              {chairmanData.headline}
            </h2>
            <blockquote className="p-4 rounded-2xl bg-[var(--nhbh-surface)] border-l-4 border-[var(--nhbh-accent)] text-slate-700 italic text-sm sm:text-base flex gap-3">
              <Quote size={20} className="shrink-0 text-[var(--nhbh-accent)] mt-0.5" />
              <span>{chairmanData.quote}</span>
            </blockquote>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              {chairmanData.bioParagraphs[0]}
            </p>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              {chairmanData.bioParagraphs[2]}
            </p>

            {/* Quick Credential Chips */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {chairmanData.credentials.slice(0, 2).map((cred, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-[var(--nhbh-surface)] border border-slate-200/70"
                >
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--nhbh-accent)]">
                    {cred.label}
                  </div>
                  <div className="text-xs font-semibold text-slate-800 mt-0.5">{cred.value}</div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white shadow-md hover:opacity-95 transition-all"
                style={{ background: 'var(--nhbh-primary)' }}
              >
                <span>Read Chairman&apos;s Full Profile</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* 5. INTERACTIVE CLINICAL INFRASTRUCTURE SHOWCASE */}
      <section
        className="py-14 sm:py-20 text-white nhbh-grid-dark relative overflow-hidden"
        style={{ backgroundColor: 'var(--nhbh-primary-dark)' }}
      >
        <div className="nhbh-container relative z-10">
          <FadeInUp className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-rose-300">
                <Cpu size={14} />
                Clinical Infrastructure
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold mt-2">
                Next-Gen Heart &amp; Brain Technology
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md">
              Select a clinical suite below to inspect live operational capabilities and patient safety standards.
            </p>
          </FadeInUp>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Selector Tabs */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {facilities.map((fac, idx) => {
                const isSelected = activeTech === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveTech(idx)}
                    className={`relative text-left p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-white/15 border-white/30 shadow-lg'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="tech-active-bar"
                        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                        className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-[var(--nhbh-accent)]"
                      />
                    )}
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-rose-300">
                        {fac.tag}
                      </span>
                      <ArrowRight
                        size={14}
                        className={`transition-transform ${
                          isSelected ? 'translate-x-1 text-white' : 'text-slate-400'
                        }`}
                      />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white">{fac.title}</h3>
                  </button>
                );
              })}
            </div>

            {/* Right Interactive Spotlight Console */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTech}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: EASE_FLUID }}
                  className="relative overflow-hidden h-full rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-white/12 to-white/5 backdrop-blur-xl border border-white/15 flex flex-col justify-between"
                >
                  <TechBgAnimation index={activeTech} />

                  <div className="relative z-10">
                    <div className="pb-5 border-b border-white/15">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-rose-500/20 text-rose-200 border border-rose-400/25">
                        <Zap size={12} />
                        {currentTech.tag}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-3">
                        {currentTech.title}
                      </h3>
                    </div>

                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed mt-5">
                      {currentTech.desc}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
                      {currentTechSpec.highlights.map((item, i) => (
                        <div
                          key={i}
                          className="p-3.5 rounded-xl bg-slate-950/40 border border-white/10 text-xs font-semibold text-slate-100 flex items-start gap-2"
                        >
                          <ShieldCheck size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="relative z-10 pt-6 mt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-300">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 nhbh-live-dot" />
                      {currentTechSpec.readiness}
                    </span>
                    <Link
                      href="/book-appointment"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-white text-[var(--nhbh-primary)] hover:bg-slate-100 transition-colors"
                    >
                      <span>Schedule Diagnostic / OPD</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FEATURED DOCTORS WITH QUICK WING FILTER */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="nhbh-container">
          <FadeInUp className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span
                className="text-xs font-extrabold uppercase tracking-widest"
                style={{ color: 'var(--nhbh-accent)' }}
              >
                Medical Faculty
              </span>
              <h2
                className="text-2xl sm:text-4xl font-extrabold mt-1.5"
                style={{ color: 'var(--nhbh-primary)' }}
              >
                Meet Our Heart &amp; Brain Specialists
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200/80">
                {[
                  { id: 'all', label: 'Featured' },
                  { id: 'heart', label: 'Heart' },
                  { id: 'brain', label: 'Brain' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDocFilter(tab.id)}
                    className={`relative px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      docFilter === tab.id ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {docFilter === tab.id && (
                      <motion.span
                        layoutId="home-doc-tab"
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        className="absolute inset-0 rounded-lg"
                        style={{ background: 'var(--nhbh-primary)' }}
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                ))}
              </div>

              <Link
                href="/doctors"
                className="inline-flex items-center gap-1.5 text-sm font-bold hover:gap-2.5 transition-all"
                style={{ color: 'var(--nhbh-primary)' }}
              >
                <span>All Specialists</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </FadeInUp>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredDocs.map((doc) => (
                <motion.div
                  key={doc.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 8 }}
                  transition={{ duration: 0.35, ease: EASE_FLUID }}
                  whileHover={{ y: -4, transition: { duration: 0.22 } }}
                >
                  <div className="h-full rounded-2xl border border-slate-200 p-6 bg-[var(--nhbh-surface)] hover:bg-white hover:shadow-xl transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="flex items-center gap-3">
                          {doc.image ? (
                            <img
                              src={doc.image}
                              alt={doc.name}
                              loading="lazy"
                              decoding="async"
                              className="w-12 h-12 rounded-full object-cover object-top shadow-sm ring-2 ring-rose-500/20 shrink-0"
                            />
                          ) : (
                            <div
                              className="w-11 h-11 rounded-full flex items-center justify-center text-white text-xs font-extrabold shadow-sm ring-2 ring-rose-500/20 shrink-0"
                              style={{
                                background:
                                  'linear-gradient(135deg, var(--nhbh-primary) 0%, var(--nhbh-primary-light) 100%)',
                              }}
                            >
                              {doc.name
                                .replace('Dr. ', '')
                                .split(' ')
                                .slice(0, 2)
                                .map((n) => n[0])
                                .join('')}
                            </div>
                          )}
                          <span className="text-xs font-bold px-3 py-1 rounded-full bg-white border border-slate-200 text-[var(--nhbh-primary)]">
                            {doc.experience} Exp
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/70">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 nhbh-live-dot" />
                          OPD
                        </span>
                      </div>
                      <Link href={`/doctors/${doc.id}`} className="block group/doc">
                        <h3 className="text-lg font-extrabold text-slate-900 group-hover/doc:text-[var(--nhbh-primary)] transition-colors">
                          {doc.name}
                        </h3>
                      </Link>
                      <p className="text-xs font-bold text-[var(--nhbh-accent)] mt-1">
                        {doc.designation}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">{doc.qualification}</p>
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {(doc.expertise || []).map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="pt-5 mt-5 border-t border-slate-200/80 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-xs text-slate-600 font-medium">
                        <Clock size={12} />
                        {doc.timing}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        <Link
                          href={`/doctors/${doc.id}`}
                          className="text-xs font-bold px-3 py-2 rounded-lg border border-slate-200 bg-white text-[var(--nhbh-primary)] hover:bg-slate-50 transition-colors"
                        >
                          Profile
                        </Link>
                        <Link
                          href="/book-appointment"
                          className="text-xs font-bold px-3.5 py-2 rounded-lg text-white hover:opacity-95 transition-opacity"
                          style={{ background: 'var(--nhbh-primary)' }}
                        >
                          Book OPD
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 7. PATIENT STORIES */}
      <section className="py-14 sm:py-20" style={{ background: 'var(--nhbh-surface)' }}>
        <div className="nhbh-container">
          <FadeInUp className="text-center max-w-2xl mx-auto mb-10">
            <span
              className="text-xs font-extrabold uppercase tracking-widest"
              style={{ color: 'var(--nhbh-accent)' }}
            >
              Patient Stories
            </span>
            <h2
              className="text-2xl sm:text-4xl font-extrabold mt-1.5"
              style={{ color: 'var(--nhbh-primary)' }}
            >
              Lives Touched at NHBH
            </h2>
          </FadeInUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: EASE_FLUID }}
                whileHover={{ y: -4, transition: { duration: 0.22 } }}
                className="h-full bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[0, 1, 2, 3, 4].map((star) => (
                        <Star key={star} size={14} fill="currentColor" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                      <CheckCircle2 size={11} />
                      Verified Recovery
                    </span>
                  </div>
                  <Quote size={20} className="text-[var(--nhbh-accent)] mb-2 opacity-75" />
                  <p className="text-sm text-slate-600 leading-relaxed italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-4 mt-5 border-t border-slate-100">
                  <div className="font-bold text-slate-900 text-sm">{t.name}</div>
                  <div className="text-xs text-slate-500">
                    {t.procedure} • {t.location}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
