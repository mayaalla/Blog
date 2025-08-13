import React from "react";
import { FiSun, FiMoon } from "react-icons/fi";
import { useTheme } from "../contexts/ThemeContext";

const LoginNavbar = ({ onGoToHome }) => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <nav className={`sticky top-0 z-50 transition-colors duration-300 ${
      isDarkMode 
        ? "bg-[#0D0E12]" 
        : "bg-[#F9FAFB]"
    }`}>
      <div className="max-w-7xl mx-auto px-8 py-3 flex items-center justify-between">
        {/* Brand */}
        <button
          onClick={onGoToHome}
          className={`text-2xl font-serif font-semibold transition-colors duration-300 cursor-pointer hover:opacity-80 ${
            isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
          }`}
        >
          LoomWords
        </button>
        
        {/* Right side: theme toggle only */}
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

export default LoginNavbar;
