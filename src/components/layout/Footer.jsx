import React from 'react';
import Link from 'next/link';
import {
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  ArrowUpRight,
  ShieldCheck,
  Instagram,
} from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '../../config/siteConfig';
import { specialitiesData } from '../../data/hospitalData';

export default function Footer() {
  return (
    <footer
      className="text-slate-300 border-t border-slate-800"
      style={{ background: '#071320' }}
    >
      <div className="nhbh-container py-12 sm:py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
        {/* Col 1: Brand */}
        <div className="space-y-4">
          <Link href="/" className="inline-block bg-white rounded-xl px-3 py-2">
            <img
              src={siteConfig.brand.logo}
              alt={siteConfig.brand.name}
              className="h-10 w-auto object-contain"
            />
          </Link>
          <p className="text-sm leading-relaxed text-slate-400">
            {siteConfig.brand.description}
          </p>
          <div className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sky-200">
            <ShieldCheck size={14} className="text-emerald-400" />
            <span>NABH Accredited Heart &amp; Brain Care</span>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div>
          <h4 className="text-white font-bold text-base mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            {[
              { label: 'Home', href: '/' },
              { label: 'About NHBH & Chairman', href: '/about' },
              { label: 'Super Specialities', href: '/specialities' },
              { label: 'Our Specialists', href: '/doctors' },
              { label: 'News & Events', href: '/news' },
              { label: 'Campus Gallery', href: '/gallery' },
              { label: 'Book Consultation', href: '/book-appointment' },
              { label: 'Contact & Emergency', href: '/contact-us' },
            ].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Heart & Brain Centres */}
        <div>
          <h4 className="text-white font-bold text-base mb-4">Centres of Excellence</h4>
          <ul className="space-y-2.5 text-sm">
            {specialitiesData.slice(0, 7).map((s) => (
              <li key={s.id}>
                <Link href={`/specialities/${s.id}`} className="hover:text-white transition-colors">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4: Contact, WhatsApp & Instagram */}
        <div className="space-y-3.5 text-sm">
          <h4 className="text-white font-bold text-base mb-4">Campus &amp; 24×7 Desk</h4>
          <div className="flex items-start gap-2.5 text-slate-400">
            <MapPin size={16} className="shrink-0 mt-0.5 text-[var(--nhbh-accent)]" />
            <a
              href={siteConfig.contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              {siteConfig.contact.address}
            </a>
          </div>
          <div className="flex items-start gap-2.5">
            <PhoneCall size={16} className="shrink-0 mt-0.5 text-[var(--nhbh-accent)]" />
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <a
                  href={siteConfig.contact.emergencyTel}
                  className="text-white font-bold hover:underline"
                >
                  +91 {siteConfig.contact.emergencyPhone}
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500 hover:text-slate-950 transition-colors"
                >
                  <MessageCircle size={11} />
                  <span>WhatsApp</span>
                </a>
              </div>
              <span className="block text-xs text-slate-400">
                24×7 Helpline &amp; OPD Desk
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Mail size={16} className="shrink-0 text-sky-300" />
            <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-white">
              {siteConfig.contact.email}
            </a>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-slate-400">
            <Clock size={15} className="shrink-0 text-sky-400" />
            <span>OPD: {siteConfig.contact.opdHours} • ER: 24×7</span>
          </div>

          <div className="pt-1 flex flex-wrap gap-2">
            <a
              href={siteConfig.contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold bg-white/10 hover:bg-[var(--nhbh-accent)] text-white border border-white/15 transition-colors"
            >
              <MapPin size={13} />
              <span>Google Maps</span>
              <ArrowUpRight size={13} />
            </a>
            <a
              href={siteConfig.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold bg-pink-500/15 hover:bg-pink-600 text-pink-200 hover:text-white border border-pink-400/30 transition-colors"
            >
              <Instagram size={13} />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-xs text-slate-400">
        <div className="nhbh-container flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} {siteConfig.brand.fullName} — {siteConfig.brand.unitOf}.
          </p>
          <p className="text-slate-500">Heart &amp; Brain Super-Speciality Care</p>
        </div>
      </div>
    </footer>
  );
}
