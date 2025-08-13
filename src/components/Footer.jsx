import React from "react";
import { useTheme } from "../contexts/ThemeContext";

const Footer = () => {
  const { isDarkMode } = useTheme();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <footer className={`transition-colors duration-300 ${
      isDarkMode 
        ? "bg-[#0D0E12]" 
        : "bg-[#F9FAFB]"
    }`}>
      <div className="max-w-7xl mx-auto px-8 py-8 flex flex-col md:flex-row items-center justify-between text-sm">
        <div className={`mb-4 md:mb-0 font-serif font-semibold transition-colors duration-300 ${
          isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
        }`}>
          LoomWords &copy; {new Date().getFullYear()}
        </div>
        <div className="flex space-x-6">
          <button 
            onClick={() => scrollToSection('home')} 
            className={`hover:underline transition-colors duration-300 ${
              isDarkMode ? "text-[#A5AAB5] hover:text-[#E4E6EB]" : "text-[#4E5157] hover:text-[#1C1E21]"
            }`}
          >
            Home
          </button>
          <button 
            onClick={() => scrollToSection('articles')} 
            className={`hover:underline transition-colors duration-300 ${
              isDarkMode ? "text-[#A5AAB5] hover:text-[#E4E6EB]" : "text-[#4E5157] hover:text-[#1C1E21]"
            }`}
          >
            Articles
          </button>
          <button 
            onClick={() => scrollToSection('contact')} 
            className={`hover:underline transition-colors duration-300 ${
              isDarkMode ? "text-[#A5AAB5] hover:text-[#E4E6EB]" : "text-[#4E5157] hover:text-[#1C1E21]"
            }`}
          >
            Contact
          </button>
        </div>
        <div className={`mt-4 md:mt-0 transition-colors duration-300 ${
          isDarkMode ? "text-[#6E7481]" : "text-[#9A9EA6]"
        }`}>
          Made with ❤️ for writers &amp; readers
        </div>
      </div>
    </footer>
  );
};

export default Footer;
