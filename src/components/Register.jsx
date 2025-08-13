import React, { useState } from 'react';
import { useTheme } from "../contexts/ThemeContext";
import LoginNavbar from './LoginNavbar';

const Register = ({ onClose, onGoToLogin, onGoToHome }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const { isDarkMode } = useTheme();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle registration logic here
    console.log('Registration attempt:', formData);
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
            Join LoomWords
          </h1>
          <p className={`text-base md:text-lg transition-colors duration-300 ${
            isDarkMode ? "text-[#A5AAB5]" : "text-[#4E5157]"
          }`}>
            Create your account and start your writing journey today.
          </p>
        </div>

        {/* Register Form Card */}
        <div className={`rounded-2xl shadow-lg p-8 w-full max-w-md transition-colors duration-300 ${
          isDarkMode 
            ? "bg-[#16181D] border border-[#2A2D34]" 
            : "bg-[#FFFFFF] border border-[#E5E7EB]"
        }`}>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Username Input */}
            <div>
              <label htmlFor="username" className={`block text-sm font-medium mb-2 transition-colors duration-300 ${
                isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
              }`}>
                Username
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter your username"
                className={`w-full px-4 py-3 rounded-xl transition-all duration-300 border-2 ${
                  isDarkMode
                    ? "bg-[#1E2128] border-[#2A2D34] text-[#E4E6EB] placeholder-[#6E7481] focus:border-[#4A90E2] focus:ring-4 focus:ring-[#4A90E2]/20"
                    : "bg-[#F2F4F7] border-[#E5E7EB] text-[#1C1E21] placeholder-[#9A9EA6] focus:border-[#4A90E2] focus:ring-4 focus:ring-[#4A90E2]/20"
                }`}
                required
              />
            </div>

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
                placeholder="Create a password"
                className={`w-full px-4 py-3 rounded-xl transition-all duration-300 border-2 ${
                  isDarkMode
                    ? "bg-[#1E2128] border-[#2A2D34] text-[#E4E6EB] placeholder-[#6E7481] focus:border-[#4A90E2] focus:ring-4 focus:ring-[#4A90E2]/20"
                    : "bg-[#F2F4F7] border-[#E5E7EB] text-[#1C1E21] placeholder-[#9A9EA6] focus:border-[#4A90E2] focus:ring-4 focus:ring-[#4A90E2]/20"
                }`}
                required
              />
            </div>

            {/* Confirm Password Input */}
            <div>
              <label htmlFor="confirmPassword" className={`block text-sm font-medium mb-2 transition-colors duration-300 ${
                isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
              }`}>
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                className={`w-full px-4 py-3 rounded-xl transition-all duration-300 border-2 ${
                  isDarkMode
                    ? "bg-[#1E2128] border-[#2A2D34] text-[#E4E6EB] placeholder-[#6E7481] focus:border-[#4A90E2] focus:ring-4 focus:ring-[#4A90E2]/20"
                    : "bg-[#F2F4F7] border-[#E5E7EB] text-[#1C1E21] placeholder-[#9A9EA6] focus:border-[#4A90E2] focus:ring-4 focus:ring-[#4A90E2]/20"
                }`}
                required
              />
            </div>

            {/* Create Account Button */}
            <button
              type="submit"
              className={`w-full py-3 px-4 rounded-xl transition-all duration-300 font-semibold hover:scale-105 hover:shadow-lg cursor-pointer ${
                isDarkMode
                  ? "bg-[#4A90E2] text-white hover:bg-[#9B51E0]"
                  : "bg-[#4A90E2] text-white hover:bg-[#9B51E0]"
              }`}
            >
              Create Account
            </button>

            {/* Sign In Link */}
            <div className="text-center">
              <p className={`transition-colors duration-300 ${
                isDarkMode ? "text-[#A5AAB5]" : "text-[#4E5157]"
              }`}>
                Already have an account?{' '}
                <button 
                  type="button"
                  onClick={onGoToLogin}
                  className={`font-medium transition-colors duration-300 cursor-pointer ${
                    isDarkMode 
                      ? "text-[#4A90E2] hover:text-[#9B51E0]" 
                      : "text-[#4A90E2] hover:text-[#9B51E0]"
                  }`}
                >
                  Sign in
                </button>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
