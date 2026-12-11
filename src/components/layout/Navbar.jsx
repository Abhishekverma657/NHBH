'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { PhoneCall, Calendar, Menu, X, MapPin, Clock, Navigation } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

export default function Navbar() {
  const pathname = usePathname() || '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Emergency & Utility Strip */}
      <div
        className="text-white text-xs py-2"
        style={{ background: 'var(--nhbh-primary-dark)' }}
      >
        <div className="nhbh-container flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 sm:gap-5">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <span
                className="w-2 h-2 rounded-full nhbh-live-dot shrink-0"
                style={{ background: 'var(--nhbh-accent)' }}
              />
              <span>24×7 Helpline:</span>
              <a
                href={siteConfig.contact.emergencyTel}
                className="font-bold hover:underline"
              >
                {siteConfig.contact.emergencyPhone}
              </a>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300">
              <Clock size={13} />
              OPD: {siteConfig.contact.opdHours}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-slate-200">
            <a
              href={siteConfig.contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <MapPin size={13} className="text-rose-400" />
              <span>B28, 29, Govind Marg, Raja Park, Jaipur</span>
            </a>
            <a
              href={siteConfig.contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-bold text-[11px] transition-colors"
              title="Open in Google Maps"
            >
              <Navigation size={11} className="text-amber-300" />
              <span>Google Maps</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Glass Navbar */}
      <nav
        className={`transition-[background-color,box-shadow,padding,border-color] duration-300 border-b ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md border-slate-200/80 py-2'
            : 'bg-white border-slate-100 py-3'
        }`}
      >
        <div className="nhbh-container flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <img
              src={siteConfig.brand.logo}
              alt={siteConfig.brand.name}
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <LayoutGroup id="nhbh-desktop-nav">
            <div className="hidden lg:flex items-center gap-1">
              {siteConfig.navLinks.map((item) => {
                const active =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors ${
                      active
                        ? 'text-[var(--nhbh-primary)]'
                        : 'text-slate-700 hover:text-[var(--nhbh-primary)] hover:bg-slate-50'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nhbh-nav-bg"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-slate-100/90 -z-10"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                    {active && (
                      <motion.span
                        layoutId="nhbh-nav-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute bottom-1 left-3.5 right-3.5 h-0.5 rounded-full"
                        style={{ background: 'var(--nhbh-accent)' }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          </LayoutGroup>

          {/* Right CTA Buttons */}
          <div className="hidden lg:flex items-center gap-2.5">
            <a
              href={siteConfig.contact.opdTel}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-bold border border-slate-200 text-slate-700 hover:border-[var(--nhbh-primary)] hover:text-[var(--nhbh-primary)] transition-colors"
            >
              <PhoneCall size={15} />
              <span>{siteConfig.contact.opdPhone}</span>
            </a>
            <Link
              href="/book-appointment"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white shadow-sm hover:opacity-95 transition-all"
              style={{ background: 'var(--nhbh-accent)' }}
            >
              <Calendar size={15} />
              <span>Book Consultation</span>
            </Link>
          </div>

          {/* Mobile Right Quick Call + Menu */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={siteConfig.contact.opdTel}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-white"
              style={{ background: 'var(--nhbh-primary)' }}
            >
              <PhoneCall size={14} />
              <span>Call</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="p-2 rounded-xl border border-slate-200 text-slate-700"
            >
              {mobileOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden overflow-hidden border-t border-slate-100 bg-white"
            >
              <div className="nhbh-container py-4 flex flex-col gap-1.5">
                {siteConfig.navLinks.map((item) => {
                  const active =
                    item.href === '/'
                      ? pathname === '/'
                      : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`px-4 py-2.5 rounded-xl text-sm font-semibold ${
                        active
                          ? 'bg-slate-100 text-[var(--nhbh-primary)]'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <Link
                  href="/book-appointment"
                  className="mt-2 w-full text-center py-3 rounded-xl text-sm font-bold text-white"
                  style={{ background: 'var(--nhbh-accent)' }}
                >
                  Book Consultation
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
