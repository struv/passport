import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/shared/Button';
import { Card } from '../components/shared/Card';
import { Heart, Calendar, Shield, LogOut } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { signOut } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 p-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <Heart className="h-8 w-8 text-indigo-800 mr-3" />
            <h1 className="text-2xl font-serif font-bold text-gray-800">
              Health Passport
            </h1>
          </div>
          <Button
            variant="secondary"
            onClick={handleLogout}
            className="flex items-center gap-2"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-serif font-bold text-gray-800 mb-4">
            Welcome to Your Dashboard
          </h2>
          <p className="text-lg text-gray-600">
            Your child's health passport has been created successfully!
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="text-center p-6">
            <Calendar className="h-12 w-12 text-indigo-800 mx-auto mb-4" />
            <h3 className="text-xl font-serif font-semibold mb-2">Well-Child Visits</h3>
            <p className="text-3xl font-bold text-gray-800 mb-2">0/11</p>
            <p className="text-gray-600">Visits Completed</p>
          </Card>

          <Card className="text-center p-6">
            <Shield className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
            <h3 className="text-xl font-serif font-semibold mb-2">Immunizations</h3>
            <p className="text-3xl font-bold text-gray-800 mb-2">0/8</p>
            <p className="text-gray-600">Vaccines Started</p>
          </Card>

          <Card className="text-center p-6">
            <Heart className="h-12 w-12 text-amber-500 mx-auto mb-4" />
            <h3 className="text-xl font-serif font-semibold mb-2">Next Visit</h3>
            <p className="text-lg font-medium text-gray-800 mb-2">Newborn</p>
            <p className="text-gray-600">Upcoming</p>
          </Card>
        </div>

        {/* Coming Soon Notice */}
        <Card className="text-center p-8">
          <div className="max-w-2xl mx-auto">
            <Heart className="h-16 w-16 text-indigo-800 mx-auto mb-6" />
            <h3 className="text-2xl font-serif font-bold text-gray-800 mb-4">
              More Features Coming Soon!
            </h3>
            <p className="text-lg text-gray-600 mb-6">
              We're building an amazing experience for you. Soon you'll be able to:
            </p>
            <ul className="text-left text-gray-600 space-y-2 mb-8">
              <li>• Scan QR codes at clinic visits</li>
              <li>• Track all immunizations and doses</li>
              <li>• Record measurements and notes</li>
              <li>• View complete visit history</li>
              <li>• Manage personal information</li>
            </ul>
            <p className="text-gray-600">
              Thank you for being an early user of the Pediatric Health Passport!
            </p>
          </div>
        </Card>
      </main>
    </div>
  );
};