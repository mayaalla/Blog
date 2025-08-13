import React, { useState } from "react";
import { useTheme } from "../contexts/ThemeContext";
import { FiChevronDown, FiX } from "react-icons/fi";

const ArticlesFilters = ({ onSortChange, onCategoryChange, selectedCategories }) => {
  const { isDarkMode } = useTheme();
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false);

  const sortOptions = [
    { value: "recent", label: "Most Recent" },
    { value: "old", label: "Oldest First" },
    { value: "likes", label: "Most Liked" }
  ];

  const categories = [
    "Writing", "Creativity", "Mindfulness", "Process", "Technology", 
    "Philosophy", "Art", "Science", "History", "Travel", "Food", "Health"
  ];

  const handleCategoryToggle = (category) => {
    const newCategories = selectedCategories.includes(category)
      ? selectedCategories.filter(c => c !== category)
      : [...selectedCategories, category];
    onCategoryChange(newCategories);
  };

  const removeCategory = (category) => {
    onCategoryChange(selectedCategories.filter(c => c !== category));
  };

  return (
    <div className={`p-6 rounded-2xl shadow-sm border transition-colors duration-300 ${
      isDarkMode 
        ? "bg-[#16181D] border-[#2A2D34]" 
        : "bg-[#FFFFFF] border-[#E5E7EB]"
    }`}>
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        {/* Sort Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsSortDropdownOpen(!isSortDropdownOpen)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl border transition-all duration-300 cursor-pointer ${
              isDarkMode
                ? "bg-[#1E2128] border-[#2A2D34] text-[#E4E6EB] hover:border-[#4A90E2]"
                : "bg-[#F2F4F7] border-[#E5E7EB] text-[#1C1E21] hover:border-[#4A90E2]"
            }`}
          >
            <span>Sort by</span>
            <FiChevronDown className={`transition-transform duration-300 ${isSortDropdownOpen ? 'rotate-180' : ''}`} />
          </button>
          
          {isSortDropdownOpen && (
            <div className={`absolute top-full left-0 mt-2 w-48 rounded-xl shadow-lg border z-10 ${
              isDarkMode 
                ? "bg-[#1E2128] border-[#2A2D34]" 
                : "bg-[#FFFFFF] border-[#E5E7EB]"
            }`}>
              {sortOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    onSortChange(option.value);
                    setIsSortDropdownOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 hover:bg-opacity-50 transition-colors duration-300 ${
                    isDarkMode 
                      ? "text-[#E4E6EB] hover:bg-[#2A2D34]" 
                      : "text-[#1C1E21] hover:bg-[#F2F4F7]"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Category Selection */}
        <div className="flex-1 flex flex-wrap items-center gap-2">
          <span className={`text-sm font-medium transition-colors duration-300 ${
            isDarkMode ? "text-[#A5AAB5]" : "text-[#4E5157]"
          }`}>
            Categories:
          </span>
          
          {/* Selected Categories */}
          {selectedCategories.map((category) => (
            <span
              key={category}
              className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                isDarkMode
                  ? "bg-[#4A90E2] text-white hover:bg-[#9B51E0]"
                  : "bg-[#4A90E2] text-white hover:bg-[#9B51E0]"
              }`}
              onClick={() => removeCategory(category)}
            >
              <span>{category}</span>
              <FiX className="text-xs" />
            </span>
          ))}
          
          {/* Category Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
              className={`flex items-center space-x-2 px-3 py-1 rounded-full border transition-all duration-300 cursor-pointer ${
                isDarkMode
                  ? "bg-[#1E2128] border-[#2A2D34] text-[#A5AAB5] hover:border-[#4A90E2]"
                  : "bg-[#F2F4F7] border-[#E5E7EB] text-[#4E5157] hover:border-[#4A90E2]"
              }`}
            >
              <span className="text-sm">+ Add</span>
              <FiChevronDown className={`text-xs transition-transform duration-300 ${isCategoryDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isCategoryDropdownOpen && (
              <div className={`absolute top-full left-0 mt-2 w-64 rounded-xl shadow-lg border z-10 max-h-48 overflow-y-auto ${
                isDarkMode 
                  ? "bg-[#1E2128] border-[#2A2D34]" 
                  : "bg-[#FFFFFF] border-[#E5E7EB]"
              }`}>
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => {
                      handleCategoryToggle(category);
                      setIsCategoryDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 hover:bg-opacity-50 transition-colors duration-300 ${
                      isDarkMode 
                        ? "text-[#E4E6EB] hover:bg-[#2A2D34]" 
                        : "text-[#1C1E21] hover:bg-[#F2F4F7]"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticlesFilters;
