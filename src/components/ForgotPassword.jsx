import React, { useState } from 'react';
import { useTheme } from "../contexts/ThemeContext";
import LoginNavbar from './LoginNavbar';

const ForgotPassword = ({ onClose, onGoToLogin, onGoToConfirmCode, onGoToHome }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { isDarkMode } = useTheme();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onGoToConfirmCode(email);
    }, 1500);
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
            Forgot Password?
          </h1>
          <p className={`text-base md:text-lg transition-colors duration-300 ${
            isDarkMode ? "text-[#A5AAB5]" : "text-[#4E5157]"
          }`}>
            Enter your email address and we'll send you a recovery code.
          </p>
        </div>

        {/* Forgot Password Form Card */}
        <div className={`rounded-2xl shadow-lg p-8 w-full max-w-md transition-colors duration-300 ${
          isDarkMode 
            ? "bg-[#16181D] border border-[#2A2D34]" 
            : "bg-[#FFFFFF] border border-[#E5E7EB]"
        }`}>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input */}
            <div>
              <label htmlFor="email" className={`block text-sm font-medium mb-2 transition-colors duration-300 ${
                isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
              }`}>
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={`w-full px-4 py-3 rounded-xl transition-all duration-300 border-2 ${
                  isDarkMode
                    ? "bg-[#1E2128] border-[#2A2D34] text-[#E4E6EB] placeholder-[#6E7481] focus:border-[#4A90E2] focus:ring-4 focus:ring-[#4A90E2]/20"
                    : "bg-[#F2F4F7] border-[#E5E7EB] text-[#1C1E21] placeholder-[#9A9EA6] focus:border-[#4A90E2] focus:ring-4 focus:ring-[#4A90E2]/20"
                }`}
                required
              />
            </div>

            {/* Send Recovery Code Button */}
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 px-4 rounded-xl transition-all duration-300 font-semibold hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${
                isDarkMode
                  ? "bg-[#4A90E2] text-white hover:bg-[#9B51E0]"
                  : "bg-[#4A90E2] text-white hover:bg-[#9B51E0]"
              }`}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Sending...
                </div>
              ) : (
                'Send Recovery Code'
              )}
            </button>

            {/* Back to Sign In Link */}
            <div className="text-center">
              <button 
                type="button"
                onClick={onGoToLogin}
                className={`font-medium transition-colors duration-300 cursor-pointer ${
                  isDarkMode 
                    ? "text-[#4A90E2] hover:text-[#9B51E0]" 
                    : "text-[#4A90E2] hover:text-[#9B51E0]"
                }`}
              >
                ← Back to Sign In
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
