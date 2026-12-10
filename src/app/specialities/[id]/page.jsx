import React from 'react';
import { specialitiesData } from '../../../data/hospitalData';
import SpecialityDetailView from '../../../components/specialities/SpecialityDetailView';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const spec = specialitiesData.find((s) => s.id === id);
  return {
    title: spec ? spec.name : 'Department Details',
    description:
      spec?.shortDesc ||
      'Super-speciality clinical department, procedures, and specialists at NHBH Jaipur.',
  };
}

export default async function SpecialityDetailPage({ params }) {
  const { id } = await params;
  return <SpecialityDetailView specialityId={id} />;
}
