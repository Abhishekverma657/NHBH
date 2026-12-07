'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { PhoneCall, MessageCircle, Calendar, Plus } from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '../../config/siteConfig';

const RADIAL_ACTIONS = [
  {
    id: 'er',
    label: '24×7 ER',
    href: siteConfig.contact.emergencyTel,
    external: false,
    isLink: false,
    icon: PhoneCall,
    bg: '#DC2626',
    x: 0,
    y: -74,
    delay: 0.02,
  },
  {
    id: 'wa',
    label: 'WhatsApp',
    href: getWhatsAppUrl(),
    external: true,
    isLink: false,
    icon: MessageCircle,
    bg: '#10B981',
    x: -55,
    y: -55,
    delay: 0.06,
  },
  {
    id: 'opd',
    label: 'Book OPD',
    href: '/book-appointment',
    external: false,
    isLink: true,
    icon: Calendar,
    bg: '#0F2942',
    x: -74,
    y: 0,
    delay: 0.1,
  },
];

export default function FloatingCareDock() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50"
      aria-label="Quick Care Menu"
    >
      {/* Radial Circular Action Buttons */}
      <AnimatePresence>
        {open &&
          RADIAL_ACTIONS.map((item) => {
            const Icon = item.icon;
            const commonProps = {
              onClick: () => setOpen(false),
              title: item.label,
              'aria-label': item.label,
              className:
                'group relative w-12 h-12 rounded-full flex items-center justify-center text-white shadow-xl border border-white/25 hover:scale-110 transition-transform',
              style: { background: item.bg },
            };

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 0, y: 0, scale: 0.3 }}
                animate={{ opacity: 1, x: item.x, y: item.y, scale: 1 }}
                exit={{ opacity: 0, x: 0, y: 0, scale: 0.3 }}
                transition={{
                  type: 'spring',
                  stiffness: 380,
                  damping: 24,
                  delay: item.delay,
                }}
                className="absolute bottom-1 right-1"
              >
                {item.isLink ? (
                  <Link href={item.href} {...commonProps}>
                    <Icon size={18} />
                    <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8 whitespace-nowrap px-2 py-0.5 rounded-md bg-slate-900 text-white text-[10px] font-bold shadow">
                      {item.label}
                    </span>
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    {...commonProps}
                  >
                    <Icon size={18} />
                    <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8 whitespace-nowrap px-2 py-0.5 rounded-md bg-slate-900 text-white text-[10px] font-bold shadow">
                      {item.label}
                    </span>
                  </a>
                )}
              </motion.div>
            );
          })}
      </AnimatePresence>

      {/* Main Round Trigger Button */}
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        aria-label={open ? 'Close quick care menu' : 'Open quick care menu'}
        aria-expanded={open}
        className="relative z-10 w-14 h-14 rounded-full flex items-center justify-center text-white shadow-2xl border-2 border-white/25 cursor-pointer"
        style={{
          background: open
            ? '#0F172A'
            : 'linear-gradient(135deg, var(--nhbh-primary) 0%, var(--nhbh-accent) 100%)',
        }}
      >
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ type: 'spring', stiffness: 360, damping: 24 }}
          className="flex items-center justify-center"
        >
          <Plus size={24} strokeWidth={2.5} />
        </motion.span>
      </motion.button>
    </div>
  );
}
