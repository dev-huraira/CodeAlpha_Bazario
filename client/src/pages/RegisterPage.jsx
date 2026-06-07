import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const RegisterPage = () => {
  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col justify-between">
      <Navbar />
      <div className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full bg-white border border-borderCustom rounded-xl shadow-card p-10 text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary text-3xl mx-auto mb-6">
            📝
          </div>
          <h2 className="text-page font-bold text-textPrimary mb-2 tracking-tight">Register</h2>
          <p className="text-textSecondary text-body-sm mb-6">Create your new Bazario account</p>
          
          <div className="text-left bg-gray-50 border border-borderCustom rounded-lg p-4 mb-6 text-body-sm text-textSecondary leading-relaxed">
            Registration form with user validation, address selection, and initial profile creation will be implemented in the authentication sprint.
          </div>

          <p className="text-textSecondary text-body font-medium mb-6">— Coming in next sprint —</p>
          
          <div className="border-t border-borderCustom pt-4">
            <span className="text-body-sm text-textSecondary">Already have an account? </span>
            <Link to="/login" className="text-body-sm text-primary hover:text-primaryHover font-semibold transition-colors">
              Login here
            </Link>
          </div>
        </div>
      </div>
      {/* Spacer to align content properly without Footer */}
      <div className="py-4 text-center text-muted text-textMuted bg-white border-t border-borderCustom select-none">
        &copy; {new Date().getFullYear()} Bazario. All rights reserved.
      </div>
    </div>
  );
};

export default RegisterPage;
