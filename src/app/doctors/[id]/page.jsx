import React from 'react';
import { doctorsData } from '../../../data/hospitalData';
import DoctorDetailView from '../../../components/doctors/DoctorDetailView';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const localDoc = doctorsData.find((d) => d.id === id);
  return {
    title: localDoc ? `${localDoc.name} | ${localDoc.designation}` : 'Specialist Profile',
    description:
      localDoc?.shortDesc ||
      'Consultant profile, OPD timings, cabin location, and clinical highlights at NHBH Jaipur.',
  };
}

export default async function DoctorDetailPage({ params }) {
  const { id } = await params;
  const initialDoctor = doctorsData.find((d) => d.id === id) || null;
  return <DoctorDetailView doctorId={id} initialDoctor={initialDoctor} />;
}
