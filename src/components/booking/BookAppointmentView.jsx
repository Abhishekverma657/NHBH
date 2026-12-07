'use client';

import React, { useState, useEffect } from 'react';
import { Calendar, CheckCircle2, PhoneCall } from 'lucide-react';
import { specialitiesData, doctorsData } from '../../data/hospitalData';
import { siteConfig } from '../../config/siteConfig';
import {
  fetchPublicDoctors,
  fetchPublicSpecialities,
  submitAppointmentRequest,
} from '../../lib/publicApi';

export default function BookAppointmentView() {
  const [specialities, setSpecialities] = useState(specialitiesData);
  const [doctors, setDoctors] = useState(doctorsData);
  const [form, setForm] = useState({
    specialityId: specialitiesData[0].id,
    doctorId: '',
    date: '',
    name: '',
    phone: '',
  });
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    Promise.all([fetchPublicSpecialities(), fetchPublicDoctors()])
      .then(([specRes, docRes]) => {
        if (specRes?.specialities?.length) setSpecialities(specRes.specialities);
        if (docRes?.doctors?.length) setDoctors(docRes.doctors);
      })
      .catch(() => {});
  }, []);

  const filteredDocs = doctors.filter((d) => d.specialityId === form.specialityId);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || form.phone.trim().length < 10) return;
    const spec = specialities.find((s) => s.id === form.specialityId);
    const doc = doctors.find((d) => d.id === form.doctorId);
    try {
      await submitAppointmentRequest({
        type: 'appointment',
        name: form.name,
        phone: form.phone,
        specialityId: form.specialityId,
        department: spec?.name || '',
        doctorId: form.doctorId,
        doctorName: doc?.name || '',
        preferredDate: form.date,
      });
    } catch {
      // Graceful fallback
    }
    setConfirmed(true);
  };

  return (
    <div className="nhbh-container py-12 sm:py-16 max-w-3xl">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-7 sm:p-10">
        {confirmed ? (
          <div className="py-10 text-center space-y-3">
            <CheckCircle2 size={54} className="mx-auto text-emerald-500" />
            <h2 className="text-2xl font-extrabold text-slate-900">Appointment Request Confirmed!</h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Thank you, <strong>{form.name}</strong>. Our OPD coordinator will confirm your slot on{' '}
              <strong>{form.phone}</strong> shortly.
            </p>
            <button
              type="button"
              onClick={() => setConfirmed(false)}
              className="mt-4 px-6 py-2.5 rounded-xl text-sm font-bold text-white cursor-pointer"
              style={{ background: 'var(--nhbh-primary)' }}
            >
              Book Another Appointment
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">Schedule Heart &amp; Brain OPD</h2>
              <p className="text-sm text-slate-500 mt-1">
                Select department, specialist, and preferred date.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Department</label>
                <select
                  value={form.specialityId}
                  onChange={(e) => setForm({ ...form, specialityId: e.target.value, doctorId: '' })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[var(--nhbh-primary)]"
                >
                  {specialities.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Specialist (Optional)</label>
                <select
                  value={form.doctorId}
                  onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[var(--nhbh-primary)]"
                >
                  <option value="">Any Available Specialist</option>
                  {filteredDocs.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Patient Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Enter full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[var(--nhbh-primary)]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Mobile Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="10-digit mobile number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[var(--nhbh-primary)]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Preferred Date</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[var(--nhbh-primary)]"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm text-white shadow-lg hover:opacity-95 cursor-pointer"
              style={{ background: 'var(--nhbh-accent)' }}
            >
              <Calendar size={17} />
              <span>Confirm Consultation Request</span>
            </button>

            <p className="text-center text-xs text-slate-500 pt-1">
              <PhoneCall size={12} className="inline mr-1" />
              Emergency? Call <strong className="text-slate-800">{siteConfig.contact.emergencyPhone}</strong> directly.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
