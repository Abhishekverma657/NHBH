'use client';

import React from 'react';

export function CardGridShimmer({ count = 4, cols = 'lg:grid-cols-4', aspect = 'aspect-[4/3]' }) {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 ${cols} gap-5`}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs animate-pulse"
        >
          <div className={`w-full ${aspect} bg-slate-200`} />
          <div className="p-5 space-y-3">
            <div className="h-4 bg-slate-200 rounded-md w-3/4" />
            <div className="h-3 bg-slate-100 rounded-md w-1/2" />
            <div className="h-8 bg-slate-100 rounded-lg w-full" />
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="h-8 bg-slate-200 rounded-xl" />
              <div className="h-8 bg-slate-200 rounded-xl" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function HeroDetailShimmer() {
  return (
    <div className="animate-pulse">
      <div className="py-14 sm:py-20" style={{ backgroundColor: 'var(--nhbh-primary-dark)' }}>
        <div className="nhbh-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 h-72 rounded-3xl bg-white/10" />
          <div className="lg:col-span-8 space-y-4">
            <div className="h-6 w-44 rounded-full bg-white/15" />
            <div className="h-10 w-3/4 rounded-xl bg-white/20" />
            <div className="h-5 w-1/2 rounded-lg bg-white/15" />
            <div className="h-16 w-full rounded-xl bg-white/10" />
          </div>
        </div>
      </div>
      <div className="nhbh-container py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 h-64 rounded-3xl bg-slate-100" />
        <div className="lg:col-span-4 h-64 rounded-3xl bg-slate-100" />
      </div>
    </div>
  );
}
