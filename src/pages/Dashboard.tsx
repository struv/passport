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
    <div className="min-h-screen" style={{ background: 'var(--surface-1)' }}>
      {/* Header */}
      <header className="passport-card pattern-plus border-0 rounded-none border-b-2" style={{ borderColor: 'var(--border-light)' }}>
        <div className="container mx-auto flex justify-between items-center p-4">
          <div className="flex items-center">
            <Heart className="h-8 w-8 mr-3 drop-shadow-md" style={{ color: 'var(--primary)' }} />
            <h1 className="text-2xl font-serif font-bold text-engraved">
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
          <h2 className="text-3xl font-serif font-bold text-engraved mb-4">
            Welcome to Your Dashboard
          </h2>
          <p className="text-lg text-premium" style={{ color: 'var(--text-primary)' }}>
            Your child's health passport has been created successfully!
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="text-center p-6 float-animation" interactive shine>
            <Calendar className="h-12 w-12 mx-auto mb-4 drop-shadow-md" style={{ color: 'var(--primary)' }} />
            <h3 className="text-xl font-serif font-semibold mb-2 text-engraved">Well-Child Visits</h3>
            <p className="text-3xl font-bold mb-2 text-premium" style={{ color: 'var(--accent)' }}>0/11</p>
            <p className="badge-pending inline-block">Visits Completed</p>
          </Card>

          <Card className="text-center p-6 float-animation" interactive shine>
            <Shield className="h-12 w-12 mx-auto mb-4 drop-shadow-md" style={{ color: 'var(--success)' }} />
            <h3 className="text-xl font-serif font-semibold mb-2 text-engraved">Immunizations</h3>
            <p className="text-3xl font-bold mb-2 text-premium" style={{ color: 'var(--accent)' }}>0/8</p>
            <p className="badge-pending inline-block">Vaccines Started</p>
          </Card>

          <Card className="text-center p-6 float-animation" interactive shine>
            <Heart className="h-12 w-12 mx-auto mb-4 drop-shadow-md" style={{ color: 'var(--warning)' }} />
            <h3 className="text-xl font-serif font-semibold mb-2 text-engraved">Next Visit</h3>
            <p className="text-lg font-medium mb-2 text-premium" style={{ color: 'var(--accent)' }}>Newborn</p>
            <p className="badge-pending inline-block">Upcoming</p>
          </Card>
        </div>

        {/* Coming Soon Notice */}
        <Card className="text-center p-8 card-vignette" shine>
          <div className="max-w-2xl mx-auto">
            <Heart className="h-16 w-16 mx-auto mb-6 drop-shadow-lg" style={{ color: 'var(--primary)' }} />
            <h3 className="text-2xl font-serif font-bold text-engraved mb-4">
              More Features Coming Soon!
            </h3>
            <p className="text-lg mb-6 text-premium" style={{ color: 'var(--text-primary)' }}>
              We're building an amazing experience for you. Soon you'll be able to:
            </p>
            <ul className="text-left space-y-2 mb-8 text-premium" style={{ color: 'var(--text-primary)' }}>
              <li>• Scan QR codes at clinic visits</li>
              <li>• Track all immunizations and doses</li>
              <li>• Record measurements and notes</li>
              <li>• View complete visit history</li>
              <li>• Manage personal information</li>
            </ul>
            <p className="text-premium" style={{ color: 'var(--text-primary)' }}>
              Thank you for being an early user of the Pediatric Health Passport!
            </p>
          </div>
        </Card>
      </main>
    </div>
  );
};