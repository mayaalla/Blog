import React from "react";
import { useTheme } from "../contexts/ThemeContext";
import ArticleCard from "./ArticleCard";
import { FiPlus, FiTrash2, FiEdit3, FiEye } from "react-icons/fi";

const ProfileContent = ({ activeTab, userArticles, userDrafts }) => {
  const { isDarkMode } = useTheme();

  const renderArticles = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className={`text-2xl font-serif font-semibold transition-colors duration-300 ${
          isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
        }`}>
          Published Articles
        </h2>
        
      </div>
      
      {userArticles.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {userArticles.map((article) => (
            <div key={article.id} className="relative group">
              <ArticleCard {...article} />
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex space-x-2">
                  <button className={`p-2 rounded-full transition-all duration-300 hover:scale-110 cursor-pointer ${
                    isDarkMode
                      ? "bg-[#1E2128] text-[#E4E6EB] hover:bg-[#2A2D34]"
                      : "bg-white text-[#1C1E21] hover:bg-[#F2F4F7]"
                  }`}>
                    <FiEdit3 className="text-sm" />
                  </button>
                  <button className={`p-2 rounded-full transition-all duration-300 hover:scale-110 cursor-pointer ${
                    isDarkMode
                      ? "bg-[#EB5757] text-white hover:bg-[#D63031]"
                      : "bg-[#EB5757] text-white hover:bg-[#D63031]"
                  }`}>
                    <FiTrash2 className="text-sm" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={`text-center py-12 transition-colors duration-300 ${
          isDarkMode ? "text-[#A5AAB5]" : "text-[#4E5157]"
        }`}>
          <p className="text-lg mb-2">No published articles yet</p>
          <p className="text-sm">Start writing your first article!</p>
        </div>
      )}
    </div>
  );

  const renderDrafts = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className={`text-2xl font-serif font-semibold transition-colors duration-300 ${
          isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
        }`}>
          Draft Articles
        </h2>
      </div>
      
      {userDrafts.length > 0 ? (
        <div className="space-y-4">
          {userDrafts.map((draft) => (
            <div key={draft.id} className={`p-6 rounded-2xl border transition-all duration-300 hover:shadow-lg cursor-pointer ${
              isDarkMode
                ? "bg-[#16181D] border-[#2A2D34] hover:border-[#4A90E2]/30"
                : "bg-[#FFFFFF] border-[#E5E7EB] hover:border-[#4A90E2]/30"
            }`}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className={`text-xl font-semibold mb-2 transition-colors duration-300 ${
                    isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
                  }`}>
                    {draft.title}
                  </h3>
                  <p className={`text-sm mb-3 transition-colors duration-300 ${
                    isDarkMode ? "text-[#A5AAB5]" : "text-[#4E5157]"
                  }`}>
                    {draft.excerpt}
                  </p>
                  <div className={`flex items-center space-x-4 text-xs transition-colors duration-300 ${
                    isDarkMode ? "text-[#6E7481]" : "text-[#9A9EA6]"
                  }`}>
                    <span>Last edited: {draft.lastEdited}</span>
                    <span>•</span>
                    <span>{draft.wordCount} words</span>
                  </div>
                </div>
                <div className="flex space-x-2 ml-4">
                  <button className={`p-2 rounded-xl transition-all duration-300 hover:scale-110 cursor-pointer ${
                    isDarkMode
                      ? "bg-[#1E2128] text-[#E4E6EB] hover:bg-[#2A2D34]"
                      : "bg-[#F2F4F7] text-[#1C1E21] hover:bg-[#E5E7EB]"
                  }`}>
                    <FiEdit3 className="text-sm" />
                  </button>
                  <button className={`p-2 rounded-xl transition-all duration-300 hover:scale-110 cursor-pointer ${
                    isDarkMode
                      ? "bg-[#1E2128] text-[#E4E6EB] hover:bg-[#2A2D34]"
                      : "bg-[#F2F4F7] text-[#1C1E21] hover:bg-[#E5E7EB]"
                  }`}>
                    <FiEye className="text-sm" />
                  </button>
                  <button className={`p-2 rounded-xl transition-all duration-300 hover:scale-110 cursor-pointer ${
                    isDarkMode
                      ? "bg-[#EB5757] text-white hover:bg-[#D63031]"
                      : "bg-[#EB5757] text-white hover:bg-[#D63031]"
                  }`}>
                    <FiTrash2 className="text-sm" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={`text-center py-12 transition-colors duration-300 ${
          isDarkMode ? "text-[#A5AAB5]" : "text-[#4E5157]"
        }`}>
          <p className="text-lg mb-2">No drafts yet</p>
          <p className="text-sm">Start writing to see your drafts here</p>
        </div>
      )}
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <h2 className={`text-2xl font-serif font-semibold transition-colors duration-300 ${
        isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
      }`}>
        Account Settings
      </h2>
      
      <div className={`p-6 rounded-2xl border transition-colors duration-300 ${
        isDarkMode 
          ? "bg-[#16181D] border-[#2A2D34]" 
          : "bg-[#FFFFFF] border-[#E5E7EB]"
      }`}>
        <div className="space-y-6">
          <div>
            <h3 className={`text-lg font-semibold mb-4 transition-colors duration-300 ${
              isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
            }`}>
              Profile Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={`block text-sm font-medium mb-2 transition-colors duration-300 ${
                  isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
                }`}>
                  Display Name
                </label>
                <input
                  type="text"
                  defaultValue="John Doe"
                  className={`w-full px-4 py-3 rounded-xl transition-all duration-300 border-2 ${
                    isDarkMode
                      ? "bg-[#1E2128] border-[#2A2D34] text-[#E4E6EB] focus:border-[#4A90E2]"
                      : "bg-[#F2F4F7] border-[#E5E7EB] text-[#1C1E21] focus:border-[#4A90E2]"
                  }`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 transition-colors duration-300 ${
                  isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
                }`}>
                  Email
                </label>
                <input
                  type="email"
                  defaultValue="john@example.com"
                  className={`w-full px-4 py-3 rounded-xl transition-all duration-300 border-2 ${
                    isDarkMode
                      ? "bg-[#1E2128] border-[#2A2D34] text-[#E4E6EB] focus:border-[#4A90E2]"
                      : "bg-[#F2F4F7] border-[#E5E7EB] text-[#1C1E21] focus:border-[#4A90E2]"
                  }`}
                />
              </div>
            </div>
          </div>
          
          <div>
            <h3 className={`text-lg font-semibold mb-4 transition-colors duration-300 ${
              isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
            }`}>
              Bio
            </h3>
            <textarea
              rows="4"
              defaultValue="Passionate writer and storyteller"
              className={`w-full px-4 py-3 rounded-xl transition-all duration-300 border-2 ${
                isDarkMode
                  ? "bg-[#1E2128] border-[#2A2D34] text-[#E4E6EB] focus:border-[#4A90E2]"
                  : "bg-[#F2F4F7] border-[#E5E7EB] text-[#1C1E21] focus:border-[#4A90E2]"
              }`}
            />
          </div>
          
          <div className="flex justify-end">
            <button className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 cursor-pointer ${
              isDarkMode
                ? "bg-[#4A90E2] text-white hover:bg-[#9B51E0]"
                : "bg-[#4A90E2] text-white hover:bg-[#9B51E0]"
            }`}>
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  switch (activeTab) {
    case 'articles':
      return renderArticles();
    case 'drafts':
      return renderDrafts();
    case 'settings':
      return renderSettings();
    default:
      return renderArticles();
  }
};

export default ProfileContent;
