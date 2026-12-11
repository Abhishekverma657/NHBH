import React from 'react';
import HealthPackagesView from '../../components/health-packages/HealthPackagesView';

export const metadata = {
  title: 'Preventive Health Checkup Packages',
  description:
    'Comprehensive, Cardiac, Diabetes, Liver, Kidney, Thyroid, and Preventive Health Checkup Packages at NIMS Heart & Brain Hospital (NHBH), Jaipur.',
};

export default function HealthPackagesPage() {
  return <HealthPackagesView />;
}
