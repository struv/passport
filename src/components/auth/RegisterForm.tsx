import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { db } from '../../utils/firebase';
import { useAuth } from '../../context/AuthContext';
import { PRACTICE_CODE, VISIT_TYPES, VACCINES } from '../../utils/constants';
import { isValidDOB, parseLocalDate } from '../../utils/dateHelpers';
import { Input } from '../shared/Input';
import { Button } from '../shared/Button';
import { Card } from '../shared/Card';

interface FormData {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  practiceCode: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  dateOfBirth?: string;
  practiceCode?: string;
  general?: string;
}

export const RegisterForm: React.FC = () => {
  const navigate = useNavigate();
  const { signInAnonymous } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    practiceCode: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    } else {
      const dob = parseLocalDate(formData.dateOfBirth);
      if (!isValidDOB(dob)) {
        newErrors.dateOfBirth = 'Date of birth must be within the last 24 months';
      }
    }

    if (formData.practiceCode !== PRACTICE_CODE) {
      newErrors.practiceCode = 'Invalid practice code';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      // Sign in anonymously
      const user = await signInAnonymous();

      // Initialize visits array
      const visits = VISIT_TYPES.map(visitType => ({
        visitType: visitType.id,
        completed: false,
        dateCompleted: null,
        measurements: {
          weight: '',
          height: '',
          headCircumference: ''
        },
        notes: ''
      }));

      // Initialize immunizations array
      const immunizations = VACCINES.map(vaccine => ({
        vaccine: vaccine.name,
        dosesRequired: vaccine.doses,
        dosesCompleted: 0,
        doses: Array(vaccine.doses).fill(null).map(() => ({
          date: null,
          lotNumber: ''
        }))
      }));

      // Create child document
      const docRef = await addDoc(collection(db, 'children'), {
        userId: user.uid,
        childName: `${formData.firstName} ${formData.lastName}`,
        dateOfBirth: Timestamp.fromDate(parseLocalDate(formData.dateOfBirth)),
        practiceCode: formData.practiceCode,
        createdAt: Timestamp.now(),
        personalInfo: {
          birthWeight: '',
          birthLength: '',
          headCircumference: '',
          bloodType: '',
          allergies: '',
          pediatrician: '',
          practiceName: '',
          parent1: '',
          parent2: ''
        },
        visits,
        immunizations
      });

      // Store childId in localStorage
      localStorage.setItem('currentChildId', docRef.id);

      navigate('/dashboard');
    } catch (error) {
      console.error('Registration error:', error);
      setErrors({ general: 'Registration failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="min-h-screen pattern-dots flex items-center justify-center p-4" style={{ background: 'var(--surface-1)' }}>
      <Card className="w-full max-w-md card-vignette" shine>
        <div className="text-center mb-6">
          <h1 className="text-2xl font-serif font-bold text-engraved mb-2">
            Register Your Child
          </h1>
          <p className="text-premium" style={{ color: 'var(--text-primary)' }}>
            Create a health passport for your little one
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            name="firstName"
            label="Child's First Name"
            value={formData.firstName}
            onChange={handleChange}
            error={errors.firstName}
            required
          />

          <Input
            name="lastName"
            label="Child's Last Name"
            value={formData.lastName}
            onChange={handleChange}
            error={errors.lastName}
            required
          />

          <Input
            name="dateOfBirth"
            label="Date of Birth"
            type="date"
            value={formData.dateOfBirth}
            onChange={handleChange}
            error={errors.dateOfBirth}
            required
          />

          <Input
            name="practiceCode"
            label="Practice Code"
            value={formData.practiceCode}
            onChange={handleChange}
            error={errors.practiceCode}
            placeholder="Enter practice code"
            required
          />

          {errors.general && (
            <div className="text-center" style={{ color: 'var(--error)' }}>
              <p className="text-sm text-premium">{errors.general}</p>
            </div>
          )}

          <Button
            type="submit"
            variant="primary"
            loading={loading}
            className="w-full"
          >
            Create Health Passport
          </Button>
        </form>

        <div className="text-center mt-6">
          <p className="text-premium" style={{ color: 'var(--text-primary)' }}>
            Already have an account?{' '}
            <button
              onClick={() => navigate('/login')}
              className="text-premium hover:underline transition-all duration-300"
              style={{ color: 'var(--accent)' }}
            >
              Sign in here
            </button>
          </p>
        </div>
      </Card>
    </div>
  );
};