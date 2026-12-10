'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Clock, ArrowRight, MessageCircle } from 'lucide-react';
import { EASE_FLUID } from '../motion/SmoothMotion';
import { fetchPublicDoctors } from '../../lib/publicApi';
import { CardGridShimmer } from '../ui/ShimmerSkeletons';

export default function DoctorsDirectory() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  useEffect(() => {
    fetchPublicDoctors()
      .then((docRes) => {
        setDoctors(docRes?.doctors || []);
      })
      .catch(() => {
        setDoctors([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = doctors.filter((doc) => {
    const q = query.toLowerCase();
    return (
      doc.name.toLowerCase().includes(q) ||
      (doc.department || '').toLowerCase().includes(q) ||
      (doc.subSpecialty || '').toLowerCase().includes(q) ||
      (doc.qualification || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="nhbh-container py-10 sm:py-14 space-y-8">
      {/* Clean Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-sm font-bold text-slate-600">
          {loading
            ? 'Loading specialists...'
            : `Showing ${filtered.length} ${filtered.length === 1 ? 'Specialist' : 'Specialists'}`}
        </p>
        <div className="relative w-full sm:w-80">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search doctor, department or degree..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[var(--nhbh-primary)] transition-colors"
          />
        </div>
      </div>

      {loading ? (
        <CardGridShimmer count={8} cols="lg:grid-cols-4" aspect="aspect-[4/3]" />
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200">
          <p className="text-slate-600 font-semibold">
            {doctors.length === 0
              ? 'No specialists available at the moment.'
              : 'No specialists found matching your search.'}
          </p>
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-3 px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer"
              style={{ background: 'var(--nhbh-primary)' }}
            >
              Show All Specialists
            </button>
          )}
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((doc) => (
              <motion.div
                key={doc.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.35, ease: EASE_FLUID }}
                className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <Link
                    href={`/doctors/${doc.id}`}
                    className="block relative aspect-[4/3] bg-slate-100 overflow-hidden"
                  >
                    {doc.image ? (
                      <img
                        src={doc.image}
                        alt={doc.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div
                        className="w-full h-full flex items-center justify-center text-white text-3xl font-extrabold"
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
                    <span className="absolute top-3 right-3 bg-[#172A34]/90 text-amber-300 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider backdrop-blur-sm shadow-xs">
                      {doc.experience ? doc.experience : doc.department}
                    </span>
                  </Link>

                  <div className="p-4 sm:p-5 space-y-2">
                    <Link href={`/doctors/${doc.id}`} className="block">
                      <h2
                        className="text-base font-extrabold leading-snug group-hover:underline"
                        style={{ color: 'var(--nhbh-accent)' }}
                      >
                        {doc.name}
                      </h2>
                    </Link>
                    <p className="text-xs font-medium text-slate-600 line-clamp-1">
                      {doc.qualification || doc.designation}
                    </p>
                    <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200/80 text-[11px] font-semibold text-slate-600">
                      <Clock size={12} className="text-slate-400 shrink-0" />
                      <span className="truncate">{doc.timing || 'Mon – Sat: 9:00 AM – 4:00 PM'}</span>
                    </div>
                  </div>
                </div>

                <div className="px-4 sm:px-5 pb-4 sm:pb-5 grid grid-cols-2 gap-2">
                  <Link
                    href={`/doctors/${doc.id}`}
                    className="inline-flex items-center justify-center gap-1 py-2 px-3 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
                  >
                    <span>Profile</span>
                    <ArrowRight size={12} />
                  </Link>
                  <Link
                    href="/book-appointment"
                    className="inline-flex items-center justify-center gap-1 py-2 px-3 rounded-xl text-xs font-bold text-white hover:opacity-95 transition-opacity"
                    style={{ background: 'var(--nhbh-accent)' }}
                  >
                    <MessageCircle size={12} />
                    <span>Consult</span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
