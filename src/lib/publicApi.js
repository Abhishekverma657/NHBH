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
