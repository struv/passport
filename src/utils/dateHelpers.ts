import { format, differenceInDays, differenceInWeeks, differenceInMonths } from 'date-fns';

export const formatDate = (date: Date): string => {
  return format(date, 'MMM dd, yyyy');
};

export const getChildAge = (dateOfBirth: Date): string => {
  const now = new Date();
  const months = differenceInMonths(now, dateOfBirth);
  const weeks = differenceInWeeks(now, dateOfBirth);
  const days = differenceInDays(now, dateOfBirth);

  if (months >= 1) {
    return `${months} month${months !== 1 ? 's' : ''} old`;
  } else if (weeks >= 1) {
    return `${weeks} week${weeks !== 1 ? 's' : ''} old`;
  } else {
    return `${days} day${days !== 1 ? 's' : ''} old`;
  }
};

export const isValidDOB = (dateOfBirth: Date): boolean => {
  const now = new Date();
  const monthsOld = differenceInMonths(now, dateOfBirth);

  // Child should be between 0 and 24 months old
  return monthsOld >= 0 && monthsOld <= 24 && dateOfBirth <= now;
};

// Parse date input string as local time (not UTC)
export const parseLocalDate = (dateString: string): Date => {
  // Input format: "YYYY-MM-DD"
  const [year, month, day] = dateString.split('-').map(Number);
  // Create date in local timezone (month is 0-indexed)
  return new Date(year, month - 1, day);
};