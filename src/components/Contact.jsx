import React, { useEffect, useRef } from "react";
import { useTheme } from "../contexts/ThemeContext";

const Contact = () => {
  const titleRef = useRef(null);
  const formRef = useRef(null);
  const { isDarkMode } = useTheme();

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0) scale(1)';
        }
      });
    }, observerOptions);

    if (titleRef.current) observer.observe(titleRef.current);
    if (formRef.current) observer.observe(formRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" className={`min-h-[60vh] transition-colors duration-300 ${
      isDarkMode 
        ? "bg-[#0D0E12]" 
        : "bg-[#F9FAFB]"
    }`}>
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div
          ref={titleRef}
          className="opacity-0 transform translate-y-8 scale-95 transition-all duration-800 ease-out"
        >
          <h2 className={`text-3xl md:text-4xl font-serif font-semibold mb-6 transition-colors duration-300 ${
            isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
          }`}>
            Contact Us
          </h2>
          <p className={`mb-4 max-w-2xl transition-colors duration-300 ${
            isDarkMode ? "text-[#A5AAB5]" : "text-[#4E5157]"
          }`}>
            We'd love to hear from you! Fill out the form below or email us directly at{' '}
            <a 
              href="mailto:hello@loomwords.com" 
              className={`underline hover:scale-105 transition-transform duration-300 ${
                isDarkMode ? "text-[#4A90E2]" : "text-[#4A90E2]"
              }`}
            >
              hello@loomwords.com
            </a>.
          </p>
        </div>
        <form 
          ref={formRef}
          className={`rounded-2xl shadow-sm border p-8 max-w-xl opacity-0 transform translate-y-12 scale-95 transition-all duration-1000 ease-out delay-300 hover:shadow-lg transition-shadow duration-500 ${
            isDarkMode
              ? "bg-[#16181D] border-[#2A2D34]"
              : "bg-[#FFFFFF] border-[#E5E7EB]"
          }`}
        >
          <div className="mb-6">
            <label className={`block font-medium mb-2 transition-colors duration-300 ${
              isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
            }`} htmlFor="name">
              Name
            </label>
            <input 
              className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all duration-300 ${
                isDarkMode
                  ? "bg-[#1E2128] border-[#2A2D34] text-[#E4E6EB] focus:ring-[#4A90E2] hover:border-[#4A90E2]"
                  : "bg-[#F2F4F7] border-[#E5E7EB] text-[#1C1E21] focus:ring-[#4A90E2] hover:border-[#4A90E2]"
              }`} 
              type="text" 
              id="name" 
              name="name" 
              required 
            />
          </div>
          <div className="mb-6">
            <label className={`block font-medium mb-2 transition-colors duration-300 ${
              isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
            }`} htmlFor="email">
              Email
            </label>
            <input 
              className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all duration-300 ${
                isDarkMode
                  ? "bg-[#1E2128] border-[#2A2D34] text-[#E4E6EB] focus:ring-[#4A90E2] hover:border-[#4A90E2]"
                  : "bg-[#F2F4F7] border-[#E5E7EB] text-[#1C1E21] focus:ring-[#4A90E2] hover:border-[#4A90E2]"
              }`} 
              type="email" 
              id="email" 
              name="email" 
              required 
            />
          </div>
          <div className="mb-6">
            <label className={`block font-medium mb-2 transition-colors duration-300 ${
              isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
            }`} htmlFor="message">
              Message
            </label>
            <textarea 
              className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all duration-300 ${
                isDarkMode
                  ? "bg-[#1E2128] border-[#2A2D34] text-[#E4E6EB] focus:ring-[#4A90E2] hover:border-[#4A90E2]"
                  : "bg-[#F2F4F7] border-[#E5E7EB] text-[#1C1E21] focus:ring-[#4A90E2] hover:border-[#4A90E2]"
              }`} 
              id="message" 
              name="message" 
              rows="5" 
              required
            ></textarea>
          </div>
          <button 
            type="submit" 
            className={`text-white font-semibold px-7 py-3 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg ${
              isDarkMode
                ? "bg-[#4A90E2] hover:bg-[#9B51E0]"
                : "bg-[#4A90E2] hover:bg-[#9B51E0]"
            }`}
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
