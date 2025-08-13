import React, { useState } from "react";
import { useTheme } from "../contexts/ThemeContext";
import ProfileNavbar from "./ProfileNavbar";
import ProfileHeader from "./ProfileHeader";
import ProfileTabs from "./ProfileTabs";
import ProfileContent from "./ProfileContent";

// Sample user data
const userData = {
  name: "John Doe",
  avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
  bio: "Passionate writer and storyteller exploring the depths of human experience through words.",
  joinDate: "March 2024",
  location: "San Francisco, CA",
  stats: {
    articles: 12,
    followers: 847,
    likes: 2341
  }
};

// Sample user articles
const userArticles = [
  {
    id: 1,
    href: "/articles/my-first-story",
    tags: ["Writing", "Personal"],
    title: "My First Story",
    description: "The journey of writing my first published piece.",
    author: "John Doe",
    date: "Aug 2025",
    likes: 89,
    category: "Writing"
  },
  {
    id: 2,
    href: "/articles/creative-process",
    tags: ["Creativity", "Process"],
    title: "My Creative Process",
    description: "How I approach writing and finding inspiration.",
    author: "John Doe",
    date: "Jul 2025",
    likes: 156,
    category: "Creativity"
  },
  {
    id: 3,
    href: "/articles/daily-routines",
    tags: ["Productivity", "Lifestyle"],
    title: "Daily Routines for Writers",
    description: "Building habits that support creative work.",
    author: "John Doe",
    date: "Jun 2025",
    likes: 203,
    category: "Productivity"
  }
];

// Sample user drafts
const userDrafts = [
  {
    id: 1,
    title: "The Art of Storytelling",
    excerpt: "Exploring different narrative techniques and how they impact reader engagement...",
    lastEdited: "2 hours ago",
    wordCount: 1247
  },
  {
    id: 2,
    title: "Digital Minimalism",
    excerpt: "How reducing digital distractions can improve focus and creativity...",
    lastEdited: "1 day ago",
    wordCount: 892
  },
  {
    id: 3,
    title: "Building a Writing Community",
    excerpt: "Strategies for connecting with other writers and building meaningful relationships...",
    lastEdited: "3 days ago",
    wordCount: 1563
  }
];

const ProfilePage = ({ onGoToHome, onBackToArticles }) => {
  const { isDarkMode } = useTheme();
  const [activeTab, setActiveTab] = useState('articles');

  const handleEditProfile = () => {
    setActiveTab('settings');
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode ? "bg-[#0D0E12]" : "bg-[#F9FAFB]"
    }`}>
      <ProfileNavbar onGoToHome={onGoToHome} onBackToArticles={onBackToArticles} />
      
      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Profile Header */}
        <div className="mb-8">
          <ProfileHeader user={userData} onEditProfile={handleEditProfile} />
        </div>

        {/* Profile Tabs */}
        <div className="mb-8">
          <ProfileTabs activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* Profile Content */}
        <div>
                            <ProfileContent
                    activeTab={activeTab}
                    userArticles={userArticles}
                    userDrafts={userDrafts}
                  />
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
