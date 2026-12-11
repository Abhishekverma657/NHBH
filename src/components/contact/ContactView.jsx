'use client';

import React, { useState } from 'react';
import { PhoneCall, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '../../config/siteConfig';

export default function ContactView() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', department: 'Heart Centre', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', phone: '', email: '', department: 'Heart Centre', message: '' });
    }, 5000);
  };

  return (
    <div className="nhbh-container py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* Left Info Cards */}
      <div className="lg:col-span-5 space-y-5">
        <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
          <h2 className="text-xl font-extrabold text-slate-900">24×7 Hospital Helpdesk</h2>
          <div className="flex items-start gap-3">
            <PhoneCall size={18} className="text-[var(--nhbh-accent)] mt-1 shrink-0" />
            <div>
              <a href={siteConfig.contact.emergencyTel} className="font-extrabold text-slate-900 text-lg">
                {siteConfig.contact.emergencyPhone}
              </a>
              <p className="text-xs text-slate-500">24×7 Heart &amp; Stroke Emergency</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <PhoneCall size={18} className="text-emerald-600 mt-1 shrink-0" />
            <div>
              <a href={siteConfig.contact.opdTel} className="font-bold text-slate-900">
                {siteConfig.contact.opdPhone}
              </a>
              <p className="text-xs text-slate-500">OPD Appointment Desk ({siteConfig.contact.opdHours})</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Mail size={18} className="text-[var(--nhbh-primary)] mt-1 shrink-0" />
            <a href={`mailto:${siteConfig.contact.email}`} className="text-sm font-semibold text-slate-700">
              {siteConfig.contact.email}
            </a>
          </div>

          <div className="flex items-start gap-3">
            <MapPin size={18} className="text-[var(--nhbh-accent)] mt-1 shrink-0" />
            <a
              href={siteConfig.contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-slate-600 hover:text-[var(--nhbh-primary)] hover:underline"
            >
              {siteConfig.contact.address}
            </a>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-500">
            <Clock size={16} className="text-sky-600 shrink-0" />
            <span>{siteConfig.contact.emergencyHours}</span>
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
            >
              <MessageCircle size={15} />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href={siteConfig.contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border border-slate-300 text-slate-800 hover:bg-slate-100 transition-colors"
            >
              <MapPin size={15} />
              <span>Google Maps</span>
            </a>
          </div>
        </div>
      </div>

      {/* Right Inquiry Form */}
      <div className="lg:col-span-7">
        <div className="p-7 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-lg">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Send a Message or Inquiry</h2>
          <p className="text-sm text-slate-500 mb-6">
            Need a second opinion, surgical estimate, or OPD slot? Write to our care desk.
          </p>

          {sent ? (
            <div className="py-12 text-center space-y-2">
              <CheckCircle2 size={46} className="mx-auto text-emerald-500" />
              <h3 className="text-xl font-bold text-slate-900">Inquiry Submitted!</h3>
              <p className="text-sm text-slate-600">Our NHBH Patient Coordinator will reach out shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[var(--nhbh-primary)]"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number *"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[var(--nhbh-primary)]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="email"
                  placeholder="Email Address (Optional)"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[var(--nhbh-primary)]"
                />
                <select
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[var(--nhbh-primary)]"
                >
                  <option value="Heart Centre">Heart Centre (Cardiology / CTVS)</option>
                  <option value="Brain Centre">Brain Centre (Neurology / Neurosurgery)</option>
                  <option value="Radiology">Interventional Radiology</option>
                  <option value="Emergency">Critical Care &amp; Emergency</option>
                </select>
              </div>
              <textarea
                rows={4}
                placeholder="Describe your symptoms or query..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[var(--nhbh-primary)]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-white shadow-md hover:opacity-95 cursor-pointer"
                style={{ background: 'var(--nhbh-accent)' }}
              >
                <Send size={16} />
                <span>Submit Inquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
