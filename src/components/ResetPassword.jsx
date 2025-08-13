import React, { useState } from 'react';
import { useTheme } from "../contexts/ThemeContext";
import LoginNavbar from './LoginNavbar';

const ResetPassword = ({ email, code, onGoToLogin, onGoBack, onGoToHome }) => {
  const [formData, setFormData] = useState({
    newPassword: '',
    confirmPassword: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { isDarkMode } = useTheme();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.newPassword !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    if (formData.newPassword.length < 6) {
      alert('Password must be at least 6 characters long');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Show success message and redirect to login
      alert('Password reset successfully!');
      onGoToLogin();
    }, 1500);
  };

  const togglePasswordVisibility = (field) => {
    if (field === 'password') {
      setShowPassword(!showPassword);
    } else {
      setShowConfirmPassword(!showConfirmPassword);
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode ? "bg-[#0D0E12]" : "bg-[#F9FAFB]"
    }`}>
      <LoginNavbar onGoToHome={onGoToHome} />
      
      <div className="flex flex-col justify-center items-center px-4 py-16">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className={`text-4xl md:text-6xl font-serif font-semibold leading-tight mb-6 transition-colors duration-300 ${
            isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
          }`}>
            Reset Password
          </h1>
          <p className={`text-base md:text-lg transition-colors duration-300 ${
            isDarkMode ? "text-[#A5AAB5]" : "text-[#4E5157]"
          }`}>
            Enter your new password below.
          </p>
        </div>

        {/* Reset Password Form Card */}
        <div className={`rounded-2xl shadow-lg p-8 w-full max-w-md transition-colors duration-300 ${
          isDarkMode 
            ? "bg-[#16181D] border border-[#2A2D34]" 
            : "bg-[#FFFFFF] border border-[#E5E7EB]"
        }`}>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* New Password Input */}
            <div>
              <label htmlFor="newPassword" className={`block text-sm font-medium mb-2 transition-colors duration-300 ${
                isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
              }`}>
                New Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="newPassword"
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleChange}
                  placeholder="Enter new password"
                  className={`w-full px-4 py-3 pr-12 rounded-xl transition-all duration-300 border-2 ${
                    isDarkMode
                      ? "bg-[#1E2128] border-[#2A2D34] text-[#E4E6EB] placeholder-[#6E7481] focus:border-[#4A90E2] focus:ring-4 focus:ring-[#4A90E2]/20"
                      : "bg-[#F2F4F7] border-[#E5E7EB] text-[#1C1E21] placeholder-[#9A9EA6] focus:border-[#4A90E2] focus:ring-4 focus:ring-[#4A90E2]/20"
                  }`}
                  required
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility('password')}
                  className={`absolute right-3 top-1/2 transform -translate-y-1/2 transition-colors duration-300 cursor-pointer ${
                    isDarkMode ? "text-[#6E7481] hover:text-[#A5AAB5]" : "text-[#9A9EA6] hover:text-[#4E5157]"
                  }`}
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Confirm New Password Input */}
            <div>
              <label htmlFor="confirmPassword" className={`block text-sm font-medium mb-2 transition-colors duration-300 ${
                isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
              }`}>
                Confirm New Password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm new password"
                  className={`w-full px-4 py-3 pr-12 rounded-xl transition-all duration-300 border-2 ${
                    isDarkMode
                      ? "bg-[#1E2128] border-[#2A2D34] text-[#E4E6EB] placeholder-[#6E7481] focus:border-[#4A90E2] focus:ring-4 focus:ring-[#4A90E2]/20"
                      : "bg-[#F2F4F7] border-[#E5E7EB] text-[#1C1E21] placeholder-[#9A9EA6] focus:border-[#4A90E2] focus:ring-4 focus:ring-[#4A90E2]/20"
                  }`}
                  required
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility('confirm')}
                  className={`absolute right-3 top-1/2 transform -translate-y-1/2 transition-colors duration-300 cursor-pointer ${
                    isDarkMode ? "text-[#6E7481] hover:text-[#A5AAB5]" : "text-[#9A9EA6] hover:text-[#4E5157]"
                  }`}
                >
                  {showConfirmPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Password Requirements */}
            <div className={`text-sm transition-colors duration-300 ${
              isDarkMode ? "text-[#6E7481]" : "text-[#9A9EA6]"
            }`}>
              <p className="mb-1">Password requirements:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>At least 6 characters long</li>
                <li>Passwords must match</li>
              </ul>
            </div>

            {/* Reset Password Button */}
            <button
              type="submit"
              disabled={isLoading || formData.newPassword !== formData.confirmPassword || formData.newPassword.length < 6}
              className={`w-full py-3 px-4 rounded-xl transition-all duration-300 font-semibold hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${
                isDarkMode
                  ? "bg-[#4A90E2] text-white hover:bg-[#9B51E0]"
                  : "bg-[#4A90E2] text-white hover:bg-[#9B51E0]"
              }`}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Resetting...
                </div>
              ) : (
                'Reset Password'
              )}
            </button>

            {/* Back to Enter Code */}
            <div className="text-center">
              <button 
                type="button"
                onClick={onGoBack}
                className={`font-medium transition-colors duration-300 cursor-pointer ${
                  isDarkMode 
                    ? "text-[#4A90E2] hover:text-[#9B51E0]" 
                    : "text-[#4A90E2] hover:text-[#9B51E0]"
                }`}
              >
                ← Back to Enter Code
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
