import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, query, where, getDocs, Timestamp } from 'firebase/firestore';
import { db } from '../../utils/firebase';
import { useAuth } from '../../context/AuthContext';
import { PRACTICE_CODE } from '../../utils/constants';
import { parseLocalDate } from '../../utils/dateHelpers';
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

export const LoginForm: React.FC = () => {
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
      // Sign in anonymously FIRST to get authenticated
      await signInAnonymous();

      // Now search for existing child record
      const childName = `${formData.firstName} ${formData.lastName}`;
      const dobInput = parseLocalDate(formData.dateOfBirth);

      console.log('Login attempt:', {
        childName,
        dob: dobInput,
        practiceCode: formData.practiceCode
      });

      // Query by name and practice code only
      const q = query(
        collection(db, 'children'),
        where('childName', '==', childName),
        where('practiceCode', '==', formData.practiceCode)
      );

      const querySnapshot = await getDocs(q);

      console.log('Query results:', querySnapshot.size, 'documents found');

      // Filter results by matching date (ignoring time)
      let matchingDoc = null;
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        const storedDOB = data.dateOfBirth.toDate();

        // Compare only year, month, and day
        if (
          storedDOB.getFullYear() === dobInput.getFullYear() &&
          storedDOB.getMonth() === dobInput.getMonth() &&
          storedDOB.getDate() === dobInput.getDate()
        ) {
          matchingDoc = doc;
        }
      });

      if (!matchingDoc) {
        setErrors({
          general: 'No account found with these details. Please register first.'
        });
        setLoading(false);
        return;
      }

      // Get the child document
      const childId = matchingDoc.id;

      // Store childId in localStorage for the session
      localStorage.setItem('currentChildId', childId);

      // Navigate to dashboard
      navigate('/dashboard');
    } catch (error) {
      console.error('Login error:', error);
      setErrors({ general: 'Login failed. Please try again.' });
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
            Welcome Back
          </h1>
          <p className="text-premium" style={{ color: 'var(--text-primary)' }}>
            Sign in to access your child's health passport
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
            Sign In
          </Button>
        </form>

        <div className="text-center mt-6">
          <p className="text-premium" style={{ color: 'var(--text-primary)' }}>
            Don't have an account?{' '}
            <button
              onClick={() => navigate('/register')}
              className="text-premium hover:underline transition-all duration-300"
              style={{ color: 'var(--accent)' }}
            >
              Register here
            </button>
          </p>
        </div>
      </Card>
    </div>
  );
};