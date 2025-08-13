import React from "react";
import { useTheme } from "../contexts/ThemeContext";
import { FiFileText, FiEdit, FiSettings } from "react-icons/fi";

const ProfileTabs = ({ activeTab, onTabChange }) => {
  const { isDarkMode } = useTheme();

  const tabs = [
    { id: 'articles', label: 'Articles', icon: FiFileText },
    { id: 'drafts', label: 'Drafts', icon: FiEdit },
    { id: 'settings', label: 'Settings', icon: FiSettings }
  ];

  return (
    <div className={`rounded-2xl shadow-sm border transition-colors duration-300 ${
      isDarkMode 
        ? "bg-[#16181D] border-[#2A2D34]" 
        : "bg-[#FFFFFF] border-[#E5E7EB]"
    }`}>
      <div className="p-6">
        <div className="flex space-x-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex items-center space-x-2 px-4 py-3 rounded-xl font-medium transition-all duration-300 cursor-pointer ${
                  isActive
                    ? isDarkMode
                      ? "bg-[#4A90E2] text-white shadow-lg"
                      : "bg-[#4A90E2] text-white shadow-lg"
                    : isDarkMode
                      ? "text-[#A5AAB5] hover:text-[#E4E6EB] hover:bg-[#1E2128]"
                      : "text-[#4E5157] hover:text-[#1C1E21] hover:bg-[#F2F4F7]"
                }`}
              >
                <Icon className="text-lg" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProfileTabs;
