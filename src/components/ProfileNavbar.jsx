import React from "react";
import { FiSun, FiMoon, FiArrowLeft } from "react-icons/fi";
import { useTheme } from "../contexts/ThemeContext";

const ProfileNavbar = ({ onGoToHome, onBackToArticles }) => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <nav className={`sticky top-0 z-50 transition-colors duration-300 ${
      isDarkMode 
        ? "bg-[#0D0E12]" 
        : "bg-[#F9FAFB]"
    }`}>
      <div className="max-w-7xl mx-auto px-8 py-3 flex items-center justify-between">
        {/* Left side: back button and brand */}
        <div className="flex items-center space-x-4">
          <button
            onClick={onBackToArticles}
            className={`flex items-center space-x-2 px-3 py-2 rounded-xl transition-all duration-300 hover:scale-105 cursor-pointer ${
              isDarkMode 
                ? "text-[#A5AAB5] hover:text-[#E4E6EB] hover:bg-[#1E2128]" 
                : "text-[#4E5157] hover:text-[#1C1E21] hover:bg-[#F2F4F7]"
            }`}
          >
            <FiArrowLeft className="text-lg" />
            <span className="font-medium">Back to Articles</span>
          </button>
          
          <div className="hidden md:block w-px h-6 bg-gray-300 dark:bg-gray-600"></div>
          
          <button
            onClick={onGoToHome}
            className={`text-2xl font-serif font-semibold transition-colors duration-300 cursor-pointer hover:opacity-80 ${
              isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
            }`}
          >
            LoomWords
          </button>
        </div>
        
        {/* Right side: theme toggle */}
        <div className="flex items-center">
          <button 
            onClick={toggleTheme}
            className={`p-2 rounded-xl transition-all duration-300 hover:scale-110 cursor-pointer ${
              isDarkMode 
                ? "text-[#F2994A] hover:bg-[#1E2128]" 
                : "text-[#1C1E21] hover:bg-[#F2F4F7]"
            }`}
          >
            {isDarkMode ? <FiSun className="text-xl" /> : <FiMoon className="text-xl" />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default ProfileNavbar;
