import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/shared/Card';
import { Button } from '../components/shared/Button';
import { Heart, Calendar, Shield, Smartphone } from 'lucide-react';

export const Landing: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-indigo-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center text-white mb-12">
          <div className="flex justify-center items-center mb-6">
            <Heart className="h-12 w-12 mr-3" />
            <h1 className="text-4xl md:text-5xl font-serif font-bold">
              Pediatric Health Passport
            </h1>
          </div>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Track your child's health journey from birth to 24 months with our easy-to-use digital passport
          </p>
        </header>

        {/* Hero Section */}
        <div className="max-w-4xl mx-auto mb-12">
          <Card className="text-center p-8">
            <div className="mb-8">
              <div className="bg-indigo-100 rounded-full w-32 h-32 mx-auto mb-6 flex items-center justify-center">
                <Heart className="h-16 w-16 text-indigo-800" />
              </div>
              <h2 className="text-3xl font-serif font-bold text-gray-800 mb-4">
                Your Child's Health in Your Hands
              </h2>
              <p className="text-lg text-gray-600 mb-8">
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
          <h3 className="text-2xl font-serif font-bold text-white text-center mb-8">
            Why Choose Our Health Passport?
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="text-center p-6">
              <Calendar className="h-12 w-12 text-indigo-800 mx-auto mb-4" />
              <h4 className="text-xl font-serif font-semibold mb-3">Track Visits</h4>
              <p className="text-gray-600">
                Keep track of all 11 well-child visits from newborn to 24 months with easy QR code scanning.
              </p>
            </Card>

            <Card className="text-center p-6">
              <Shield className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <h4 className="text-xl font-serif font-semibold mb-3">Monitor Immunizations</h4>
              <p className="text-gray-600">
                Track all vaccinations and doses to ensure your child stays protected and up-to-date.
              </p>
            </Card>

            <Card className="text-center p-6">
              <Smartphone className="h-12 w-12 text-amber-500 mx-auto mb-4" />
              <h4 className="text-xl font-serif font-semibold mb-3">Mobile Ready</h4>
              <p className="text-gray-600">
                Access your child's health information anywhere with our mobile-friendly progressive web app.
              </p>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center text-white/80 mt-16">
          <div className="border-t border-white/20 pt-8">
            <p className="mb-2">Powered by KT Pediatrics</p>
            <p className="text-sm">Practice Code: KTDOC2025</p>
          </div>
        </footer>
      </div>
    </div>
  );
};