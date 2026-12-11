'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Expand, Play, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { EASE_FLUID } from '../motion/SmoothMotion';
import { fetchPublicGallery } from '../../lib/publicApi';
import { CardGridShimmer } from '../ui/ShimmerSkeletons';

const CATEGORIES = ['All', 'Campus & OPD', 'Cath Lab & ICU', 'Events & Leadership'];

function extractYouTubeId(url) {
  if (!url) return null;
  const match = String(url).match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

export default function GalleryView() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    fetchPublicGallery()
      .then((res) => {
        setItems(res?.gallery || []);
      })
      .catch(() => {
        setItems([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered =
    category === 'All' ? items : items.filter((g) => g.category === category);

  const activeItem = activeIndex !== null ? filtered[activeIndex] : null;

  const goPrev = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : filtered.length - 1));
  };

  const goNext = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev < filtered.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="nhbh-container py-14 sm:py-20 space-y-10">
      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setActiveIndex(null);
                }}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  active ? 'text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="gallery-cat-pill"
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
          {loading ? 'Loading...' : `Showing ${filtered.length} ${filtered.length === 1 ? 'item' : 'items'}`}
        </span>
      </div>

      {/* Balanced 3-Column Visual Gallery Grid */}
      {loading ? (
        <CardGridShimmer count={6} cols="lg:grid-cols-3" aspect="aspect-[4/3]" />
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200 text-sm font-semibold text-slate-600">
          No gallery items available yet.
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        <AnimatePresence mode="popLayout">
          {filtered.map((item, idx) => {
            const ytId = item.type === 'video' ? extractYouTubeId(item.src) : null;
            return (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: EASE_FLUID }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              onClick={() => setActiveIndex(idx)}
              className="group relative cursor-pointer rounded-3xl overflow-hidden bg-slate-900 shadow-sm hover:shadow-2xl border border-slate-200/80 transition-all aspect-[4/3]"
            >
              {item.type === 'video' ? (
                ytId ? (
                  <>
                    <img
                      src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <span className="w-14 h-14 rounded-full bg-[#E83038]/95 text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                        <Play size={24} className="ml-0.5 fill-white" />
                      </span>
                    </div>
                  </>
                ) : (
                  <video
                    src={item.src}
                    muted
                    loop
                    autoPlay
                    playsInline
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                )
              ) : (
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
              )}

              {/* Bottom Gradient Overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to top, rgba(9, 26, 44, 0.92) 0%, rgba(9, 26, 44, 0.30) 48%, transparent 100%)',
                }}
              />

              {/* Top Badges */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-white/95 text-[var(--nhbh-primary)] shadow-sm">
                  {item.category}
                </span>
                <span className="p-2 rounded-full bg-slate-950/60 backdrop-blur-md text-white border border-white/20 group-hover:bg-[var(--nhbh-accent)] transition-colors">
                  {item.type === 'video' ? <Play size={14} /> : <Expand size={14} />}
                </span>
              </div>

              {/* Bottom Overlay Title & Caption */}
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <h2 className="text-base sm:text-lg font-extrabold leading-snug line-clamp-1">
                  {item.title}
                </h2>
                {item.caption && (
                  <p className="text-xs text-slate-200/90 mt-1 line-clamp-2">
                    {item.caption}
                  </p>
                )}
              </div>
            </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
      )}

      {/* Lightbox Modal with Prev / Next */}
      <AnimatePresence>
        {activeItem && (
          <div
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-white/15"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-950/80 text-white hover:bg-slate-950 cursor-pointer"
                aria-label="Close lightbox"
              >
                <X size={20} />
              </button>

              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-slate-950/75 text-white hover:bg-[var(--nhbh-primary)] cursor-pointer"
                    aria-label="Previous"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-slate-950/75 text-white hover:bg-[var(--nhbh-primary)] cursor-pointer"
                    aria-label="Next"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}

              {activeItem.type === 'video' ? (
                extractYouTubeId(activeItem.src) ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${extractYouTubeId(activeItem.src)}?autoplay=1&rel=0`}
                    title={activeItem.title}
                    className="w-full aspect-video max-h-[75vh] bg-black border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <video src={activeItem.src} controls autoPlay className="w-full max-h-[75vh] bg-black" />
                )
              ) : (
                <img
                  src={activeItem.src}
                  alt={activeItem.title}
                  className="w-full max-h-[75vh] object-contain bg-slate-950"
                />
              )}
              <div className="p-5 sm:p-6 text-white border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-extrabold">{activeItem.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-0.5">{activeItem.caption}</p>
                </div>
                <span className="text-xs font-bold text-slate-400 shrink-0">
                  {activeIndex + 1} / {filtered.length}
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
