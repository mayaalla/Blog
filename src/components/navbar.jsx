import React, { useState, useEffect } from "react";
import { FiSun, FiMoon } from "react-icons/fi";
import { useTheme } from "../contexts/ThemeContext";

const Navbar = ({ onStartWriting, onGoToHome }) => {
  const [activeSection, setActiveSection] = useState('home');
  const { isDarkMode, toggleTheme } = useTheme();

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    // Observe all sections
    const sections = ['home', 'articles', 'contact'];
    sections.forEach(sectionId => {
      const element = document.getElementById(sectionId);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const getLinkClassName = (sectionId) => {
    const isActive = activeSection === sectionId;
    return `px-4 py-1 rounded-xl font-medium transition-colors duration-200 cursor-pointer ${
      isActive 
        ? isDarkMode 
          ? "bg-[#1E2128] text-[#E4E6EB]" 
          : "bg-[#F2F4F7] text-[#1C1E21]"
        : isDarkMode
          ? "text-[#A5AAB5] hover:bg-[#1E2128] hover:text-[#E4E6EB]"
          : "text-[#4E5157] hover:bg-[#F2F4F7]"
    }`;
  };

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
        {/* Navigation */}
        <ul className="flex space-x-2">
          <li>
            <button
              onClick={() => scrollToSection('home')}
              className={getLinkClassName('home')}
            >
              Home
            </button>
          </li>
          <li>
            <button 
              onClick={() => scrollToSection('articles')}
              className={getLinkClassName('articles')}
            >
              Articles
            </button>
          </li>
          <li>
            <button 
              onClick={() => scrollToSection('contact')}
              className={getLinkClassName('contact')}
            >
              Contact
            </button>
          </li>
        </ul>
        {/* Right side: icon and button */}
        <div className="flex items-center space-x-4">
          {/* Theme toggle icon */}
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
          <button 
            onClick={onStartWriting}
            className={`font-semibold px-5 py-2 rounded-xl transition-all duration-300 hover:scale-105 cursor-pointer ${
              isDarkMode
                ? "bg-[#4A90E2] text-white hover:bg-[#9B51E0]"
                : "bg-[#4A90E2] text-white hover:bg-[#9B51E0]"
            }`}
          >
            Start writing
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
