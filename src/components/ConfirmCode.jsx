import React, { useState, useEffect } from 'react';
import { useTheme } from "../contexts/ThemeContext";
import LoginNavbar from './LoginNavbar';

const ConfirmCode = ({ email, onGoToLogin, onGoToResetPassword, onGoBack, onGoToHome }) => {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const { isDarkMode } = useTheme();

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleCodeChange = (index, value) => {
    if (value.length > 1) return; // Only allow single digit
    
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`code-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fullCode = code.join('');
    if (fullCode.length !== 6) return;

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onGoToResetPassword(email, fullCode);
    }, 1500);
  };

  const handleResendCode = () => {
    setTimeLeft(300);
    // Simulate resending code
    console.log('Resending code to:', email);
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
            Enter Code
          </h1>
          <p className={`text-base md:text-lg transition-colors duration-300 ${
            isDarkMode ? "text-[#A5AAB5]" : "text-[#4E5157]"
          }`}>
            We've sent a 6-digit code to <span className="font-medium">{email}</span>
          </p>
        </div>

        {/* Confirm Code Form Card */}
        <div className={`rounded-2xl shadow-lg p-8 w-full max-w-md transition-colors duration-300 ${
          isDarkMode 
            ? "bg-[#16181D] border border-[#2A2D34]" 
            : "bg-[#FFFFFF] border border-[#E5E7EB]"
        }`}>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Code Input */}
            <div>
              <label className={`block text-sm font-medium mb-4 transition-colors duration-300 ${
                isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
              }`}>
                Recovery Code
              </label>
              <div className="flex justify-between gap-2">
                {code.map((digit, index) => (
                  <input
                    key={index}
                    id={`code-${index}`}
                    type="text"
                    maxLength="1"
                    value={digit}
                    onChange={(e) => handleCodeChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className={`w-12 h-12 text-center text-lg font-semibold rounded-xl transition-all duration-300 border-2 cursor-pointer ${
                      isDarkMode
                        ? "bg-[#1E2128] border-[#2A2D34] text-[#E4E6EB] focus:border-[#4A90E2] focus:ring-4 focus:ring-[#4A90E2]/20"
                        : "bg-[#F2F4F7] border-[#E5E7EB] text-[#1C1E21] focus:border-[#4A90E2] focus:ring-4 focus:ring-[#4A90E2]/20"
                    }`}
                    required
                  />
                ))}
              </div>
            </div>

            {/* Timer */}
            <div className="text-center">
              <p className={`text-sm transition-colors duration-300 ${
                isDarkMode ? "text-[#6E7481]" : "text-[#9A9EA6]"
              }`}>
                Code expires in: <span className="font-medium">{formatTime(timeLeft)}</span>
              </p>
            </div>

            {/* Verify Code Button */}
            <button
              type="submit"
              disabled={isLoading || code.join('').length !== 6 || timeLeft === 0}
              className={`w-full py-3 px-4 rounded-xl transition-all duration-300 font-semibold hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${
                isDarkMode
                  ? "bg-[#4A90E2] text-white hover:bg-[#9B51E0]"
                  : "bg-[#4A90E2] text-white hover:bg-[#9B51E0]"
              }`}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Verifying...
                </div>
              ) : (
                'Verify Code'
              )}
            </button>

            {/* Resend Code */}
            <div className="text-center">
              <button 
                type="button"
                onClick={handleResendCode}
                disabled={timeLeft > 0}
                className={`font-medium transition-colors duration-300 cursor-pointer ${
                  timeLeft > 0
                    ? "text-[#6E7481] cursor-not-allowed"
                    : isDarkMode 
                      ? "text-[#4A90E2] hover:text-[#9B51E0]" 
                      : "text-[#4A90E2] hover:text-[#9B51E0]"
                }`}
              >
                {timeLeft > 0 ? `Resend code in ${formatTime(timeLeft)}` : 'Resend code'}
              </button>
            </div>

            {/* Back to Forgot Password */}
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
                ← Back to Forgot Password
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ConfirmCode;
