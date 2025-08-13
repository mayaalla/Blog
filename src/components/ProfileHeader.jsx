import React, { useState } from "react";
import { useTheme } from "../contexts/ThemeContext";
import { FiCamera, FiEdit3 } from "react-icons/fi";

const ProfileHeader = ({ user, onEditProfile }) => {
  const { isDarkMode } = useTheme();
  const [isHovering, setIsHovering] = useState(false);

  return (
    <div className={`rounded-2xl shadow-sm border transition-colors duration-300 ${
      isDarkMode 
        ? "bg-[#16181D] border-[#2A2D34]" 
        : "bg-[#FFFFFF] border-[#E5E7EB]"
    }`}>
      <div className="p-8">
        <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8">
          {/* Avatar Section */}
          <div className="relative group">
            <div 
              className={`w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden transition-all duration-300 ${
                isHovering ? 'ring-4 ring-[#4A90E2]/30' : ''
              }`}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <img
                src={user.avatar || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Edit Avatar Button */}
            <button className={`absolute bottom-0 right-0 p-2 rounded-full transition-all duration-300 hover:scale-110 cursor-pointer ${
              isDarkMode 
                ? "bg-[#4A90E2] text-white hover:bg-[#9B51E0]" 
                : "bg-[#4A90E2] text-white hover:bg-[#9B51E0]"
            }`}>
              <FiCamera className="text-sm" />
            </button>
          </div>

          {/* User Info Section */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
              <div>
                <h1 className={`text-3xl md:text-4xl font-serif font-semibold mb-2 transition-colors duration-300 ${
                  isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
                }`}>
                  {user.name}
                </h1>
                <p className={`text-lg mb-3 transition-colors duration-300 ${
                  isDarkMode ? "text-[#A5AAB5]" : "text-[#4E5157]"
                }`}>
                  {user.bio || "Passionate writer and storyteller"}
                </p>
                <div className={`flex items-center space-x-4 text-sm transition-colors duration-300 ${
                  isDarkMode ? "text-[#6E7481]" : "text-[#9A9EA6]"
                }`}>
                  <span>Member since {user.joinDate}</span>
                  <span>•</span>
                  <span>{user.location || "Location not set"}</span>
                </div>
              </div>
              
              <button
                onClick={onEditProfile}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 hover:scale-105 cursor-pointer ${
                  isDarkMode
                    ? "bg-[#1E2128] text-[#E4E6EB] hover:bg-[#2A2D34] border border-[#2A2D34]"
                    : "bg-[#F2F4F7] text-[#1C1E21] hover:bg-[#E5E7EB] border border-[#E5E7EB]"
                }`}
              >
                <FiEdit3 className="text-sm" />
                <span>Edit Profile</span>
              </button>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
          <div className="grid grid-cols-3 gap-6">
            <div className="text-center">
              <div className={`text-2xl font-bold transition-colors duration-300 ${
                isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
              }`}>
                {user.stats.articles}
              </div>
              <div className={`text-sm transition-colors duration-300 ${
                isDarkMode ? "text-[#A5AAB5]" : "text-[#4E5157]"
              }`}>
                Articles
              </div>
            </div>
            <div className="text-center">
              <div className={`text-2xl font-bold transition-colors duration-300 ${
                isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
              }`}>
                {user.stats.followers}
              </div>
              <div className={`text-sm transition-colors duration-300 ${
                isDarkMode ? "text-[#A5AAB5]" : "text-[#4E5157]"
              }`}>
                Followers
              </div>
            </div>
            <div className="text-center">
              <div className={`text-2xl font-bold transition-colors duration-300 ${
                isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
              }`}>
                {user.stats.likes}
              </div>
              <div className={`text-sm transition-colors duration-300 ${
                isDarkMode ? "text-[#A5AAB5]" : "text-[#4E5157]"
              }`}>
                Total Likes
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
