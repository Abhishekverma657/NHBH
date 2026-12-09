const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';

export async function fetchPublicHome() {
  const res = await fetch(`${API_BASE}/public/home`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch home data');
  return res.json();
}

export async function fetchPublicDoctors() {
  const res = await fetch(`${API_BASE}/public/doctors`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch doctors');
  return res.json();
}

export async function fetchPublicDoctorById(id) {
  const res = await fetch(`${API_BASE}/public/doctors/${encodeURIComponent(id)}`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch doctor profile');
  return res.json();
}

export async function fetchPublicSpecialities() {
  const res = await fetch(`${API_BASE}/public/specialities`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch specialities');
  return res.json();
}

export async function fetchPublicSpecialityById(id) {
  const res = await fetch(`${API_BASE}/public/specialities/${encodeURIComponent(id)}`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch speciality');
  return res.json();
}

export async function fetchPublicNews() {
  const res = await fetch(`${API_BASE}/public/news`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch news');
  return res.json();
}

export async function fetchPublicNewsById(id) {
  const res = await fetch(`${API_BASE}/public/news/${encodeURIComponent(id)}`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch article');
  return res.json();
}

export async function fetchPublicGallery() {
  const res = await fetch(`${API_BASE}/public/gallery`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch gallery');
  return res.json();
}

export async function submitAppointmentRequest(payload) {
  const res = await fetch(`${API_BASE}/public/appointments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Submission failed');
  return data;
}
