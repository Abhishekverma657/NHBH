'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  ShieldCheck,
  HeartPulse,
  Brain,
  ArrowRight,
  Quote,
  CheckCircle2,
  GraduationCap,
  Globe2,
  Microscope,
  PhoneCall,
  Calendar,
  Eye,
  History,
  Users,
  Trophy,
} from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { chairmanData, aboutHospitalData } from '../../data/hospitalData';
import { FadeInUp, EASE_FLUID } from '../motion/SmoothMotion';

const HONORS_TABS = [
  {
    id: 'affiliations',
    label: 'Academic & Fellowships',
    icon: GraduationCap,
    items: chairmanData.academicAffiliations,
    accent: 'var(--nhbh-primary)',
  },
  {
    id: 'global',
    label: 'Global Leadership',
    icon: Globe2,
    items: chairmanData.globalLeadershipRoles,
    accent: 'var(--nhbh-accent)',
  },
  {
    id: 'clinical',
    label: 'Clinical & Advisory',
    icon: Microscope,
    items: chairmanData.academicClinicalRoles,
    accent: 'var(--nhbh-primary)',
  },
];

export default function AboutView() {
  const [activeHonorTab, setActiveHonorTab] = useState('affiliations');
  const currentTab = HONORS_TABS.find((t) => t.id === activeHonorTab) || HONORS_TABS[0];

  return (
    <div>
      {/* 1. EXECUTIVE HERO BANNER */}
      <section className="relative py-10 sm:py-14 lg:py-16 text-white overflow-hidden">
        <img
          src={aboutHospitalData.bannerImage}
          alt="NIMS Heart and Brain Hospital (NHBH), Jaipur"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="nhbh-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_FLUID }}
            className="w-full space-y-3.5"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/12 border border-white/25 text-[11px] font-extrabold uppercase tracking-widest text-amber-300">
              About {siteConfig.brand.shortName} • {siteConfig.brand.unitOf}
            </span>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.14] tracking-tight drop-shadow-sm">
              Dedicated to Saving Hearts &amp; Healing Minds with Precision.
            </h1>
            <p className="text-slate-100 text-sm sm:text-base lg:text-lg leading-relaxed max-w-4xl drop-shadow-sm">
              {siteConfig.brand.fullName} is a specialized quaternary care institute engineered for
              rapid cardiac, neurological, and critical care interventions across Rajasthan and Northern India.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/book-appointment"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white shadow-lg hover:opacity-95 transition-opacity"
                style={{ background: 'var(--nhbh-accent)' }}
              >
                <Calendar size={16} />
                <span>Book Consultation</span>
              </Link>
              <Link
                href="/specialities"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-white/15 border border-white/30 text-white hover:bg-white/25 transition-colors"
              >
                <span>Explore Departments</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 1B. OUR VISION & COMPASSIONATE CARE */}
      <section className="py-8 sm:py-11 bg-white border-b border-slate-100">
        <div className="nhbh-container space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <FadeInUp className="space-y-4">
              <span
                className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest"
                style={{ color: 'var(--nhbh-accent)' }}
              >
                <Eye size={15} />
                <span>{aboutHospitalData.vision.title}</span>
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight">
                {aboutHospitalData.vision.subtitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {aboutHospitalData.vision.description}
              </p>
            </FadeInUp>

            <FadeInUp delay={0.08}>
              <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-lg bg-slate-100">
                <img
                  src={aboutHospitalData.vision.image}
                  alt={aboutHospitalData.vision.title}
                  className="w-full h-64 sm:h-80 object-cover"
                />
              </div>
            </FadeInUp>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <FadeInUp className="order-2 lg:order-1">
              <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-lg bg-slate-100">
                <img
                  src={aboutHospitalData.resilience.image}
                  alt={aboutHospitalData.resilience.title}
                  className="w-full h-64 sm:h-80 object-cover"
                />
              </div>
            </FadeInUp>

            <FadeInUp delay={0.08} className="order-1 lg:order-2 space-y-4">
              <span
                className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest"
                style={{ color: 'var(--nhbh-primary)' }}
              >
                <HeartPulse size={15} />
                <span>Patient-First Philosophy</span>
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight">
                {aboutHospitalData.resilience.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {aboutHospitalData.resilience.description}
              </p>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* 1C. OUR JOURNEY OF CARE AND INNOVATION (PATH TIMELINE) */}
      <section className="py-8 sm:py-11 overflow-hidden" style={{ background: 'var(--nhbh-surface)' }}>
        <div className="nhbh-container space-y-8">
          <div className="max-w-2xl">
            <span
              className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest"
              style={{ color: 'var(--nhbh-accent)' }}
            >
              <History size={15} />
              <span>Our Legacy</span>
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mt-1">
              Our Journey of Care and Innovation
            </h2>
          </div>

          {/* Desktop Horizontal Journey Path */}
          <div className="hidden md:block relative pt-4">
            {/* Continuous Horizontal Path Line */}
            <div
              className="absolute top-[38px] left-[16.66%] right-[16.66%] h-1 rounded-full"
              style={{
                background:
                  'linear-gradient(90deg, var(--nhbh-primary) 0%, var(--nhbh-accent) 50%, var(--nhbh-primary-dark) 100%)',
              }}
            />

            <div className="grid grid-cols-3 gap-8 relative z-10">
              {aboutHospitalData.history.map((milestone, idx) => {
                const nodeColor =
                  idx === 1
                    ? 'var(--nhbh-accent)'
                    : idx === 2
                      ? 'var(--nhbh-primary-dark)'
                      : 'var(--nhbh-primary)';

                return (
                  <FadeInUp key={milestone.period} delay={idx * 0.08} className="flex flex-col items-center">
                    {/* Path Node Circle */}
                    <div
                      className="w-14 h-14 rounded-full border-4 border-white shadow-lg flex items-center justify-center text-white font-extrabold text-sm tracking-wider"
                      style={{ background: nodeColor }}
                    >
                      0{idx + 1}
                    </div>

                    {/* Vertical Connector Stem */}
                    <div
                      className="w-0.5 h-6"
                      style={{ background: nodeColor }}
                    />

                    {/* Milestone Card */}
                    <div className="w-full h-full bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-sm hover:shadow-xl transition-all space-y-3 text-center">
                      <span
                        className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold text-white"
                        style={{ background: nodeColor }}
                      >
                        {milestone.period}
                      </span>
                      <h3 className="text-xl font-extrabold text-slate-900">{milestone.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{milestone.description}</p>
                    </div>
                  </FadeInUp>
                );
              })}
            </div>
          </div>

          {/* Mobile Vertical Journey Path */}
          <div className="md:hidden relative pl-10 space-y-7">
            {/* Continuous Vertical Path Line */}
            <div
              className="absolute left-[19px] top-4 bottom-4 w-1 rounded-full"
              style={{
                background:
                  'linear-gradient(180deg, var(--nhbh-primary) 0%, var(--nhbh-accent) 50%, var(--nhbh-primary-dark) 100%)',
              }}
            />

            {aboutHospitalData.history.map((milestone, idx) => {
              const nodeColor =
                idx === 1
                  ? 'var(--nhbh-accent)'
                  : idx === 2
                    ? 'var(--nhbh-primary-dark)'
                    : 'var(--nhbh-primary)';

              return (
                <FadeInUp key={milestone.period} delay={idx * 0.06} className="relative">
                  {/* Path Node Circle */}
                  <div
                    className="absolute -left-10 top-5 w-10 h-10 rounded-full border-4 border-white shadow-md flex items-center justify-center text-white font-extrabold text-xs"
                    style={{ background: nodeColor }}
                  >
                    0{idx + 1}
                  </div>

                  {/* Milestone Card */}
                  <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2.5">
                    <span
                      className="inline-block px-3 py-1 rounded-full text-[11px] font-extrabold text-white"
                      style={{ background: nodeColor }}
                    >
                      {milestone.period}
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900">{milestone.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{milestone.description}</p>
                  </div>
                </FadeInUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. FOUNDER & CHANCELLOR EXECUTIVE SPOTLIGHT */}
      <section className="py-8 sm:py-11 bg-white">
        <div className="nhbh-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Sticky Portrait Card on Desktop, Full-width Clean on Mobile */}
          <FadeInUp className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-50">
              <div className="bg-slate-100">
                <img
                  src={chairmanData.image}
                  alt={chairmanData.name}
                  className="w-full h-auto max-h-[460px] object-cover object-top block"
                />
              </div>
              <div
                className="p-6 text-white"
                style={{
                  background: 'linear-gradient(120deg, var(--nhbh-primary-dark), var(--nhbh-primary))',
                }}
              >
                <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/10 text-amber-300 mb-2">
                  Founder &amp; Chancellor
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold">{chairmanData.name}</h2>
                <p className="text-sm text-rose-300 font-bold mt-0.5">{chairmanData.role}</p>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  {chairmanData.organization}
                </p>
              </div>
            </div>
          </FadeInUp>

          {/* Editorial Bio + Quote + Credentials */}
          <FadeInUp delay={0.08} className="lg:col-span-7 space-y-6">
            <div>
              <span
                className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest"
                style={{ color: 'var(--nhbh-accent)' }}
              >
                <Award size={15} />
                Visionary Leadership
              </span>
              <h2
                className="text-2xl sm:text-4xl font-extrabold leading-tight mt-2"
                style={{ color: 'var(--nhbh-primary)' }}
              >
                {chairmanData.headline}
              </h2>
            </div>

            <blockquote className="p-5 sm:p-6 rounded-2xl bg-[#FDFBF7] border border-amber-200/70 border-l-4 border-l-[var(--nhbh-accent)] text-slate-800 italic text-sm sm:text-base flex gap-3 shadow-xs">
              <Quote size={22} className="shrink-0 text-[var(--nhbh-accent)] mt-0.5" />
              <span>{chairmanData.quote}</span>
            </blockquote>

            <div className="space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base">
              {chairmanData.bioParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {chairmanData.credentials.map((cred, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl border border-slate-200/90 bg-[var(--nhbh-surface)] hover:bg-white hover:shadow-md transition-all"
                >
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--nhbh-accent)]">
                    {cred.label}
                  </div>
                  <div className="text-sm font-bold text-slate-900 mt-1 leading-snug">
                    {cred.value}
                  </div>
                </div>
              ))}
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* 3. ACADEMIC EXCELLENCE & GLOBAL HONORS (RESPONSIVE TABS ON MOBILE + BENTO ON DESKTOP) */}
      <section className="py-8 sm:py-11 bg-[#FDFBF7] border-y border-slate-200/80">
        <div className="nhbh-container space-y-7">
          <FadeInUp className="text-center max-w-2xl mx-auto">
            <span
              className="text-xs font-extrabold uppercase tracking-widest"
              style={{ color: 'var(--nhbh-accent)' }}
            >
              Academic Excellence &amp; Global Honors
            </span>
            <h2
              className="text-2xl sm:text-4xl font-extrabold mt-2"
              style={{ color: 'var(--nhbh-primary)' }}
            >
              Distinguished Credentials &amp; Global Engagements
            </h2>
          </FadeInUp>

          {/* Mobile/Tablet Interactive Tabs */}
          <div className="lg:hidden space-y-5">
            <div className="flex flex-wrap justify-center gap-2">
              {HONORS_TABS.map((tab) => {
                const active = activeHonorTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveHonorTab(tab.id)}
                    className={`relative px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      active ? 'text-white' : 'bg-white text-slate-700 border border-slate-200'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="about-honor-pill"
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        className="absolute inset-0 rounded-full"
                        style={{ background: 'var(--nhbh-primary)' }}
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentTab.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
                    style={{ background: currentTab.accent }}
                  >
                    <currentTab.icon size={20} />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900">{currentTab.label}</h3>
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                  {currentTab.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 size={15} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Desktop 3-Column Bento Grid */}
          <div className="hidden lg:grid grid-cols-3 gap-6">
            {HONORS_TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <div
                  key={tab.id}
                  className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm hover:shadow-xl transition-shadow space-y-5"
                >
                  <div className="flex items-center gap-3.5 pb-4 border-b border-slate-100">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-sm shrink-0"
                      style={{ background: tab.accent }}
                    >
                      <Icon size={22} />
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
                      {tab.label}
                    </h3>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-700 font-medium">
                    {tab.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3B. COMMUNITY IMPACT & AWARDS */}
      <section className="py-8 sm:py-11 bg-white border-t border-slate-100">
        <div className="nhbh-container space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <FadeInUp className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-slate-100">
                <img
                  src={aboutHospitalData.communityImpact.image}
                  alt={aboutHospitalData.communityImpact.title}
                  className="w-full h-64 sm:h-80 object-cover"
                />
              </div>
            </FadeInUp>

            <FadeInUp delay={0.08} className="lg:col-span-6 space-y-5">
              <span
                className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest"
                style={{ color: 'var(--nhbh-accent)' }}
              >
                <Users size={15} />
                <span>Community Outreach</span>
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight">
                {aboutHospitalData.communityImpact.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {aboutHospitalData.communityImpact.description}
              </p>
              <ul className="space-y-2.5">
                {aboutHospitalData.communityImpact.initiatives.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-semibold text-slate-800">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </FadeInUp>
          </div>

          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span
                  className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest"
                  style={{ color: 'var(--nhbh-primary)' }}
                >
                  <Trophy size={15} />
                  <span>Recognized for Excellence</span>
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  Awards &amp; Accreditations
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {aboutHospitalData.awards.map((award, idx) => {
                const awardColors = ['#D97706', '#0D9488', '#384090'];
                const awardBgs = ['bg-amber-50/60 border-amber-200/70', 'bg-teal-50/60 border-teal-200/70', 'bg-indigo-50/60 border-indigo-200/70'];
                return (
                <div
                  key={award.title}
                  className={`rounded-2xl p-6 border hover:bg-white hover:shadow-md transition-all space-y-2 ${awardBgs[idx % awardBgs.length]}`}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white mb-3"
                    style={{ background: awardColors[idx % awardColors.length] }}
                  >
                    <Award size={20} />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 leading-snug">{award.title}</h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{award.body}</p>
                </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CLINICAL PILLARS & CTA */}
      <section className="py-8 sm:py-11" style={{ background: 'var(--nhbh-surface)' }}>
        <div className="nhbh-container space-y-7">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
              const pillarColors = ['#E83038', '#384090', '#0D9488'];
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm hover:shadow-lg transition-shadow space-y-3"
                >
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-white"
                    style={{ background: pillarColors[idx % pillarColors.length] }}
                  >
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div
            className="rounded-3xl p-7 sm:p-10 text-white flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl"
            style={{ background: 'linear-gradient(120deg, var(--nhbh-primary-dark), var(--nhbh-primary))' }}
          >
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold">
                Connect with NHBH Heart &amp; Brain Specialists
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                24×7 Emergency &amp; Stroke Desk • In-Person OPD &amp; Video Consultations Available
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={siteConfig.contact.emergencyTel}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold bg-white/10 border border-white/20 hover:bg-white/20"
              >
                <PhoneCall size={15} />
                <span>{siteConfig.contact.emergencyPhone}</span>
              </a>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-white shadow-md"
                style={{ background: 'var(--nhbh-accent)' }}
              >
                <span>Contact Us</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
