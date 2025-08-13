import React from "react";
import { useTheme } from "../contexts/ThemeContext";

const ArticleCard = ({ tags, title, description, author, date, href = "#", onClick }) => {
  const { isDarkMode } = useTheme();

  const cardContent = (
    <div className={`rounded-2xl shadow-sm border overflow-hidden flex flex-col h-full transition-all duration-500 ease-out group-hover:-translate-y-2 group-hover:shadow-xl group-hover:scale-[1.02] ${
      isDarkMode
        ? "bg-[#16181D] border-[#2A2D34] group-hover:border-[#4A90E2]/30"
        : "bg-[#FFFFFF] border-[#E5E7EB] group-hover:border-[#4A90E2]/20"
    }`}>
      {/* Image Placeholder */}
      <div className={`h-40 md:h-44 w-full transition-all duration-500 group-hover:opacity-80 group-hover:scale-105 ${
        isDarkMode ? "bg-[#1E2128]" : "bg-[#F2F4F7]"
      }`}></div>
      {/* Card Content */}
      <div className="p-6 flex flex-col flex-1">
        {/* Tags */}
        <div className="mb-3 flex flex-wrap gap-2">
          {tags.map((tag, idx) => (
            <span key={idx} className={`text-sm font-semibold px-3 py-1 rounded-full transition-all duration-300 ${
              isDarkMode
                ? "bg-[#1E2128] text-[#A5AAB5] group-hover:bg-[#4A90E2] group-hover:text-white"
                : "bg-[#F2F4F7] text-[#4E5157] group-hover:bg-[#4A90E2] group-hover:text-white"
            }`}>
              {tag}
            </span>
          ))}
        </div>
        {/* Title */}
        <h3 className={`text-xl font-serif font-semibold mb-2 transition-colors duration-300 ${
          isDarkMode
            ? "text-[#E4E6EB] group-hover:text-[#4A90E2]"
            : "text-[#1C1E21] group-hover:text-[#4A90E2]"
        }`}>
          {title}
        </h3>
        {/* Description */}
        <p className={`text-base mb-4 flex-1 transition-colors duration-300 ${
          isDarkMode
            ? "text-[#A5AAB5] group-hover:text-[#E4E6EB]"
            : "text-[#4E5157] group-hover:text-[#1C1E21]"
        }`}>
          {description}
        </p>
        {/* Author and Date */}
        <div className={`text-sm mt-auto transition-colors duration-300 ${
          isDarkMode
            ? "text-[#6E7481] group-hover:text-[#4A90E2]"
            : "text-[#9A9EA6] group-hover:text-[#4A90E2]"
        }`}>
          By {author} • {date}
        </div>
      </div>
    </div>
  );

  if (onClick) {
    return (
      <div
        role="button"
        tabIndex={0}
        className="block group h-full outline-none"
        style={{ textDecoration: 'none', cursor: 'pointer' }}
        onClick={onClick}
        onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { onClick(e); } }}
      >
        {cardContent}
      </div>
    );
  }

  return (
    <a
      href={href}
      className="block group h-full"
      style={{ textDecoration: 'none' }}
    >
      {cardContent}
    </a>
  );
};

export default ArticleCard;
