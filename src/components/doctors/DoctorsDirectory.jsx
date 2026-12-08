'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Calendar, Clock } from 'lucide-react';
import { doctorsData, specialitiesData } from '../../data/hospitalData';
import { EASE_FLUID } from '../motion/SmoothMotion';
import { fetchPublicDoctors, fetchPublicSpecialities } from '../../lib/publicApi';

export default function DoctorsDirectory() {
  const [doctors, setDoctors] = useState(doctorsData);
  const [specialities, setSpecialities] = useState(specialitiesData);
  const [selectedDept, setSelectedDept] = useState('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    Promise.all([fetchPublicDoctors(), fetchPublicSpecialities()])
      .then(([docRes, specRes]) => {
        if (docRes?.doctors?.length) setDoctors(docRes.doctors);
        if (specRes?.specialities?.length) setSpecialities(specRes.specialities);
      })
      .catch(() => {});
  }, []);

  const filtered = doctors.filter((doc) => {
    const matchDept = selectedDept === 'all' || doc.specialityId === selectedDept;
    const matchQuery =
      doc.name.toLowerCase().includes(query.toLowerCase()) ||
      doc.department.toLowerCase().includes(query.toLowerCase()) ||
      doc.expertise.some((e) => e.toLowerCase().includes(query.toLowerCase()));
    return matchDept && matchQuery;
  });

  return (
    <div className="nhbh-container py-12 sm:py-16">
      <div className="flex flex-col md:flex-row gap-4 justify-between mb-10">
        <select
          value={selectedDept}
          onChange={(e) => setSelectedDept(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 bg-white focus:outline-none focus:border-[var(--nhbh-primary)] transition-colors"
        >
          <option value="all">All Heart &amp; Brain Departments</option>
          {specialities.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        <div className="relative w-full md:w-80">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search doctor or procedure..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[var(--nhbh-primary)] transition-colors"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200">
          <p className="text-slate-600 font-semibold">No specialists found matching your filter.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedDept('all');
              setQuery('');
            }}
            className="mt-3 px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer"
            style={{ background: 'var(--nhbh-primary)' }}
          >
            Show All Specialists
          </button>
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((doc) => (
              <motion.div
                key={doc.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.35, ease: EASE_FLUID }}
                whileHover={{ y: -4, transition: { duration: 0.22 } }}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-50 text-[var(--nhbh-primary)]">
                      {doc.department}
                    </span>
                    <span className="text-xs font-extrabold text-[var(--nhbh-accent)]">
                      {doc.experience}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    {doc.image ? (
                      <img
                        src={doc.image}
                        alt={doc.name}
                        loading="lazy"
                        decoding="async"
                        className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl object-cover object-top border border-slate-200 shadow-sm shrink-0"
                      />
                    ) : (
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center text-white text-xs font-extrabold shadow-sm shrink-0"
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
                    <div>
                      <Link href={`/doctors/${doc.id}`} className="group/doc">
                        <h2 className="text-xl font-extrabold text-slate-900 group-hover/doc:text-[var(--nhbh-primary)] transition-colors">
                          {doc.name}
                        </h2>
                      </Link>
                      <p className="text-xs font-bold text-slate-600 mt-0.5">{doc.designation}</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 mt-2">{doc.qualification}</p>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {doc.expertise.map((exp) => (
                      <span
                        key={exp}
                        className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-slate-700"
                      >
                        {exp}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                    <Clock size={13} />
                    {doc.timing}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      href={`/doctors/${doc.id}`}
                      className="px-3 py-2 rounded-lg text-xs font-bold border border-slate-200 text-[var(--nhbh-primary)] hover:bg-slate-50 transition-colors"
                    >
                      View Profile
                    </Link>
                    <Link
                      href="/book-appointment"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold text-white hover:opacity-95 transition-opacity"
                      style={{ background: 'var(--nhbh-accent)' }}
                    >
                      <Calendar size={13} />
                      <span>Book</span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
