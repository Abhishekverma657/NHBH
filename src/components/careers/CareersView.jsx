'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  Search,
  GraduationCap,
  Clock,
  MapPin,
  ArrowRight,
  X,
  CheckCircle2,
  Send,
  Sparkles,
} from 'lucide-react';
import { fetchPublicVacancies, submitJobApplication } from '../../lib/publicApi';
import { EASE_FLUID } from '../motion/SmoothMotion';

const ROLE_CATEGORIES = [
  'All Open Roles',
  'Doctors & Specialists',
  'Nursing Staff',
  'Paramedical & Diagnostics',
  'Hospital Administration',
];

const INITIAL_APP = {
  applicantName: '',
  phone: '',
  email: '',
  qualification: '',
  experience: '',
  currentCity: '',
  resumeUrl: '',
  coverNote: '',
};

export default function CareersView() {
  const [vacancies, setVacancies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All Open Roles');
  const [query, setQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState(null);
  const [appForm, setAppForm] = useState(INITIAL_APP);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState('');

  useEffect(() => {
    let active = true;
    fetchPublicVacancies()
      .then((res) => {
        if (active && Array.isArray(res.vacancies)) {
          setVacancies(res.vacancies);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    return vacancies.filter((v) => {
      const matchCat =
        activeCategory === 'All Open Roles' || v.category === activeCategory;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        v.title.toLowerCase().includes(q) ||
        (v.department || '').toLowerCase().includes(q) ||
        (v.eligibility || '').toLowerCase().includes(q) ||
        (v.summary || '').toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [vacancies, activeCategory, query]);

  const openRoleModal = (role) => {
    setSelectedRole(role);
    setAppForm(INITIAL_APP);
    setSubmitError('');
    setSubmittedMsg('');
  };

  const handleApply = async (e) => {
    e.preventDefault();
    if (!selectedRole) return;
    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await submitJobApplication({
        vacancyId: selectedRole.id || selectedRole._id,
        vacancyTitle: selectedRole.title,
        department: selectedRole.department,
        ...appForm,
      });
      setSubmittedMsg(res.message || 'Application submitted successfully!');
      setAppForm(INITIAL_APP);
    } catch (err) {
      setSubmitError(err.message || 'Could not submit application');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ background: 'var(--nhbh-surface)' }} className="min-h-screen">
      {/* Header Banner */}
      <section
        className="py-10 sm:py-14 border-b border-slate-200/80"
        style={{
          background: 'linear-gradient(135deg, #EEF2FF 0%, #F0FDFA 50%, #FFF1F2 100%)',
        }}
      >
        <div className="nhbh-container text-center max-w-4xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-xs font-extrabold text-[var(--nhbh-primary)]">
            <Sparkles size={13} className="text-[var(--nhbh-accent)]" />
            <span>Shape the Future of Cardiac &amp; Neuro Healthcare</span>
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Build Your Career at NIMS Heart &amp; Brain Hospital, Jaipur
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Join Rajasthan&apos;s dedicated Heart &amp; Brain super-speciality hospital in Raja Park, Jaipur.
            Work alongside renowned clinicians, Bi-Plane Cath Labs, Neuro-ICU teams, and NABH-accredited care systems.
          </p>

          {/* Search + Category Pills */}
          <div className="pt-4 flex flex-col lg:flex-row items-center justify-center gap-3">
            <div className="relative w-full lg:w-80 shrink-0">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search job title, qualification, or department..."
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[var(--nhbh-primary)]"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-1 no-scrollbar">
              {ROLE_CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap border transition-all cursor-pointer ${
                      active
                        ? 'text-white border-transparent shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-[var(--nhbh-primary)] hover:text-[var(--nhbh-primary)]'
                    }`}
                    style={active ? { background: 'var(--nhbh-primary-dark)' } : undefined}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Openings Grid */}
      <section className="nhbh-container py-8 sm:py-11 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Current Openings ({loading ? '...' : `${filtered.length} ${filtered.length === 1 ? 'Position' : 'Positions'}`})
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Verified active positions at NHBH Campus, Raja Park, Jaipur • Click any role to view details &amp; apply
            </p>
          </div>
        </div>

        {/* Loading Shimmer */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 animate-pulse"
              >
                <div className="flex justify-between">
                  <div className="h-5 w-32 bg-slate-200 rounded-full" />
                  <div className="h-5 w-16 bg-slate-200 rounded-full" />
                </div>
                <div className="h-6 w-3/4 bg-slate-200 rounded" />
                <div className="h-12 w-full bg-slate-100 rounded-xl" />
                <div className="h-24 w-full bg-slate-100 rounded-2xl" />
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && filtered.length === 0 && (
          <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-2">
            <Briefcase size={36} className="mx-auto text-slate-300" />
            <h3 className="text-lg font-extrabold text-slate-900">No Matching Openings Found</h3>
            <p className="text-sm text-slate-500">
              Try searching with a different keyword or select &ldquo;All Open Roles&rdquo;.
            </p>
          </div>
        )}

        {/* Role Cards */}
        {!loading && filtered.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
            {filtered.map((role, idx) => {
              const roleThemeMap = {
                'Doctors & Specialists': { bar: '#384090', badge: 'bg-indigo-50 text-indigo-700' },
                'Nursing Staff': { bar: '#0D9488', badge: 'bg-teal-50 text-teal-700' },
                'Paramedical & Diagnostics': { bar: '#0284C7', badge: 'bg-sky-50 text-sky-700' },
                'Hospital Administration': { bar: '#D97706', badge: 'bg-amber-50 text-amber-700' },
              };
              const roleTheme = roleThemeMap[role.category] || {
                bar: 'var(--nhbh-primary)',
                badge: 'bg-indigo-50 text-[var(--nhbh-primary)]',
              };
              return (
              <motion.div
                key={role._id || role.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.24), ease: EASE_FLUID }}
                onClick={() => openRoleModal(role)}
                className="bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 overflow-hidden cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="h-1.5 w-full" style={{ background: roleTheme.bar }} />
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${roleTheme.badge}`}>
                        {role.department}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        {role.type || 'Full-time'}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
                        {role.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                        {role.summary}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-[var(--nhbh-surface)] border border-slate-100 p-4 space-y-2 text-xs text-slate-700">
                      <div className="flex items-start gap-2">
                        <GraduationCap size={14} className="text-[var(--nhbh-primary)] shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-slate-900">Eligibility:</strong> {role.eligibility}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock size={14} className="text-[var(--nhbh-accent)] shrink-0" />
                        <span>
                          <strong className="text-slate-900">Experience:</strong> {role.experience}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={14} className="text-emerald-600 shrink-0" />
                        <span>{role.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openRoleModal(role);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white bg-[var(--nhbh-accent)] hover:bg-[var(--nhbh-accent-dark)] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                  >
                    <span>View Details &amp; Apply</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </motion.div>
              );
            })}
          </div>
        )}
      </section>

      {/* JOB DETAILS + APPLICATION FORM MODAL */}
      <AnimatePresence>
        {selectedRole && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setSelectedRole(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
            >
              {/* Modal Header */}
              <div
                className="px-6 py-5 text-white flex items-start justify-between gap-4 sticky top-0 z-10"
                style={{ background: 'var(--nhbh-primary-dark)' }}
              >
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white/15 text-amber-300 mb-1.5">
                    {selectedRole.department} • {selectedRole.type || 'Full-time'}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold leading-snug">
                    {selectedRole.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedRole(null)}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Role Overview */}
                <div className="space-y-3">
                  <p className="text-sm text-slate-700 leading-relaxed">{selectedRole.summary}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="font-bold text-slate-400 uppercase text-[10px]">Eligibility</div>
                      <div className="font-bold text-slate-800 mt-0.5">{selectedRole.eligibility}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="font-bold text-slate-400 uppercase text-[10px]">Experience</div>
                      <div className="font-bold text-slate-800 mt-0.5">{selectedRole.experience}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="font-bold text-slate-400 uppercase text-[10px]">Location</div>
                      <div className="font-bold text-slate-800 mt-0.5">{selectedRole.location}</div>
                    </div>
                  </div>

                  {Array.isArray(selectedRole.responsibilities) && selectedRole.responsibilities.length > 0 && (
                    <div className="space-y-2 pt-1">
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                        Key Responsibilities
                      </h4>
                      <ul className="space-y-1.5">
                        {selectedRole.responsibilities.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                            <CheckCircle2 size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Application Form */}
                <div className="border-t border-slate-200 pt-5">
                  <h3 className="text-lg font-extrabold text-slate-900 mb-1">Apply for This Position</h3>
                  <p className="text-xs text-slate-500 mb-4">
                    Fill in your details below. Your application will go directly to the NHBH HR team.
                  </p>

                  {submittedMsg ? (
                    <div className="py-8 px-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                      <CheckCircle2 size={40} className="mx-auto text-emerald-600" />
                      <h4 className="text-base font-extrabold text-slate-900">Application Received!</h4>
                      <p className="text-xs sm:text-sm text-slate-600">{submittedMsg}</p>
                    </div>
                  ) : (
                    <form onSubmit={handleApply} className="space-y-3.5">
                      {submitError && (
                        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700">
                          {submitError}
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <input
                          type="text"
                          required
                          placeholder="Full Name *"
                          value={appForm.applicantName}
                          onChange={(e) => setAppForm({ ...appForm, applicantName: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[var(--nhbh-primary)]"
                        />
                        <input
                          type="tel"
                          inputMode="numeric"
                          required
                          minLength={10}
                          maxLength={10}
                          pattern="[0-9]{10}"
                          placeholder="10-Digit Mobile Number *"
                          value={appForm.phone}
                          onChange={(e) =>
                            setAppForm({
                              ...appForm,
                              phone: e.target.value.replace(/\D/g, '').slice(0, 10),
                            })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[var(--nhbh-primary)]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <input
                          type="email"
                          required
                          placeholder="Email Address *"
                          value={appForm.email}
                          onChange={(e) => setAppForm({ ...appForm, email: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[var(--nhbh-primary)]"
                        />
                        <input
                          type="text"
                          required
                          placeholder="Highest Qualification *"
                          value={appForm.qualification}
                          onChange={(e) => setAppForm({ ...appForm, qualification: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[var(--nhbh-primary)]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <input
                          type="text"
                          placeholder="Total Experience (e.g. 2 Years)"
                          value={appForm.experience}
                          onChange={(e) => setAppForm({ ...appForm, experience: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[var(--nhbh-primary)]"
                        />
                        <input
                          type="text"
                          placeholder="Current City (e.g. Jaipur)"
                          value={appForm.currentCity}
                          onChange={(e) => setAppForm({ ...appForm, currentCity: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[var(--nhbh-primary)]"
                        />
                      </div>

                      <input
                        type="url"
                        placeholder="Resume / CV Link (Google Drive / LinkedIn - Optional)"
                        value={appForm.resumeUrl}
                        onChange={(e) => setAppForm({ ...appForm, resumeUrl: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[var(--nhbh-primary)]"
                      />

                      <textarea
                        rows={3}
                        placeholder="Brief note about your clinical / hospital experience..."
                        value={appForm.coverNote}
                        onChange={(e) => setAppForm({ ...appForm, coverNote: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[var(--nhbh-primary)]"
                      />

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white shadow-md hover:opacity-95 disabled:opacity-60 cursor-pointer"
                        style={{ background: 'var(--nhbh-accent)' }}
                      >
                        <Send size={15} />
                        <span>{submitting ? 'Submitting Application...' : 'Submit Application'}</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
