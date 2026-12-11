'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  FlaskConical,
  Search,
  Sparkles,
  Calendar,
  ShieldCheck,
  Clock,
  ChevronDown,
  ChevronUp,
  Home,
  X,
  Building2,
  Send,
} from 'lucide-react';
import { fetchPublicHealthPackages, submitPackageBooking } from '../../lib/publicApi';
import { EASE_FLUID } from '../motion/SmoothMotion';

const INITIAL_BOOKING_FORM = {
  patientName: '',
  phone: '',
  email: '',
  age: '',
  gender: 'Male',
  preferredDate: '',
  preferredSlot: 'Morning (07:00 AM – 10:00 AM)',
  collectionType: 'Hospital Visit',
  address: '',
  notes: '',
};

export default function HealthPackagesView() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState({});
  const [selectedPkg, setSelectedPkg] = useState(null);
  const [bookingForm, setBookingForm] = useState(INITIAL_BOOKING_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState('');

  useEffect(() => {
    let active = true;
    fetchPublicHealthPackages()
      .then((res) => {
        if (active && Array.isArray(res.packages)) {
          setPackages(res.packages);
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

  const categories = useMemo(() => {
    const cats = Array.from(new Set(packages.map((p) => p.category).filter(Boolean)));
    return ['All', ...cats];
  }, [packages]);

  const filtered = useMemo(() => {
    return packages.filter((pkg) => {
      const matchCat = activeCategory === 'All' || pkg.category === activeCategory;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        pkg.name.toLowerCase().includes(q) ||
        (pkg.badge || '').toLowerCase().includes(q) ||
        (pkg.category || '').toLowerCase().includes(q) ||
        (pkg.tests || []).some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [packages, activeCategory, query]);

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div style={{ background: 'var(--nhbh-surface)' }} className="min-h-screen">
      {/* Header Banner */}
      <section className="py-12 sm:py-16 text-white relative overflow-hidden bg-[#1E255E]">
        <img
          src="/images/banners/health-packages-banner.jpg"
          alt="Preventive Health Checkup & Diagnostics at NHBH Jaipur"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(15,23,42,0.78) 0%, rgba(15,23,42,0.45) 55%, rgba(15,23,42,0.12) 100%)',
          }}
        />
        <div className="nhbh-container relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/12 border border-white/20 text-[11px] font-extrabold uppercase tracking-widest text-amber-300">
              <FlaskConical size={13} />
              <span>Preventive Diagnostics &amp; Screening</span>
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Health Checkup Packages
            </h1>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              Curated preventive heart, diabetes, full-body, and organ-specific screening packages
              backed by NABL-standard diagnostics and same-day digital reporting.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold text-slate-200">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={15} className="text-emerald-400" />
                NABH &amp; NABL Standards
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={15} className="text-amber-300" />
                Same-Day Digital Reports
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Home size={15} className="text-rose-300" />
                Home Sample Collection Available
              </span>
            </div>
          </div>

          <div className="w-full lg:w-80">
            <div className="relative">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search package or test (e.g. HbA1c)..."
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white text-slate-900 text-sm placeholder:text-slate-400 shadow-lg focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar + Cards */}
      <section className="nhbh-container py-8 sm:py-11 space-y-7">
        {/* Category Filter Tabs */}
        {!loading && categories.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer border ${
                    active
                      ? 'text-white border-transparent shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-[var(--nhbh-primary)] hover:text-[var(--nhbh-primary)]'
                  }`}
                  style={active ? { background: 'var(--nhbh-primary)' } : undefined}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {/* Loading Shimmer */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 animate-pulse"
              >
                <div className="flex justify-between">
                  <div className="h-5 w-28 bg-slate-200 rounded-full" />
                  <div className="h-5 w-16 bg-slate-200 rounded-md" />
                </div>
                <div className="h-6 w-3/4 bg-slate-200 rounded" />
                <div className="h-8 w-32 bg-slate-200 rounded" />
                <div className="space-y-2 pt-2">
                  <div className="h-3.5 w-full bg-slate-100 rounded" />
                  <div className="h-3.5 w-5/6 bg-slate-100 rounded" />
                  <div className="h-3.5 w-4/6 bg-slate-100 rounded" />
                </div>
                <div className="h-10 w-full bg-slate-200 rounded-xl mt-4" />
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && filtered.length === 0 && (
          <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-2">
            <FlaskConical size={36} className="mx-auto text-slate-300" />
            <h3 className="text-lg font-extrabold text-slate-900">No Matching Health Packages</h3>
            <p className="text-sm text-slate-500">
              Try clearing your search or selecting a different category.
            </p>
          </div>
        )}

        {/* Package Cards */}
        {!loading && filtered.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
            {filtered.map((pkg, idx) => {
              const pkgKey = pkg._id || pkg.id;
              const tests = Array.isArray(pkg.tests) ? pkg.tests : [];
              const testsCount = pkg.testsCount || tests.length;
              const isExpanded = Boolean(expandedIds[pkgKey]);
              const visibleTests = isExpanded ? tests : tests.slice(0, 4);
              const hasMore = tests.length > 4;

              const categoryThemeMap = {
                'General Wellness': { bar: '#0D9488', pillBg: 'bg-teal-50 text-teal-700', softBg: 'bg-teal-50/40' },
                'Full Body Checkup': { bar: '#384090', pillBg: 'bg-indigo-50 text-indigo-700', softBg: 'bg-indigo-50/40' },
                'Diabetes Care': { bar: '#D97706', pillBg: 'bg-amber-50 text-amber-700', softBg: 'bg-amber-50/40' },
                'Heart Health': { bar: '#E11D48', pillBg: 'bg-rose-50 text-rose-700', softBg: 'bg-rose-50/40' },
                'Liver Care': { bar: '#059669', pillBg: 'bg-emerald-50 text-emerald-700', softBg: 'bg-emerald-50/40' },
                'Kidney Care': { bar: '#0284C7', pillBg: 'bg-sky-50 text-sky-700', softBg: 'bg-sky-50/40' },
                'Thyroid Care': { bar: '#7C3AED', pillBg: 'bg-violet-50 text-violet-700', softBg: 'bg-violet-50/40' },
                "Men's Health": { bar: '#4338CA', pillBg: 'bg-blue-50 text-blue-700', softBg: 'bg-blue-50/40' },
              };
              const catTheme = categoryThemeMap[pkg.category] || {
                bar: 'var(--nhbh-primary)',
                pillBg: 'bg-indigo-50 text-[var(--nhbh-primary)]',
                softBg: 'bg-[var(--nhbh-surface)]',
              };

              return (
                <motion.div
                  key={pkgKey}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25), ease: EASE_FLUID }}
                  className="bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    {/* Card Top Accent Strip */}
                    <div
                      className="h-1.5 w-full"
                      style={{ background: catTheme.bar }}
                    />

                    <div className="p-6 space-y-4">
                      {/* Badges Row */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${catTheme.pillBg}`}>
                            {pkg.category}
                          </span>
                          {pkg.isPopular && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-amber-50 text-amber-700">
                              <Sparkles size={11} /> Popular
                            </span>
                          )}
                        </div>
                        {pkg.discount && (
                          <span className="px-2.5 py-1 rounded-lg text-[11px] font-extrabold bg-emerald-50 text-emerald-700 shrink-0">
                            {pkg.discount}
                          </span>
                        )}
                      </div>

                      {/* Title & Tagline */}
                      <div>
                        <h2 className="text-xl font-extrabold text-slate-900 leading-snug">
                          {pkg.name}
                        </h2>
                        {pkg.badge && (
                          <p className="text-xs font-medium text-slate-500 mt-1">{pkg.badge}</p>
                        )}
                      </div>

                      {/* Price Block */}
                      <div className={`flex items-center justify-between py-3 px-4 rounded-2xl border border-slate-100 ${catTheme.softBg}`}>
                        <div className="flex items-baseline gap-2.5">
                          <span
                            className="text-2xl font-extrabold"
                            style={{ color: 'var(--nhbh-primary)' }}
                          >
                            {pkg.price}
                          </span>
                          {pkg.originalPrice && (
                            <span className="text-xs font-semibold text-slate-400 line-through">
                              {pkg.originalPrice}
                            </span>
                          )}
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-extrabold text-slate-700">
                          <FlaskConical size={13} className="text-[var(--nhbh-accent)]" />
                          {testsCount} Tests
                        </span>
                      </div>

                      {/* Included Tests List */}
                      <div className="space-y-2">
                        <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                          Parameters &amp; Tests Included
                        </div>
                        <ul className="space-y-1.5">
                          {visibleTests.map((test) => (
                            <li
                              key={test}
                              className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700 font-medium"
                            >
                              <CheckCircle2
                                size={14}
                                className="text-emerald-600 shrink-0 mt-0.5"
                              />
                              <span>{test}</span>
                            </li>
                          ))}
                        </ul>

                        {hasMore && (
                          <button
                            type="button"
                            onClick={() => toggleExpand(pkgKey)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 hover:border-slate-300 transition-colors cursor-pointer mt-1"
                          >
                            {isExpanded ? (
                              <>
                                <span>Show Less</span>
                                <ChevronUp size={14} />
                              </>
                            ) : (
                              <>
                                <span>+{tests.length - 4} More Tests</span>
                                <ChevronDown size={14} />
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer CTA */}
                  <div className="px-6 pb-6 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPkg(pkg);
                        setBookingForm(INITIAL_BOOKING_FORM);
                        setBookingError('');
                        setBookingSuccess('');
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-white bg-[var(--nhbh-accent)] hover:bg-[var(--nhbh-accent-dark)] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                    >
                      <Calendar size={15} />
                      <span>Book Health Package</span>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>

      {/* DEDICATED HEALTH PACKAGE BOOKING MODAL */}
      <AnimatePresence>
        {selectedPkg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setSelectedPkg(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
            >
              {/* Modal Header */}
              <div
                className="px-6 py-5 text-white flex items-start justify-between gap-4 sticky top-0 z-10"
                style={{ background: 'var(--nhbh-primary-dark)' }}
              >
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white/15 text-amber-300 mb-1">
                    {selectedPkg.category} • {selectedPkg.testsCount || (selectedPkg.tests || []).length} Tests
                  </span>
                  <h2 className="text-xl font-extrabold leading-snug">{selectedPkg.name}</h2>
                  <p className="text-xs text-slate-200 mt-0.5">
                    Offer Price: <strong className="text-white">{selectedPkg.price}</strong>
                    {selectedPkg.originalPrice ? ` (MRP ${selectedPkg.originalPrice})` : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPkg(null)}
                  className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white cursor-pointer shrink-0"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6">
                {bookingSuccess ? (
                  <div className="py-8 px-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2.5">
                    <CheckCircle2 size={44} className="mx-auto text-emerald-600" />
                    <h3 className="text-lg font-extrabold text-slate-900">Booking Confirmed!</h3>
                    <p className="text-sm text-slate-600">{bookingSuccess}</p>
                    <button
                      type="button"
                      onClick={() => setSelectedPkg(null)}
                      className="mt-2 px-5 py-2 rounded-xl text-xs font-bold text-white cursor-pointer"
                      style={{ background: 'var(--nhbh-primary)' }}
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setSubmitting(true);
                      setBookingError('');
                      try {
                        const res = await submitPackageBooking({
                          packageId: selectedPkg.id || selectedPkg._id,
                          packageName: selectedPkg.name,
                          packagePrice: selectedPkg.price,
                          ...bookingForm,
                        });
                        setBookingSuccess(
                          res.message || 'Health package booked successfully! Our team will contact you soon.'
                        );
                      } catch (err) {
                        setBookingError(err.message || 'Could not complete booking');
                      } finally {
                        setSubmitting(false);
                      }
                    }}
                    className="space-y-4"
                  >
                    {bookingError && (
                      <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700">
                        {bookingError}
                      </div>
                    )}

                    {/* Collection Mode Toggle */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Sample Collection Mode
                      </label>
                      <div className="grid grid-cols-2 gap-2.5">
                        {[
                          { label: 'Hospital Visit', icon: Building2 },
                          { label: 'Home Sample Collection', icon: Home },
                        ].map((mode) => {
                          const Icon = mode.icon;
                          const active = bookingForm.collectionType === mode.label;
                          return (
                            <button
                              key={mode.label}
                              type="button"
                              onClick={() =>
                                setBookingForm({ ...bookingForm, collectionType: mode.label })
                              }
                              className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                                active
                                  ? 'text-white border-transparent shadow-sm'
                                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                              }`}
                              style={active ? { background: 'var(--nhbh-primary)' } : undefined}
                            >
                              <Icon size={14} />
                              <span>{mode.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <input
                        type="text"
                        required
                        placeholder="Patient Full Name *"
                        value={bookingForm.patientName}
                        onChange={(e) =>
                          setBookingForm({ ...bookingForm, patientName: e.target.value })
                        }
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
                        value={bookingForm.phone}
                        onChange={(e) =>
                          setBookingForm({
                            ...bookingForm,
                            phone: e.target.value.replace(/\D/g, '').slice(0, 10),
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[var(--nhbh-primary)]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="email"
                        placeholder="Email (Optional)"
                        value={bookingForm.email}
                        onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[var(--nhbh-primary)]"
                      />
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={2}
                        pattern="[0-9]{1,2}"
                        placeholder="Age (Years)"
                        value={bookingForm.age}
                        onChange={(e) =>
                          setBookingForm({
                            ...bookingForm,
                            age: e.target.value.replace(/\D/g, '').slice(0, 2),
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[var(--nhbh-primary)]"
                      />
                      <select
                        value={bookingForm.gender}
                        onChange={(e) => setBookingForm({ ...bookingForm, gender: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[var(--nhbh-primary)]"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 mb-1">
                          Preferred Date *
                        </label>
                        <input
                          type="date"
                          required
                          value={bookingForm.preferredDate}
                          onChange={(e) =>
                            setBookingForm({ ...bookingForm, preferredDate: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[var(--nhbh-primary)]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 mb-1">
                          Preferred Time Slot
                        </label>
                        <select
                          value={bookingForm.preferredSlot}
                          onChange={(e) =>
                            setBookingForm({ ...bookingForm, preferredSlot: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[var(--nhbh-primary)]"
                        >
                          <option value="Morning (07:00 AM – 10:00 AM)">
                            Morning Fasting (7 AM – 10 AM)
                          </option>
                          <option value="Midday (10:00 AM – 01:00 PM)">
                            Midday (10 AM – 1 PM)
                          </option>
                          <option value="Afternoon (01:00 PM – 04:00 PM)">
                            Afternoon (1 PM – 4 PM)
                          </option>
                        </select>
                      </div>
                    </div>

                    {bookingForm.collectionType === 'Home Sample Collection' && (
                      <textarea
                        rows={2}
                        required
                        placeholder="Full Home Address for Sample Collection (Jaipur) *"
                        value={bookingForm.address}
                        onChange={(e) => setBookingForm({ ...bookingForm, address: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[var(--nhbh-primary)]"
                      />
                    )}

                    <textarea
                      rows={2}
                      placeholder="Any medical notes or fasting preference (Optional)..."
                      value={bookingForm.notes}
                      onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[var(--nhbh-primary)]"
                    />

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white bg-[var(--nhbh-accent)] hover:bg-[var(--nhbh-accent-dark)] shadow-md disabled:opacity-60 cursor-pointer transition-all"
                    >
                      <Send size={15} />
                      <span>
                        {submitting
                          ? 'Confirming Booking...'
                          : `Confirm Package Booking (${selectedPkg.price})`}
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
