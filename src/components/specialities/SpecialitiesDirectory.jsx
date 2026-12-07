'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, HeartPulse, Brain, Microscope, Activity, Stethoscope, ArrowRight } from 'lucide-react';
import { specialitiesData } from '../../data/hospitalData';
import { EASE_FLUID } from '../motion/SmoothMotion';
import { fetchPublicSpecialities } from '../../lib/publicApi';

function getIcon(id) {
  if (id.includes('cardio') || id.includes('ctvs')) return HeartPulse;
  if (id.includes('neuro')) return Brain;
  if (id.includes('radiology')) return Microscope;
  if (id.includes('critical')) return Activity;
  return Stethoscope;
}

export default function SpecialitiesDirectory() {
  const [specialities, setSpecialities] = useState(specialitiesData);
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    fetchPublicSpecialities()
      .then((res) => {
        if (res?.specialities?.length) setSpecialities(res.specialities);
      })
      .catch(() => {});
  }, []);

  const categories = ['All', 'Heart Centre', 'Brain Centre', 'Diagnostics & Intervention', 'Emergency & ICU'];

  const filtered = specialities.filter((s) => {
    const matchCat = category === 'All' || s.category === category;
    const matchQuery =
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.shortDesc.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <div className="nhbh-container py-12 sm:py-16">
      {/* Filter + Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  active
                    ? 'text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="spec-dir-pill"
                    transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                    className="absolute inset-0 rounded-full shadow-sm"
                    style={{ background: 'var(--nhbh-primary)' }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search speciality or procedure..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[var(--nhbh-primary)] transition-colors"
          />
        </div>
      </div>

      {/* Cards */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200">
          <p className="text-slate-600 font-semibold">No specialities match your search.</p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setQuery('');
            }}
            className="mt-3 px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer"
            style={{ background: 'var(--nhbh-primary)' }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((spec) => {
              const Icon = getIcon(spec.id);
              return (
                <motion.div
                  key={spec.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 8 }}
                  transition={{ duration: 0.35, ease: EASE_FLUID }}
                  whileHover={{ y: -4, transition: { duration: 0.22 } }}
                >
                  <Link
                    href={`/specialities/${spec.id}`}
                    className="group h-full bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center text-white group-hover:scale-105 transition-transform"
                          style={{ background: 'var(--nhbh-primary)' }}
                        >
                          <Icon size={24} />
                        </div>
                        <span className="text-xs font-bold px-3 py-1 rounded-full bg-rose-50 text-[var(--nhbh-accent)]">
                          {spec.category}
                        </span>
                      </div>
                      <h2 className="text-xl font-extrabold text-slate-900 group-hover:text-[var(--nhbh-primary)] transition-colors mb-2">
                        {spec.name}
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed mb-4">{spec.shortDesc}</p>
                      <ul className="space-y-1.5 mb-5">
                        {spec.procedures.slice(0, 3).map((proc) => (
                          <li key={proc} className="text-xs text-slate-600 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--nhbh-accent)] mt-1.5 shrink-0" />
                            <span>{proc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
                      <span className="text-slate-500">
                        {spec.doctorsCount} Specialists • {spec.bedsCount} Beds
                      </span>
                      <span
                        className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                        style={{ color: 'var(--nhbh-accent)' }}
                      >
                        View Department <ArrowRight size={14} />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
