import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/shared/Card';
import { Button } from '../components/shared/Button';
import { Heart, Calendar, Shield, Smartphone } from 'lucide-react';

export const Landing: React.FC = () => {
  return (
    <div className="min-h-screen passport-cover pattern-dots">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center text-white mb-12">
          <div className="flex justify-center items-center mb-6">
            <Heart className="h-12 w-12 mr-3 drop-shadow-lg" />
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-premium drop-shadow-lg">
              Pediatric Health Passport
            </h1>
          </div>
          <p className="text-xl opacity-90 max-w-2xl mx-auto text-premium">
            Track your child's health journey from birth to 24 months with our easy-to-use digital passport
          </p>
        </header>

        {/* Hero Section */}
        <div className="max-w-4xl mx-auto mb-12">
          <Card className="text-center p-8 card-vignette" shine>
            <div className="mb-8">
              <div className="passport-card w-32 h-32 mx-auto mb-6 flex items-center justify-center overflow-hidden">
                <img
                  src="/img/biometric-passport-icon.png"
                  alt="Biometric Passport"
                  className="w-full h-full object-contain"
                />
              </div>
              <h2 className="text-3xl font-serif font-bold text-engraved mb-4">
                Your Child's Health in Your Hands
              </h2>
              <p className="text-lg mb-8" style={{ color: 'var(--text-primary)' }}>
                Never miss a well-child visit or immunization. Our digital passport helps you stay on track
                with your pediatrician's recommendations.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register">
                <Button variant="primary" className="w-full sm:w-auto">
                  Get Started
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="secondary" className="w-full sm:w-auto">
                  Returning Family
                </Button>
              </Link>
            </div>
          </Card>
        </div>

        {/* Features */}
        <div className="max-w-6xl mx-auto mb-12">
          <h3 className="text-2xl font-serif font-bold text-white text-center mb-8 text-engraved">
            Why Choose Our Health Passport?
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="text-center p-6 float-animation" interactive shine>
              <Calendar className="h-12 w-12 mx-auto mb-4 drop-shadow-md" style={{ color: 'var(--primary)' }} />
              <h4 className="text-xl font-serif font-semibold mb-3 text-engraved">Track Visits</h4>
              <p style={{ color: 'var(--text-primary)' }}>
                Keep track of all 11 well-child visits from newborn to 24 months with easy QR code scanning.
              </p>
            </Card>

            <Card className="text-center p-6 float-animation" interactive shine>
              <Shield className="h-12 w-12 mx-auto mb-4 drop-shadow-md" style={{ color: 'var(--success)' }} />
              <h4 className="text-xl font-serif font-semibold mb-3 text-engraved">Monitor Immunizations</h4>
              <p style={{ color: 'var(--text-primary)' }}>
                Track all vaccinations and doses to ensure your child stays protected and up-to-date.
              </p>
            </Card>

            <Card className="text-center p-6 float-animation" interactive shine>
              <Smartphone className="h-12 w-12 mx-auto mb-4 drop-shadow-md" style={{ color: 'var(--warning)' }} />
              <h4 className="text-xl font-serif font-semibold mb-3 text-engraved">Mobile Ready</h4>
              <p style={{ color: 'var(--text-primary)' }}>
                Access your child's health information anywhere with our mobile-friendly progressive web app.
              </p>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center text-white/90 mt-16">
          <div className="border-t border-white/30 pt-8">
            <p className="mb-2 text-premium">Powered by KT Pediatrics</p>
            <p className="text-sm text-engraved">Practice Code: KTDOC2025</p>
          </div>
        </footer>
      </div>
    </div>
  );
};