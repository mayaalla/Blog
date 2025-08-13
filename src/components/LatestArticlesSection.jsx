import React, { useEffect, useRef } from "react";
import ArticleCard from "./ArticleCard";
import { useTheme } from "../contexts/ThemeContext";

// Example data (replace with real data as needed)
const articles = [
  {
    href: "/articles/weaving-ideas-into-words",
    tags: ["Writing", "Creativity"],
    title: "Weaving Ideas Into Words",
    description: "How to turn fleeting thoughts into timeless essays.",
    author: "Ava Loom",
    date: "Aug 2025",
  },
  {
    href: "/articles/quiet-mornings-clear-minds",
    tags: ["Mindfulness"],
    title: "Quiet Mornings, Clear Minds",
    description: "On rituals, attention, and the art of slow thinking.",
    author: "J. Sage",
    date: "Aug 2025",
  },
  {
    href: "/articles/notes-on-craft-and-care",
    tags: ["Writing", "Process"],
    title: "Notes on Craft and Care",
    description: "Warm spaces for better sentences.",
    author: "M. Reed",
    date: "Aug 2025",
  },
];

const LatestArticlesSection = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardsRef = useRef([]);
  const { isDarkMode } = useTheme();

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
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
    cardsRef.current.forEach((card, index) => {
      if (card) {
        card.style.transitionDelay = `${index * 200}ms`;
        observer.observe(card);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="articles" className={`w-full transition-colors duration-300 ${
      isDarkMode 
        ? "bg-[#0D0E12]" 
        : "bg-[#F9FAFB]"
    }`}>
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div 
          ref={titleRef}
          className="flex items-center justify-between mb-6 opacity-0 transform translate-y-8 scale-95 transition-all duration-800 ease-out"
        >
          <h2 className={`text-2xl md:text-3xl font-serif font-semibold transition-colors duration-300 ${
            isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
          }`}>
            Latest Articles
          </h2>
          <a href="#" className={`font-medium hover:underline transition-all duration-300 hover:scale-105 ${
            isDarkMode ? "text-[#A5AAB5] hover:text-[#E4E6EB]" : "text-[#4E5157] hover:text-[#1C1E21]"
          }`}>
            See all
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, idx) => (
            <div
              key={idx}
              ref={(el) => (cardsRef.current[idx] = el)}
              className="opacity-0 transform translate-y-12 scale-95 transition-all duration-800 ease-out"
            >
              <ArticleCard {...article} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestArticlesSection;
