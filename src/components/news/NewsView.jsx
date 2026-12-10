'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ArrowRight, Sparkles, Clock, User } from 'lucide-react';
import { EASE_FLUID } from '../motion/SmoothMotion';
import { fetchPublicNews } from '../../lib/publicApi';
import { CardGridShimmer } from '../ui/ShimmerSkeletons';

const CATEGORIES = ['All', 'Hospital Milestones', 'Medical Updates', 'Health Camps', 'Press Release'];

export default function NewsView() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');

  useEffect(() => {
    fetchPublicNews()
      .then((res) => {
        setNews(res?.news || []);
      })
      .catch(() => {
        setNews([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered =
    category === 'All' ? news : news.filter((n) => n.category === category);

  const featured = filtered.find((n) => n.isFeatured) || filtered[0] || null;
  const rest = featured ? filtered.filter((n) => n.id !== featured.id) : [];

  return (
    <div className="nhbh-container py-14 sm:py-20 space-y-12">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  active ? 'text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="news-cat-pill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-full"
                    style={{ background: 'var(--nhbh-primary)' }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
        <span className="text-xs font-bold text-slate-500">
          {loading ? 'Loading...' : `${filtered.length} ${filtered.length === 1 ? 'Article' : 'Articles'}`}
        </span>
      </div>

      {loading ? (
        <CardGridShimmer count={3} cols="lg:grid-cols-3" aspect="aspect-[16/10]" />
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200 text-sm font-semibold text-slate-600">
          No news articles published yet.
        </div>
      ) : null}

      {/* Featured Lead Story (Full Link — No Popup) */}
      {featured && (
        <motion.article
          key={featured.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_FLUID }}
          className="group grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-lg hover:shadow-2xl transition-all"
        >
          <Link
            href={`/news/${featured.id}`}
            className="lg:col-span-6 h-64 sm:h-80 lg:h-auto min-h-[320px] bg-slate-100 relative overflow-hidden block"
          >
            <img
              src={featured.image || '/images/hero-poster.png'}
              alt={featured.title}
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
            />
            <span
              className="absolute top-5 left-5 inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-full text-white shadow-md"
              style={{ background: 'var(--nhbh-accent)' }}
            >
              <Sparkles size={12} />
              Featured Update
            </span>
          </Link>

          <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
                <span className="px-3 py-1 rounded-full bg-indigo-50 text-[var(--nhbh-primary)]">
                  {featured.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-500">
                  <Calendar size={13} />
                  {featured.date}
                </span>
                {featured.readTime && (
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <Clock size={12} />
                    {featured.readTime}
                  </span>
                )}
              </div>

              <Link href={`/news/${featured.id}`} className="block">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 group-hover:text-[var(--nhbh-primary)] transition-colors leading-tight">
                  {featured.title}
                </h2>
              </Link>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {featured.summary}
              </p>
            </div>

            <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                <User size={13} className="text-[var(--nhbh-primary)]" />
                <span>{featured.author || 'NHBH Editorial Desk'}</span>
              </div>
              <Link
                href={`/news/${featured.id}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white shadow-sm hover:opacity-95 transition-opacity"
                style={{ background: 'var(--nhbh-primary)' }}
              >
                <span>Read Full Article</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </motion.article>
      )}

      {/* Secondary Editorial Grid */}
      {rest.length > 0 && (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {rest.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: EASE_FLUID }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <Link
                    href={`/news/${item.id}`}
                    className="block h-52 w-full overflow-hidden bg-slate-100 relative"
                  >
                    <img
                      src={item.image || '/images/hero-poster.png'}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3.5 left-3.5 text-[11px] font-bold px-3 py-1 rounded-full bg-white/95 text-[var(--nhbh-primary)] shadow-sm">
                      {item.category}
                    </span>
                  </Link>
                  <div className="p-6 sm:p-7 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={13} className="text-[var(--nhbh-accent)]" />
                        <span>{item.date}</span>
                      </span>
                      {item.readTime && (
                        <span className="text-[11px] text-slate-400">{item.readTime}</span>
                      )}
                    </div>
                    <Link href={`/news/${item.id}`} className="block">
                      <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-[var(--nhbh-primary)] transition-colors leading-snug">
                        {item.title}
                      </h3>
                    </Link>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={`/news/${item.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--nhbh-primary)] group-hover:text-[var(--nhbh-accent)] transition-colors"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                  <span className="text-[11px] font-semibold text-slate-400 truncate max-w-[130px]">
                    {item.author || 'NHBH Desk'}
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
