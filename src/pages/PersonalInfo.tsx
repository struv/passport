import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../utils/firebase';
import { useAuth } from '../context/AuthContext';
import { Child } from '../types';
import { Input } from '../components/shared/Input';
import { Button } from '../components/shared/Button';
import { Card } from '../components/shared/Card';
import { Loading } from '../components/shared/Loading';
import { Heart, Save, ChevronLeft } from 'lucide-react';

interface PersonalInfoFormData {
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

export const PersonalInfo: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [childName, setChildName] = useState('');
  const [formData, setFormData] = useState<PersonalInfoFormData>({
    birthWeight: '',
    birthLength: '',
    headCircumference: '',
    bloodType: '',
    allergies: '',
    pediatrician: '',
    practiceName: '',
    parent1: '',
    parent2: ''
  });
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const fetchChildData = async () => {
      if (!user?.uid) return;

      try {
        const childDoc = await getDoc(doc(db, 'children', user.uid));
        if (childDoc.exists()) {
          const data = childDoc.data() as Child;
          setChildName(data.childName);
          setFormData(data.personalInfo);
        }
      } catch (error) {
        console.error('Error fetching child data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchChildData();
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setSuccessMessage(''); // Clear success message when editing
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user?.uid) return;

    setSaving(true);
    setSuccessMessage('');

    try {
      await updateDoc(doc(db, 'children', user.uid), {
        personalInfo: formData
      });

      setSuccessMessage('Personal information saved successfully!');

      // Clear success message after 3 seconds
      setTimeout(() => {
        setSuccessMessage('');
      }, 3000);
    } catch (error) {
      console.error('Error saving personal info:', error);
      alert('Failed to save personal information. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };

  if (loading) {
    return <Loading message="Loading personal information..." />;
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--surface-1)' }}>
      {/* Header */}
      <header className="passport-card pattern-plus border-0 rounded-none border-b-2" style={{ borderColor: 'var(--border-light)' }}>
        <div className="container mx-auto flex justify-between items-center p-4">
          <div className="flex items-center">
            <Heart className="h-8 w-8 mr-3 drop-shadow-md" style={{ color: 'var(--primary)' }} />
            <h1 className="text-2xl font-serif font-bold text-engraved">
              Personal Information
            </h1>
          </div>
          <Button
            variant="secondary"
            onClick={handleBackToDashboard}
            className="flex items-center gap-2"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Card className="max-w-4xl mx-auto p-8 card-vignette" shine>
          <div className="mb-6">
            <h2 className="text-2xl font-serif font-bold text-engraved mb-2">
              {childName}'s Information
            </h2>
            <p className="text-premium" style={{ color: 'var(--text-primary)' }}>
              Update your child's personal and medical information
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Birth Information */}
            <div>
              <h3 className="text-lg font-serif font-semibold text-engraved mb-4 pb-2 border-b-2" style={{ borderColor: 'var(--border-light)' }}>
                Birth Information
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                <Input
                  name="birthWeight"
                  label="Birth Weight"
                  value={formData.birthWeight}
                  onChange={handleChange}
                  placeholder="e.g., 7 lbs 3 oz"
                />
                <Input
                  name="birthLength"
                  label="Birth Length"
                  value={formData.birthLength}
                  onChange={handleChange}
                  placeholder="e.g., 19.5 inches"
                />
                <Input
                  name="headCircumference"
                  label="Head Circumference"
                  value={formData.headCircumference}
                  onChange={handleChange}
                  placeholder="e.g., 13.5 inches"
                />
              </div>
            </div>

            {/* Medical Information */}
            <div>
              <h3 className="text-lg font-serif font-semibold text-engraved mb-4 pb-2 border-b-2" style={{ borderColor: 'var(--border-light)' }}>
                Medical Information
              </h3>
              <div className="space-y-4">
                <Input
                  name="bloodType"
                  label="Blood Type"
                  value={formData.bloodType}
                  onChange={handleChange}
                  placeholder="e.g., O+"
                />
                <div>
                  <label htmlFor="allergies" className="block text-sm font-semibold mb-2 text-premium" style={{ color: 'var(--text-primary)' }}>
                    Known Allergies
                  </label>
                  <textarea
                    id="allergies"
                    name="allergies"
                    value={formData.allergies}
                    onChange={handleChange}
                    placeholder="List any known allergies or write 'None known at this time'"
                    rows={3}
                    className="passport-input w-full px-4 py-3 rounded-lg border-2 focus:ring-2 transition-all duration-300"
                    style={{
                      borderColor: 'var(--border-light)',
                      background: 'var(--surface-2)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Healthcare Provider */}
            <div>
              <h3 className="text-lg font-serif font-semibold text-engraved mb-4 pb-2 border-b-2" style={{ borderColor: 'var(--border-light)' }}>
                Healthcare Provider
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  name="pediatrician"
                  label="Pediatrician Name"
                  value={formData.pediatrician}
                  onChange={handleChange}
                  placeholder="e.g., Dr. Sarah Mitchell"
                />
                <Input
                  name="practiceName"
                  label="Practice Name"
                  value={formData.practiceName}
                  onChange={handleChange}
                  placeholder="e.g., Kids & Teens Medical Group"
                />
              </div>
            </div>

            {/* Parent/Guardian Information */}
            <div>
              <h3 className="text-lg font-serif font-semibold text-engraved mb-4 pb-2 border-b-2" style={{ borderColor: 'var(--border-light)' }}>
                Parent/Guardian Information
              </h3>
              <div className="space-y-4">
                <Input
                  name="parent1"
                  label="Parent/Guardian 1"
                  value={formData.parent1}
                  onChange={handleChange}
                  placeholder="Name and contact information"
                />
                <Input
                  name="parent2"
                  label="Parent/Guardian 2 (Optional)"
                  value={formData.parent2}
                  onChange={handleChange}
                  placeholder="Name and contact information"
                />
              </div>
            </div>

            {/* Success Message */}
            {successMessage && (
              <div className="bg-green-50 border-2 border-green-400 rounded-lg p-4 text-center">
                <p className="text-green-700 font-semibold">{successMessage}</p>
              </div>
            )}

            {/* Submit Button */}
            <div className="flex justify-end pt-4">
              <Button
                type="submit"
                variant="primary"
                loading={saving}
                className="flex items-center gap-2"
              >
                <Save className="h-4 w-4" />
                Save Changes
              </Button>
            </div>
          </form>
        </Card>
      </main>
    </div>
  );
};
