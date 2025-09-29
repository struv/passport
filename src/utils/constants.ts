import { VisitType } from '../types';

export const PRACTICE_CODE = 'KTDOC2025';
export const CLINIC_ID = 'ktdoctor';
export const VERIFICATION_KEY = 'SECRET_KEY_2025';

export const VISIT_TYPES = [
  { id: 'newborn' as VisitType, label: 'NEWBORN', order: 1 },
  { id: '3-5days' as VisitType, label: '3-5 DAYS', order: 2 },
  { id: '2weeks' as VisitType, label: '2 WEEKS', order: 3 },
  { id: '2months' as VisitType, label: '2 MONTHS', order: 4 },
  { id: '4months' as VisitType, label: '4 MONTHS', order: 5 },
  { id: '6months' as VisitType, label: '6 MONTHS', order: 6 },
  { id: '9months' as VisitType, label: '9 MONTHS', order: 7 },
  { id: '12months' as VisitType, label: '12 MONTHS', order: 8 },
  { id: '15months' as VisitType, label: '15 MONTHS', order: 9 },
  { id: '18months' as VisitType, label: '18 MONTHS', order: 10 },
  { id: '24months' as VisitType, label: '24 MONTHS', order: 11 }
];

export const VACCINES = [
  { name: 'Hepatitis B', doses: 3 },
  { name: 'DTaP', doses: 4 },
  { name: 'Hib', doses: 4 },
  { name: 'Polio (IPV)', doses: 3 },
  { name: 'PCV13', doses: 4 },
  { name: 'MMR', doses: 1 },
  { name: 'Varicella', doses: 1 },
  { name: 'Hepatitis A', doses: 1 }
];