'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Calendar,
  CheckCircle2,
  PhoneCall,
  Search,
  ChevronDown,
  Clock,
  AlertCircle,
  UserCheck,
} from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import {
  fetchPublicDoctors,
  fetchPublicSpecialities,
  fetchDoctorSlots,
  submitAppointmentRequest,
} from '../../lib/publicApi';

function SearchableSelect({
  label,
  placeholder,
  searchPlaceholder,
  options,
  value,
  onChange,
  disabled = false,
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const wrapperRef = useRef(null);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const selectedOption = options.find((o) => o.value === value);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (o) =>
        o.label.toLowerCase().includes(q) ||
        (o.subLabel || '').toLowerCase().includes(q)
    );
  }, [options, query]);

  return (
    <div ref={wrapperRef} className="relative">
      <label className="block text-xs font-bold text-slate-700 mb-1.5">{label}</label>
      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen((v) => !v)}
        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-white text-left flex items-center justify-between gap-2 focus:outline-none focus:border-[var(--nhbh-primary)] cursor-pointer disabled:opacity-50"
      >
        <span className={selectedOption ? 'text-slate-900 font-semibold truncate' : 'text-slate-400'}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown size={16} className="text-slate-400 shrink-0" />
      </button>

      {open && (
        <div className="absolute z-30 mt-1.5 w-full rounded-2xl bg-white border border-slate-200 shadow-xl overflow-hidden">
          <div className="p-2 border-b border-slate-100 bg-slate-50">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full pl-8 pr-3 py-2 rounded-lg border border-slate-200 bg-white text-xs focus:outline-none focus:border-[var(--nhbh-primary)]"
              />
            </div>
          </div>

          <div className="max-h-60 overflow-y-auto divide-y divide-slate-50">
            {filtered.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-500">No matches found</div>
            ) : (
              filtered.map((opt) => (
                <button
                  key={opt.value || 'all'}
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                    setQuery('');
                  }}
                  className={`w-full px-4 py-2.5 text-left text-xs hover:bg-indigo-50/60 transition-colors cursor-pointer ${
                    opt.value === value ? 'bg-indigo-50 font-bold text-[var(--nhbh-primary)]' : 'text-slate-700'
                  }`}
                >
                  <div className="font-semibold">{opt.label}</div>
                  {opt.subLabel && (
                    <div className="text-[11px] text-slate-500 mt-0.5">{opt.subLabel}</div>
                  )}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function BookAppointmentView() {
  const [specialities, setSpecialities] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  const [form, setForm] = useState({
    specialityId: '',
    doctorId: '',
    date: new Date().toISOString().split('T')[0],
    preferredSlot: '',
    consultationMode: 'In-Person OPD',
    name: '',
    phone: '',
    notes: '',
  });

  const [slotInfo, setSlotInfo] = useState(null);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [slotsExpanded, setSlotsExpanded] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    Promise.all([fetchPublicSpecialities(), fetchPublicDoctors()])
      .then(([specRes, docRes]) => {
        setSpecialities(specRes?.specialities || []);
        setDoctors(docRes?.doctors || []);
      })
      .catch(() => {})
      .finally(() => setLoadingData(false));
  }, []);

  const departmentOptions = useMemo(
    () => [
      { value: '', label: 'All Departments', subLabel: 'Browse doctors across every department' },
      ...specialities.map((s) => ({
        value: s.id,
        label: s.name,
        subLabel: s.category,
      })),
    ],
    [specialities]
  );

  const filteredDocs = useMemo(() => {
    if (!form.specialityId) return doctors;
    const selectedSpec = specialities.find((s) => s.id === form.specialityId);
    return doctors.filter(
      (d) =>
        d.specialityId === form.specialityId ||
        (selectedSpec &&
          (d.department || '').toLowerCase() === selectedSpec.name.toLowerCase())
    );
  }, [doctors, specialities, form.specialityId]);

  const doctorOptions = useMemo(
    () =>
      filteredDocs.map((d) => ({
        value: d.id,
        label: d.name,
        subLabel: `${d.designation || ''} • ${d.department || ''}`,
      })),
    [filteredDocs]
  );

  const selectedDoctor = useMemo(
    () => doctors.find((d) => d.id === form.doctorId) || null,
    [doctors, form.doctorId]
  );

  // Fetch 15-min slots whenever doctorId and date are selected
  useEffect(() => {
    if (!form.doctorId || !form.date) {
      setSlotInfo(null);
      return;
    }
    let active = true;
    setLoadingSlots(true);
    setSlotsExpanded(true);
    setForm((prev) => ({ ...prev, preferredSlot: '' }));

    fetchDoctorSlots(form.doctorId, form.date)
      .then((res) => {
        if (active) setSlotInfo(res);
      })
      .catch(() => {
        if (active) setSlotInfo(null);
      })
      .finally(() => {
        if (active) setLoadingSlots(false);
      });

    return () => {
      active = false;
    };
  }, [form.doctorId, form.date]);

  const handleDoctorChange = (docId) => {
    const doc = doctors.find((d) => d.id === docId);
    setForm((prev) => ({
      ...prev,
      doctorId: docId,
      specialityId: doc?.specialityId || prev.specialityId,
      preferredSlot: '',
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!form.name.trim() || form.phone.trim().length < 10) {
      setSubmitError('Please enter your full name and a valid 10-digit mobile number.');
      return;
    }
    if (form.doctorId && slotInfo?.isAvailable && !form.preferredSlot) {
      setSubmitError('Please select a 15-minute OPD time slot.');
      return;
    }

    const spec = specialities.find((s) => s.id === form.specialityId);
    setSubmitting(true);
    try {
      await submitAppointmentRequest({
        type: 'appointment',
        name: form.name,
        phone: form.phone,
        specialityId: form.specialityId,
        department: spec?.name || selectedDoctor?.department || '',
        doctorId: form.doctorId,
        doctorName: selectedDoctor?.name || '',
        preferredDate: form.date,
        preferredSlot: form.preferredSlot,
        consultationMode: form.consultationMode,
        notes: form.notes,
      });
      setConfirmed(true);
    } catch (err) {
      setSubmitError(err.message || 'Could not confirm booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="nhbh-container py-10 sm:py-14 max-w-4xl">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-10">
        {confirmed ? (
          <div className="py-10 text-center space-y-3">
            <CheckCircle2 size={54} className="mx-auto text-emerald-500" />
            <h2 className="text-2xl font-extrabold text-slate-900">
              Consultation Slot Confirmed!
            </h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Thank you, <strong>{form.name}</strong>. Your{' '}
              <strong>{form.consultationMode}</strong> request
              {selectedDoctor ? ` with ${selectedDoctor.name}` : ''} on{' '}
              <strong>{form.date}</strong>
              {form.preferredSlot ? ` at ${form.preferredSlot}` : ''} has been registered. Our OPD
              desk will reach out on <strong>{form.phone}</strong>.
            </p>
            <button
              type="button"
              onClick={() => {
                setConfirmed(false);
                setForm((prev) => ({ ...prev, preferredSlot: '', notes: '' }));
              }}
              className="mt-4 px-6 py-2.5 rounded-xl text-sm font-bold text-white cursor-pointer"
              style={{ background: 'var(--nhbh-primary)' }}
            >
              Book Another Appointment
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="pb-4 border-b border-slate-100">
              <h2 className="text-2xl font-extrabold text-slate-900">
                Schedule Heart &amp; Brain OPD
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Search any department or doctor, enter patient details, and choose your 15-minute In-Person OPD slot.
              </p>
            </div>

            {submitError && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700 flex items-center gap-2">
                <AlertCircle size={15} className="shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            {/* Searchable Department & Doctor Selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SearchableSelect
                label="Department"
                placeholder={loadingData ? 'Loading departments...' : 'All Departments'}
                searchPlaceholder="Search department..."
                options={departmentOptions}
                value={form.specialityId}
                disabled={loadingData}
                onChange={(val) =>
                  setForm((prev) => ({
                    ...prev,
                    specialityId: val,
                    doctorId: '',
                    preferredSlot: '',
                  }))
                }
              />

              <SearchableSelect
                label="Select Specialist Doctor *"
                placeholder={
                  loadingData
                    ? 'Loading doctors...'
                    : `Choose from ${doctorOptions.length} specialists...`
                }
                searchPlaceholder="Search doctor by name or role..."
                options={doctorOptions}
                value={form.doctorId}
                disabled={loadingData}
                onChange={handleDoctorChange}
              />
            </div>

            {/* Selected Doctor Info Pill */}
            {selectedDoctor && (
              <div className="p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 text-slate-800">
                  <UserCheck size={15} className="text-[var(--nhbh-primary)] shrink-0" />
                  <span className="font-extrabold">{selectedDoctor.name}</span>
                  <span className="text-slate-500">• {selectedDoctor.designation}</span>
                </div>
                <span className="font-bold text-[var(--nhbh-primary)]">
                  {selectedDoctor.timing || 'Mon – Sat: 09:00 AM – 04:00 PM'}
                </span>
              </div>
            )}

            {/* Patient Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Patient Full Name *
                </label>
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
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  inputMode="numeric"
                  required
                  minLength={10}
                  maxLength={10}
                  pattern="[0-9]{10}"
                  placeholder="10-digit mobile number"
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[var(--nhbh-primary)]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Symptoms / Consultation Notes (Optional)
              </label>
              <textarea
                rows={2}
                placeholder="Briefly describe your symptoms or reason for visit..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[var(--nhbh-primary)]"
              />
            </div>

            {/* Preferred Date & 15-Minute Slots */}
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[var(--nhbh-primary)]"
                  />
                </div>
                <div className="flex items-end">
                  <div className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 flex items-center gap-2">
                    <Clock size={15} className="text-[var(--nhbh-accent)] shrink-0" />
                    <span>
                      {form.doctorId
                        ? slotInfo?.isAvailable
                          ? `OPD Window: ${slotInfo.startTime} – ${slotInfo.endTime} (${slotInfo.slotDuration || 15}-min slots)`
                          : 'Select a date to view doctor slots'
                        : 'Select a specialist above to view 15-minute OPD slots'}
                    </span>
                  </div>
                </div>
              </div>

              {/* 15-Minute Slots Grid (collapses automatically after selecting a slot) */}
              {form.doctorId && form.date && (
                <div className="p-4 rounded-2xl bg-[var(--nhbh-surface)] border border-slate-200/80 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-700">
                    <span>Available 15-Minute OPD Slots ({slotInfo?.day || ''})</span>
                    {form.preferredSlot && (
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle2 size={12} />
                          Selected: {form.preferredSlot}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSlotsExpanded((v) => !v)}
                          className="text-xs font-bold text-[var(--nhbh-primary)] hover:underline cursor-pointer"
                        >
                          {slotsExpanded ? 'Hide Slots' : 'Change Slot'}
                        </button>
                      </div>
                    )}
                  </div>

                  {loadingSlots ? (
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                      {Array.from({ length: 10 }).map((_, i) => (
                        <div key={i} className="h-9 rounded-xl bg-slate-200 animate-pulse" />
                      ))}
                    </div>
                  ) : !slotInfo?.isAvailable ? (
                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-800">
                      Doctor is not available on {slotInfo?.day || 'this day'}. Please select another date.
                    </div>
                  ) : slotsExpanded || !form.preferredSlot ? (
                    <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-6 gap-2 max-h-56 overflow-y-auto pr-1">
                      {(slotInfo.slots || []).map((slot) => {
                        const selected = form.preferredSlot === slot.time;
                        return (
                          <button
                            key={slot.time}
                            type="button"
                            disabled={slot.isBooked}
                            onClick={() => {
                              setForm({ ...form, preferredSlot: slot.time });
                              setSlotsExpanded(false);
                            }}
                            className={`px-2.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                              slot.isBooked
                                ? 'bg-slate-100 text-slate-400 border-slate-200 line-through cursor-not-allowed'
                                : selected
                                  ? 'text-white border-transparent shadow-sm cursor-pointer'
                                  : 'bg-white text-slate-700 border-slate-200 hover:border-[var(--nhbh-primary)] hover:text-[var(--nhbh-primary)] cursor-pointer'
                            }`}
                            style={selected ? { background: 'var(--nhbh-primary)' } : undefined}
                          >
                            {slot.time}
                          </button>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-sm font-bold text-white shadow-lg hover:bg-[var(--nhbh-accent-dark)] bg-[var(--nhbh-accent)] disabled:opacity-60 cursor-pointer transition-colors"
            >
              <Calendar size={17} />
              <span>
                {submitting ? 'Confirming Consultation...' : 'Confirm Consultation Request'}
              </span>
            </button>

            <p className="text-xs text-slate-500 text-center flex items-center justify-center gap-1.5">
              <PhoneCall size={13} className="text-emerald-600" />
              Need urgent trauma or cardiac emergency help? Call{' '}
              <strong className="text-slate-800">{siteConfig.contact.emergencyPhone}</strong>{' '}
              (24×7)
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
