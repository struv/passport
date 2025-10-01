import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Activity, Award, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../utils/firebase';
import { Child } from '../types';
import { Loading } from '../components/shared/Loading';
import { useNavigate } from 'react-router-dom';

const StampEffect: React.FC<{ show: boolean }> = ({ show }) => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (show) {
      setAnimate(true);
      const timer = setTimeout(() => setAnimate(false), 600);
      return () => clearTimeout(timer);
    }
  }, [show]);

  if (!show) return null;

  return (
    <div className={`absolute inset-0 pointer-events-none ${animate ? 'animate-stamp' : ''}`}>
      <div className="absolute top-4 right-4 w-32 h-32 border-4 border-red-600 rounded-full flex items-center justify-center transform -rotate-12 opacity-70">
        <div className="text-center">
          <div className="text-red-600 font-bold text-xs">KIDS & TEENS</div>
          <div className="text-red-600 font-bold text-xs">MEDICAL GROUP</div>
          <div className="text-red-600 text-[10px] mt-1">{new Date().toLocaleDateString()}</div>
        </div>
      </div>
    </div>
  );
};

const ProgressBar: React.FC<{ completed: number; total: number; label: string }> = ({ completed, total, label }) => {
  const percentage = (completed / total) * 100;
  return (
    <div className="mb-4">
      <div className="flex justify-between text-sm mb-1">
        <span className="font-semibold">{label}</span>
        <span className="text-gray-600">{completed}/{total}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div
          className="bg-gradient-to-r from-purple-500 to-purple-600 h-full rounded-full transition-all duration-500 flex items-center justify-end pr-1"
          style={{ width: `${percentage}%` }}
        >
          {percentage === 100 && <Award className="w-3 h-3 text-white" />}
        </div>
      </div>
    </div>
  );
};

const CoverPage: React.FC<{ childName: string }> = ({ childName }) => (
  <div className="w-full h-full bg-gradient-to-br from-purple-400 via-purple-500 to-purple-600 flex flex-col items-center justify-center p-8 relative overflow-hidden">
    <div className="absolute inset-0 opacity-10">
      <div className="absolute top-10 left-10 w-40 h-40 bg-white rounded-full"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-white rounded-full"></div>
    </div>
    <div className="relative z-10 text-center">
      <h1 className="text-5xl font-bold text-gray-900 mb-6">Newborn Passport</h1>
      <div className="mb-8">
        <svg viewBox="0 0 400 200" className="w-64 h-32 mx-auto">
          <text x="200" y="60" textAnchor="middle" className="text-4xl font-script" fill="#1a1a1a">Kids & Teens</text>
          <g transform="translate(200, 100)">
            <circle cx="-40" cy="0" r="15" fill="#4ade80"/>
            <circle cx="-20" cy="-10" r="12" fill="#60a5fa"/>
            <circle cx="0" cy="0" r="15" fill="#f97316"/>
            <circle cx="20" cy="-10" r="12" fill="#fbbf24"/>
            <circle cx="40" cy="0" r="15" fill="#a78bfa"/>
          </g>
          <path d="M 120 120 Q 200 100 280 120" fill="none" stroke="#eab308" strokeWidth="3"/>
          <text x="200" y="150" textAnchor="middle" className="text-xl font-bold" fill="#eab308">MEDICAL</text>
          <text x="200" y="175" textAnchor="middle" className="text-xl font-bold" fill="#eab308">GROUP</text>
        </svg>
      </div>
      <p className="text-xl font-semibold text-gray-800 mb-8">Birth to 24 Months</p>
      <div className="border-t-2 border-b-2 border-dashed border-gray-800 py-4 px-8 mb-6">
        <p className="text-sm text-gray-700 mb-1">Patient's Name</p>
        <p className="text-2xl font-bold text-gray-900">{childName}</p>
      </div>
      <div className="w-20 h-14 mx-auto flex items-center justify-center">
        <img
          src="/img/biometric-passport-icon.png"
          alt="Biometric Passport Icon"
          className="w-full h-full object-contain"
        />
      </div>
    </div>
  </div>
);

const PersonalInfoPage: React.FC<{ childData: Child }> = ({ childData }) => (
  <div className="w-full h-full bg-white p-8 overflow-y-auto">
    <h2 className="text-3xl font-bold text-purple-600 mb-6 border-b-4 border-purple-200 pb-2">Personal Information</h2>

    <div className="grid grid-cols-3 gap-6 mb-6">
      <div className="col-span-2">
        <div className="mb-4">
          <label className="text-sm font-semibold text-gray-600">Full Name</label>
          <p className="text-lg font-bold text-gray-900">{childData.childName}</p>
        </div>
        <div className="mb-4">
          <label className="text-sm font-semibold text-gray-600">Date of Birth</label>
          <p className="text-lg text-gray-900">
            {childData.dateOfBirth instanceof Date
              ? childData.dateOfBirth.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
              : new Date(childData.dateOfBirth).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>
      <div className="col-span-1">
        <div className="w-full aspect-square bg-gray-100 border-4 border-gray-300 rounded-lg flex items-center justify-center">
          <div className="text-center text-gray-400">
            <Calendar className="w-12 h-12 mx-auto mb-2" />
            <p className="text-xs">2" x 2"<br/>Photo</p>
          </div>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-3 gap-4 mb-6">
      <div className="bg-purple-50 p-4 rounded-lg">
        <label className="text-xs font-semibold text-purple-600">Birth Weight</label>
        <p className="text-lg font-bold text-gray-900">{childData.personalInfo.birthWeight || 'Not recorded'}</p>
      </div>
      <div className="bg-purple-50 p-4 rounded-lg">
        <label className="text-xs font-semibold text-purple-600">Birth Length</label>
        <p className="text-lg font-bold text-gray-900">{childData.personalInfo.birthLength || 'Not recorded'}</p>
      </div>
      <div className="bg-purple-50 p-4 rounded-lg">
        <label className="text-xs font-semibold text-purple-600">Head Circumference</label>
        <p className="text-lg font-bold text-gray-900">{childData.personalInfo.headCircumference || 'Not recorded'}</p>
      </div>
    </div>

    <div className="grid grid-cols-2 gap-4 mb-6">
      <div>
        <label className="text-sm font-semibold text-gray-600">Blood Type</label>
        <p className="text-lg font-bold text-red-600">{childData.personalInfo.bloodType || 'Not recorded'}</p>
      </div>
      <div>
        <label className="text-sm font-semibold text-gray-600">Pediatrician</label>
        <p className="text-lg text-gray-900">{childData.personalInfo.pediatrician || 'Not recorded'}</p>
        <p className="text-sm text-gray-600">{childData.personalInfo.practiceName || ''}</p>
      </div>
    </div>

    <div className="mb-6">
      <label className="text-sm font-semibold text-gray-600">Known Allergies</label>
      <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4 mt-2">
        <p className="text-lg text-gray-900">{childData.personalInfo.allergies || 'None known at this time'}</p>
      </div>
    </div>

    <div>
      <label className="text-sm font-semibold text-gray-600">Parent/Guardian Contact</label>
      <p className="text-lg text-gray-900">{childData.personalInfo.parent1 || 'Not recorded'}</p>
      {childData.personalInfo.parent2 && <p className="text-lg text-gray-900">{childData.personalInfo.parent2}</p>}
    </div>
  </div>
);

const ImmunizationPage: React.FC<{ immunizations: Child['immunizations'] }> = ({ immunizations }) => {
  const totalDoses = immunizations.reduce((sum, v) => sum + v.dosesRequired, 0);
  const completedDoses = immunizations.reduce((sum, v) => sum + v.dosesCompleted, 0);

  return (
    <div className="w-full h-full bg-white p-8 overflow-y-auto">
      <h2 className="text-3xl font-bold text-purple-600 mb-4 border-b-4 border-purple-200 pb-2">Immunization Record</h2>

      <ProgressBar completed={completedDoses} total={totalDoses} label="Overall Vaccination Progress" />

      <div className="space-y-6">
        {immunizations.map((vaccine, idx) => (
          <div key={idx} className="border-2 border-gray-200 rounded-lg p-4 bg-gray-50">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-xl font-bold text-gray-800">{vaccine.vaccine}</h3>
              <span className="text-sm font-semibold text-purple-600">
                {vaccine.dosesCompleted}/{vaccine.dosesRequired} doses
              </span>
            </div>

            <div className="grid grid-cols-4 gap-3">
              {vaccine.doses.map((dose, doseIdx) => (
                <div key={doseIdx} className={`p-3 rounded-lg ${dose.date ? 'bg-green-100 border-2 border-green-400' : 'bg-white border-2 border-gray-300'}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-gray-600">Dose {doseIdx + 1}</span>
                    {dose.date && (
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                  {dose.date && (
                    <>
                      <p className="text-xs text-gray-700 mb-1">
                        {dose.date instanceof Date
                          ? dose.date.toLocaleDateString('en-US')
                          : new Date(dose.date).toLocaleDateString('en-US')}
                      </p>
                      <div className="mt-2 relative">
                        <div className="w-full h-12 border-2 border-red-400 border-dashed rounded flex items-center justify-center transform -rotate-3">
                          <span className="text-[8px] font-bold text-red-500">CLINIC STAMP</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const VisitMenuPage: React.FC<{ visits: Child['visits']; onSelectVisit: (idx: number) => void }> = ({ visits, onSelectVisit }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const completedVisits = visits.filter(v => v.completed).length;

  const visitLabels: Record<string, string> = {
    'newborn': 'NEWBORN',
    '3-5days': '3-5 DAYS',
    '2weeks': '2 WEEKS',
    '2months': '2 MONTHS',
    '4months': '4 MONTHS',
    '6months': '6 MONTHS',
    '9months': '9 MONTHS',
    '12months': '12 MONTHS',
    '15months': '15 MONTHS',
    '18months': '18 MONTHS',
    '24months': '24 MONTHS'
  };

  return (
    <div className="w-full h-full bg-white p-8 overflow-y-auto">
      <h2 className="text-3xl font-bold text-purple-600 mb-4 border-b-4 border-purple-200 pb-2">Well-Child Visit Schedule</h2>

      <ProgressBar completed={completedVisits} total={visits.length} label="Visits Completed" />

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-green-50 p-4 rounded-lg text-center">
          <p className="text-sm text-gray-600">Completed</p>
          <p className="text-3xl font-bold text-green-600">{completedVisits}</p>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg text-center">
          <p className="text-sm text-gray-600">Remaining</p>
          <p className="text-3xl font-bold text-blue-600">{visits.length - completedVisits}</p>
        </div>
      </div>

      <div className="space-y-3">
        {visits.map((visit, idx) => (
          <div
            key={idx}
            className={`relative border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 ${
              visit.completed
                ? 'border-green-400 bg-green-50 hover:bg-green-100 hover:shadow-lg'
                : 'border-gray-300 bg-gray-50 hover:bg-gray-100 hover:shadow-lg'
            }`}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
            onClick={() => onSelectVisit(idx)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                  visit.completed ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'
                }`}>
                  {visit.completed ? '✓' : idx + 1}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{visitLabels[visit.visitType]} Visit</h3>
                  {visit.completed && visit.dateCompleted && (
                    <p className="text-sm text-gray-600">
                      {visit.dateCompleted instanceof Date
                        ? visit.dateCompleted.toLocaleDateString('en-US')
                        : new Date(visit.dateCompleted).toLocaleDateString('en-US')}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                {visit.completed && (
                  <div className="w-16 h-16 border-2 border-red-400 rounded-full flex items-center justify-center transform -rotate-12 bg-red-50">
                    <span className="text-[8px] font-bold text-red-500">STAMP</span>
                  </div>
                )}
                <ChevronRight className="w-6 h-6 text-gray-400" />
              </div>
            </div>

            {hoveredIndex === idx && visit.completed && (
              <div className="mt-3 pt-3 border-t border-gray-300 grid grid-cols-3 gap-2 animate-fadeIn">
                <div className="bg-white p-2 rounded text-center">
                  <p className="text-xs text-gray-500">Weight</p>
                  <p className="text-sm font-semibold text-gray-800">{visit.measurements.weight || 'N/A'}</p>
                </div>
                <div className="bg-white p-2 rounded text-center">
                  <p className="text-xs text-gray-500">Height</p>
                  <p className="text-sm font-semibold text-gray-800">{visit.measurements.height || 'N/A'}</p>
                </div>
                <div className="bg-white p-2 rounded text-center">
                  <p className="text-xs text-gray-500">Head</p>
                  <p className="text-sm font-semibold text-gray-800">{visit.measurements.headCircumference || 'N/A'}</p>
                </div>
              </div>
            )}

            {hoveredIndex === idx && !visit.completed && (
              <div className="mt-3 pt-3 border-t border-gray-300 animate-fadeIn">
                <p className="text-sm text-gray-500 italic">Visit not yet completed - scheduled during appointment</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const VisitPage: React.FC<{ visit: Child['visits'][0]; isLast: boolean }> = ({ visit, isLast }) => {
  const [showStamp, setShowStamp] = useState(false);

  const visitLabels: Record<string, string> = {
    'newborn': 'NEWBORN',
    '3-5days': '3-5 DAYS',
    '2weeks': '2 WEEKS',
    '2months': '2 MONTHS',
    '4months': '4 MONTHS',
    '6months': '6 MONTHS',
    '9months': '9 MONTHS',
    '12months': '12 MONTHS',
    '15months': '15 MONTHS',
    '18months': '18 MONTHS',
    '24months': '24 MONTHS'
  };

  useEffect(() => {
    if (visit.completed) {
      const timer = setTimeout(() => setShowStamp(true), 300);
      return () => clearTimeout(timer);
    }
  }, [visit.completed]);

  return (
    <div className="w-full h-full bg-white p-8 overflow-y-auto relative">
      {visit.completed && <StampEffect show={showStamp} />}

      <div className="mb-6 relative">
        <div className="flex justify-between items-start">
          <h2 className="text-4xl font-bold text-purple-600">{visitLabels[visit.visitType]} Visit</h2>
          {visit.completed && visit.dateCompleted && (
            <div className="w-28 h-28 border-4 border-red-500 rounded-full flex items-center justify-center transform -rotate-12 bg-red-50">
              <div className="text-center">
                <div className="text-red-600 font-bold text-[10px]">KIDS & TEENS</div>
                <div className="text-red-600 font-bold text-[10px]">MEDICAL</div>
                <div className="text-red-600 text-[8px] mt-1">
                  {visit.dateCompleted instanceof Date
                    ? visit.dateCompleted.toLocaleDateString('en-US')
                    : new Date(visit.dateCompleted).toLocaleDateString('en-US')}
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="h-1 bg-gradient-to-r from-purple-600 to-purple-300 rounded-full mt-2"></div>
      </div>

      {visit.completed ? (
        <>
          <div className="bg-purple-50 rounded-lg p-4 mb-6">
            <div className="flex items-center mb-3">
              <Calendar className="w-5 h-5 text-purple-600 mr-2" />
              <span className="font-semibold text-gray-700">
                Visit Date: {visit.dateCompleted instanceof Date
                  ? visit.dateCompleted.toLocaleDateString('en-US')
                  : visit.dateCompleted ? new Date(visit.dateCompleted).toLocaleDateString('en-US') : 'Not recorded'}
              </span>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
              <Activity className="w-5 h-5 mr-2 text-purple-600" />
              Measurements
            </h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg text-center">
                <p className="text-xs text-gray-600 mb-1">Weight</p>
                <p className="text-2xl font-bold text-blue-600">{visit.measurements.weight || 'Not recorded'}</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <p className="text-xs text-gray-600 mb-1">Height</p>
                <p className="text-2xl font-bold text-green-600">{visit.measurements.height || 'Not recorded'}</p>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg text-center">
                <p className="text-xs text-gray-600 mb-1">Head Circumference</p>
                <p className="text-2xl font-bold text-orange-600">{visit.measurements.headCircumference || 'Not recorded'}</p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-800 mb-3">Provider Notes</h3>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
              <p className="text-gray-800 leading-relaxed">{visit.notes || 'No notes recorded'}</p>
            </div>
          </div>

          {isLast && (
            <div className="mt-6 bg-gradient-to-r from-yellow-400 to-orange-400 p-6 rounded-lg text-center">
              <Award className="w-16 h-16 text-white mx-auto mb-3" />
              <h3 className="text-2xl font-bold text-white mb-2">🎉 Passport Complete! 🎉</h3>
              <p className="text-white">Congratulations on completing all well-child visits for the first 24 months!</p>
            </div>
          )}
        </>
      ) : (
        <div className="flex flex-col items-center justify-center h-96">
          <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mb-6">
            <Calendar className="w-16 h-16 text-gray-300" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-400 mb-2">Visit Not Yet Completed</h3>
          <p className="text-gray-500">This visit will be recorded during your scheduled appointment.</p>
        </div>
      )}
    </div>
  );
};

export const Passport: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [selectedVisit, setSelectedVisit] = useState<number | null>(null);
  const [childData, setChildData] = useState<Child | null>(null);
  const [loading, setLoading] = useState(true);
  const totalPages = 4;

  useEffect(() => {
    const fetchChildData = async () => {
      if (!user?.uid) return;

      try {
        const childDoc = await getDoc(doc(db, 'children', user.uid));
        if (childDoc.exists()) {
          const data = childDoc.data() as Child;
          setChildData({
            ...data,
            id: childDoc.id,
            dateOfBirth: data.dateOfBirth instanceof Date ? data.dateOfBirth : (data.dateOfBirth as any).toDate(),
            createdAt: data.createdAt instanceof Date ? data.createdAt : (data.createdAt as any).toDate(),
            visits: data.visits.map(v => ({
              ...v,
              dateCompleted: v.dateCompleted ? (v.dateCompleted instanceof Date ? v.dateCompleted : (v.dateCompleted as any).toDate()) : null
            })),
            immunizations: data.immunizations.map(imm => ({
              ...imm,
              doses: imm.doses.map(d => ({
                ...d,
                date: d.date ? (d.date instanceof Date ? d.date : (d.date as any).toDate()) : null
              }))
            }))
          });
        }
      } catch (error) {
        console.error('Error fetching child data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchChildData();
  }, [user]);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 0 && newPage < totalPages && !isFlipping) {
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(newPage);
        setTimeout(() => setIsFlipping(false), 800);
      }, 100);
    }
  };

  const handleSelectVisit = (visitIndex: number) => {
    setSelectedVisit(visitIndex);
  };

  const handleBackToMenu = () => {
    setSelectedVisit(null);
  };

  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };

  const renderPage = () => {
    if (!childData) return null;

    if (currentPage === 0) return <CoverPage childName={childData.childName} />;
    if (currentPage === 1) return <PersonalInfoPage childData={childData} />;
    if (currentPage === 2) return <ImmunizationPage immunizations={childData.immunizations} />;
    if (currentPage === 3) return <VisitMenuPage visits={childData.visits} onSelectVisit={handleSelectVisit} />;
  };

  if (loading) {
    return <Loading message="Loading your passport..." />;
  }

  if (!childData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">No child data found</p>
          <button onClick={handleBackToDashboard} className="text-purple-600 hover:underline">
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-8">
      <style>{`
        @keyframes stamp {
          0% { transform: scale(0) rotate(-45deg); opacity: 0; }
          50% { transform: scale(1.2) rotate(-15deg); opacity: 1; }
          100% { transform: scale(1) rotate(-12deg); opacity: 0.7; }
        }
        .animate-stamp {
          animation: stamp 0.6s ease-out;
        }
        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(-10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        @keyframes slideIn {
          0% { transform: translateX(100%); opacity: 0; }
          100% { transform: translateX(0); opacity: 1; }
        }
        .animate-slideIn {
          animation: slideIn 0.4s ease-out;
        }

        .page-flip-forward {
          animation: pageFlipForward 0.8s cubic-bezier(0.645, 0.045, 0.355, 1) forwards;
        }

        @keyframes pageFlipForward {
          0% {
            transform: perspective(2500px) rotateY(0deg);
            box-shadow: 0 10px 40px rgba(0,0,0,0.15);
          }
          50% {
            transform: perspective(2500px) rotateY(-90deg) translateZ(50px);
            box-shadow: -20px 10px 60px rgba(0,0,0,0.35);
          }
          100% {
            transform: perspective(2500px) rotateY(-180deg);
            box-shadow: 0 10px 40px rgba(0,0,0,0.15);
          }
        }
      `}</style>

      <div className="max-w-5xl w-full">
        <button
          onClick={handleBackToDashboard}
          className="mb-4 flex items-center gap-2 text-purple-600 hover:text-purple-700 font-semibold"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to Dashboard
        </button>

        {selectedVisit === null ? (
          <>
            <div className="mb-6 flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Digital Newborn Passport</h1>
                <p className="text-gray-600">{childData.childName}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Page {currentPage + 1} of {totalPages}</p>
                <div className="w-48 bg-gray-300 rounded-full h-2 mt-2">
                  <div
                    className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentPage + 1) / totalPages) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="relative" style={{ perspective: '2500px' }}>
              <div className="relative bg-gray-800 rounded-3xl shadow-2xl p-2" style={{ height: '700px' }}>
                <div
                  className={`bg-white rounded-2xl overflow-hidden h-full ${isFlipping ? 'page-flip-forward' : ''}`}
                  style={{
                    transformStyle: 'preserve-3d',
                    transformOrigin: 'center'
                  }}
                >
                  {renderPage()}
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-between items-center">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 0 || isFlipping}
                className="flex items-center px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-purple-700 transition-all"
              >
                <ChevronLeft className="w-5 h-5 mr-2" />
                Previous
              </button>

              <div className="flex gap-2">
                {Array.from({ length: totalPages }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => handlePageChange(idx)}
                    disabled={isFlipping}
                    className={`w-3 h-3 rounded-full transition-all ${currentPage === idx ? 'bg-purple-600 w-8' : 'bg-gray-300 hover:bg-gray-400'}`}
                  />
                ))}
              </div>

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages - 1 || isFlipping}
                className="flex items-center px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-purple-700 transition-all"
              >
                Next
                <ChevronRight className="w-5 h-5 ml-2" />
              </button>
            </div>
          </>
        ) : (
          <div className="animate-slideIn">
            <div className="mb-6">
              <button
                onClick={handleBackToMenu}
                className="flex items-center px-6 py-3 bg-gray-700 text-white rounded-lg font-semibold hover:bg-gray-800 transition-all mb-4"
              >
                <ChevronLeft className="w-5 h-5 mr-2" />
                Back to Visit Menu
              </button>
              <h1 className="text-3xl font-bold text-gray-800">Visit Details</h1>
              <p className="text-gray-600">{childData.childName}</p>
            </div>

            <div className="relative bg-gray-800 rounded-3xl shadow-2xl p-2">
              <div className="bg-white rounded-2xl overflow-hidden" style={{ height: '700px' }}>
                <VisitPage
                  visit={childData.visits[selectedVisit]}
                  isLast={selectedVisit === childData.visits.length - 1 && childData.visits[selectedVisit].completed}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};