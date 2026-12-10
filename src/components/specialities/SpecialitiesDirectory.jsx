'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight, MessageCircle } from 'lucide-react';
import { EASE_FLUID } from '../motion/SmoothMotion';
import { fetchPublicSpecialities } from '../../lib/publicApi';
import { getWhatsAppUrl } from '../../config/siteConfig';
import { CardGridShimmer } from '../ui/ShimmerSkeletons';

export default function SpecialitiesDirectory() {
  const [specialities, setSpecialities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    fetchPublicSpecialities()
      .then((res) => {
        setSpecialities(res?.specialities || []);
      })
      .catch(() => {
        setSpecialities([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const categories = [
    'All',
    'Heart Centre',
    'Brain Centre',
    'Super Specialities',
    'Diagnostics & Intervention',
    'Emergency & ICU',
  ];

  const filtered = specialities.filter((s) => {
    const matchCat = category === 'All' || s.category === category;
    const matchQuery =
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      (s.shortDesc || '').toLowerCase().includes(query.toLowerCase()) ||
      (s.badge || '').toLowerCase().includes(query.toLowerCase());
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
            placeholder="Search department or procedure..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[var(--nhbh-primary)] transition-colors"
          />
        </div>
      </div>

      {/* Cards matching DBST Hospital Design */}
      {loading ? (
        <CardGridShimmer count={6} cols="lg:grid-cols-3" aspect="aspect-[16/10]" />
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200">
          <p className="text-slate-600 font-semibold">No departments match your search.</p>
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
            {filtered.map((spec) => (
              <motion.div
                key={spec.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.35, ease: EASE_FLUID }}
                className="bg-white rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 border border-slate-200/90 flex flex-col justify-between group"
              >
                <div>
                  <Link
                    href={`/specialities/${spec.id}`}
                    className="block relative aspect-[16/10] bg-slate-100 overflow-hidden cursor-pointer"
                  >
                    <img
                      src={spec.image || '/images/hero-poster.png'}
                      alt={spec.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {spec.badge && (
                      <span className="absolute top-3 left-3 bg-[#0F2942]/90 text-amber-300 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider backdrop-blur-sm">
                        {spec.badge}
                      </span>
                    )}
                    <span className="absolute top-3 right-3 bg-white/95 text-[var(--nhbh-accent)] text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
                      {spec.tag || 'Clinical'}
                    </span>
                  </Link>

                  <div className="p-6">
                    <Link href={`/specialities/${spec.id}`}>
                      <h2 className="text-lg font-extrabold text-[var(--nhbh-primary)] mb-2 group-hover:text-[var(--nhbh-accent)] transition-colors leading-snug">
                        {spec.name}
                      </h2>
                    </Link>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-3">
                      {spec.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <Link
                    href={`/specialities/${spec.id}`}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-[var(--nhbh-primary)] group-hover:text-[var(--nhbh-accent)] transition-colors"
                  >
                    <span>View Details</span>
                    <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                  </Link>

                  <a
                    href={getWhatsAppUrl(`Hello NHBH, I would like to consult the ${spec.name} department.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold bg-slate-100 hover:bg-[var(--nhbh-primary)] text-[var(--nhbh-primary)] hover:text-white transition-colors"
                  >
                    <MessageCircle size={12} />
                    <span>Consult</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
