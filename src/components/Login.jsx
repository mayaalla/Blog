import React, { useState } from 'react';
import { useTheme } from "../contexts/ThemeContext";
import LoginNavbar from './LoginNavbar';

const Login = ({ onClose, onGoToRegister, onGoToForgotPassword, onGoToHome, onLoginSuccess }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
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
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Handle login logic here
      console.log('Login attempt:', formData);
      // Navigate to articles page on successful login
      onLoginSuccess();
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
            Welcome back
          </h1>
          <p className={`text-base md:text-lg transition-colors duration-300 ${
            isDarkMode ? "text-[#A5AAB5]" : "text-[#4E5157]"
          }`}>
            Sign in to continue your journey of reading and writing.
          </p>
        </div>

        {/* Login Form Card */}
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
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={`w-full px-4 py-3 rounded-xl transition-all duration-300 border-2 ${
                  isDarkMode
                    ? "bg-[#1E2128] border-[#2A2D34] text-[#E4E6EB] placeholder-[#6E7481] focus:border-[#4A90E2] focus:ring-4 focus:ring-[#4A90E2]/20"
                    : "bg-[#F2F4F7] border-[#E5E7EB] text-[#1C1E21] placeholder-[#9A9EA6] focus:border-[#4A90E2] focus:ring-4 focus:ring-[#4A90E2]/20"
                }`}
                required
                disabled={isLoading}
              />
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className={`block text-sm font-medium mb-2 transition-colors duration-300 ${
                isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
              }`}>
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-xl transition-all duration-300 border-2 ${
                  isDarkMode
                    ? "bg-[#1E2128] border-[#2A2D34] text-[#E4E6EB] placeholder-[#6E7481] focus:border-[#4A90E2] focus:ring-4 focus:ring-[#4A90E2]/20"
                    : "bg-[#F2F4F7] border-[#E5E7EB] text-[#1C1E21] placeholder-[#9A9EA6] focus:border-[#4A90E2] focus:ring-4 focus:ring-[#4A90E2]/20"
                }`}
                required
                disabled={isLoading}
              />
            </div>

            {/* Forgot Password Link */}
            <div className="flex justify-end">
              <button 
                type="button"
                onClick={onGoToForgotPassword}
                disabled={isLoading}
                className={`text-sm transition-colors duration-300 cursor-pointer ${
                  isDarkMode 
                    ? "text-[#4A90E2] hover:text-[#9B51E0]" 
                    : "text-[#4A90E2] hover:text-[#9B51E0]"
                }`}
              >
                Forgot?
              </button>
            </div>

            {/* Sign In Button */}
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
                  Signing in...
                </div>
              ) : (
                'Sign in'
              )}
            </button>

            {/* Create Account Link */}
            <div className="text-center">
              <p className={`transition-colors duration-300 ${
                isDarkMode ? "text-[#A5AAB5]" : "text-[#4E5157]"
              }`}>
                New to LoomWords?{' '}
                <button 
                  type="button"
                  onClick={onGoToRegister}
                  disabled={isLoading}
                  className={`font-medium transition-colors duration-300 cursor-pointer ${
                    isDarkMode 
                      ? "text-[#4A90E2] hover:text-[#9B51E0]" 
                      : "text-[#4A90E2] hover:text-[#9B51E0]"
                  }`}
                >
                  Create an account
                </button>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;