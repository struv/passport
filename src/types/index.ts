export interface Child {
  id: string;
  userId: string;
  childName: string;
  dateOfBirth: Date;
  practiceCode: string;
  createdAt: Date;
  personalInfo: PersonalInfo;
  visits: Visit[];
  immunizations: Immunization[];
}

export interface PersonalInfo {
  birthWeight: string;
  birthLength: string;
  headCircumference: string;
  bloodType: string;
  allergies: string;
  pediatrician: string;
  practiceName: string;
  parent1: string;
  parent2: string;
}

export interface Visit {
  visitType: VisitType;
  completed: boolean;
  dateCompleted: Date | null;
  measurements: Measurements;
  notes: string;
}

export interface Measurements {
  weight: string;
  height: string;
  headCircumference: string;
}

export interface Immunization {
  vaccine: string;
  dosesRequired: number;
  dosesCompleted: number;
  doses: Dose[];
}

export interface Dose {
  date: Date | null;
  lotNumber: string;
}

export type VisitType =
  | 'newborn'
  | '3-5days'
  | '2weeks'
  | '2months'
  | '4months'
  | '6months'
  | '9months'
  | '12months'
  | '15months'
  | '18months'
  | '24months';

export interface QRCodeData {
  clinicId: string;
  visitType: VisitType;
  verificationKey: string;
}

export interface AuthUser {
  uid: string;
  isAnonymous: boolean;
}

export interface AdminStats {
  totalFamilies: number;
  visitCompletionRates: Record<VisitType, number>;
  lastUpdated: Date;
}