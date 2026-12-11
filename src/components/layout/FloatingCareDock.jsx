'use client';

import React from 'react';
import Link from 'next/link';
import { PhoneCall, MessageCircle, Calendar } from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '../../config/siteConfig';

const CARE_ACTIONS = [
  {
    id: 'opd',
    label: 'Book OPD',
    href: '/book-appointment',
    external: false,
    isLink: true,
    icon: Calendar,
    bg: '#22265E',
  },
  {
    id: 'wa',
    label: 'WhatsApp',
    href: getWhatsAppUrl(),
    external: true,
    isLink: false,
    icon: MessageCircle,
    bg: '#10B981',
  },
  {
    id: 'er',
    label: '24×7 ER',
    href: siteConfig.contact.emergencyTel,
    external: false,
    isLink: false,
    icon: PhoneCall,
    bg: '#DC2626',
  },
];

export default function FloatingCareDock() {
  return (
    <div
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 flex flex-col items-center gap-3"
      aria-label="Quick Care Menu"
    >
      {CARE_ACTIONS.map((item) => {
        const Icon = item.icon;
        const commonProps = {
          title: item.label,
          'aria-label': item.label,
          className:
            'group relative w-12 h-12 rounded-full flex items-center justify-center text-white shadow-xl border border-white/25 hover:scale-110 transition-transform',
          style: { background: item.bg },
        };

        const inner = (
          <>
            <Icon size={19} />
            <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute right-14 top-1/2 -translate-y-1/2 whitespace-nowrap px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-bold shadow">
              {item.label}
            </span>
          </>
        );

        return item.isLink ? (
          <Link key={item.id} href={item.href} {...commonProps}>
            {inner}
          </Link>
        ) : (
          <a
            key={item.id}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
            {...commonProps}
          >
            {inner}
          </a>
        );
      })}
    </div>
  );
}
