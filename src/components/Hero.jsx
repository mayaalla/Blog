import React, { useEffect, useRef } from "react";
import { useTheme } from "../contexts/ThemeContext";

const Hero = ({ onStartWriting }) => {
  const textRef = useRef(null);
  const imageRef = useRef(null);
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

    if (textRef.current) observer.observe(textRef.current);
    if (imageRef.current) observer.observe(imageRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="home" className={`transition-colors duration-300 ${
      isDarkMode 
        ? "bg-[#0D0E12]" 
        : "bg-[#F9FAFB]"
    }`}>
      <div className="max-w-7xl mx-auto px-8 py-22 flex flex-col md:flex-row items-center justify-between min-h-[70vh]">
        {/* Left Side: Text and Buttons */}
        <div 
          ref={textRef}
          className="flex-1 max-w-xl w-full mb-10 md:mb-0 opacity-0 transform translate-y-8 scale-95 transition-all duration-1000 ease-out"
        >
          <h1 className={`text-4xl md:text-6xl font-serif font-semibold leading-tight mb-6 transition-colors duration-300 ${
            isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
          }`}>
            Where thoughtful<br className="hidden md:block" />words find a cozy<br className="hidden md:block" />home
          </h1>
          <p className={`text-base md:text-lg mb-8 transition-colors duration-300 ${
            isDarkMode ? "text-[#A5AAB5]" : "text-[#4E5157]"
          }`}>
            LoomWords is a minimalist, warm space for readers and writers. Explore curated stories, or weave your own.
          </p>
          <div className="flex gap-4 flex-col sm:flex-row w-full">
            <button 
              onClick={onStartWriting}
              className={`text-white cursor-pointer font-semibold px-7 py-3 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg w-full sm:w-auto ${
                isDarkMode
                  ? "bg-[#4A90E2] hover:bg-[#9B51E0]"
                  : "bg-[#4A90E2] hover:bg-[#9B51E0]"
              }`}
            >
              Start Writing
            </button>
            <button className={`cursor-pointer font-medium px-7 py-3 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg w-full sm:w-auto ${
              isDarkMode
                ? "bg-[#1E2128] text-[#E4E6EB] hover:bg-[#2A2D34]"
                : "bg-[#F2F4F7] text-[#1C1E21] hover:bg-[#E5E7EB]"
            }`}>
              About LoomWords
            </button>
          </div>
        </div>
        {/* Right Side: Image */}
        <div 
          ref={imageRef}
          className="flex-shrink-0 w-full md:w-auto md:max-w-[370px] lg:max-w-[420px] xl:max-w-[480px] flex justify-end opacity-0 transform translate-x-8 scale-95 transition-all duration-1000 ease-out delay-300"
        >
          <img
            src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=500&q=80"
            alt="Someone writing"
            className="rounded-2xl shadow-lg object-cover w-full max-h-[350px] hover:scale-105 transition-transform duration-500 cursor-pointer"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
