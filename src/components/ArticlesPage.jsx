import React, { useState, useEffect } from "react";
import { useTheme } from "../contexts/ThemeContext";
import ArticlesNavbar from "./ArticlesNavbar";
import ArticlesFilters from "./ArticlesFilters";
import ArticleCard from "./ArticleCard";

// Extended articles data with more variety
const articlesData = [
  {
    id: 1,
    href: "/articles/weaving-ideas-into-words",
    tags: ["Writing", "Creativity"],
    title: "Weaving Ideas Into Words",
    description: "How to turn fleeting thoughts into timeless essays.",
    author: "Ava Loom",
    date: "Aug 2025",
    likes: 124,
    category: "Writing"
  },
  {
    id: 2,
    href: "/articles/quiet-mornings-clear-minds",
    tags: ["Mindfulness"],
    title: "Quiet Mornings, Clear Minds",
    description: "On rituals, attention, and the art of slow thinking.",
    author: "J. Sage",
    date: "Aug 2025",
    likes: 89,
    category: "Mindfulness"
  },
  {
    id: 3,
    href: "/articles/notes-on-craft-and-care",
    tags: ["Writing", "Process"],
    title: "Notes on Craft and Care",
    description: "Warm spaces for better sentences.",
    author: "M. Reed",
    date: "Aug 2025",
    likes: 156,
    category: "Writing"
  },
  {
    id: 4,
    href: "/articles/the-art-of-digital-detox",
    tags: ["Technology", "Mindfulness"],
    title: "The Art of Digital Detox",
    description: "Finding balance in a connected world.",
    author: "Tech Zen",
    date: "Jul 2025",
    likes: 203,
    category: "Technology"
  },
  {
    id: 5,
    href: "/articles/cooking-as-meditation",
    tags: ["Food", "Mindfulness"],
    title: "Cooking as Meditation",
    description: "How chopping vegetables can change your life.",
    author: "Chef Mind",
    date: "Jul 2025",
    likes: 167,
    category: "Food"
  },
  {
    id: 6,
    href: "/articles/the-philosophy-of-walking",
    tags: ["Philosophy", "Health"],
    title: "The Philosophy of Walking",
    description: "Thoughts that come with each step.",
    author: "Walker Thinker",
    date: "Jun 2025",
    likes: 98,
    category: "Philosophy"
  },
  {
    id: 7,
    href: "/articles/creative-block-breakers",
    tags: ["Creativity", "Process"],
    title: "Creative Block Breakers",
    description: "Practical techniques to overcome creative stagnation.",
    author: "Creative Flow",
    date: "Jun 2025",
    likes: 145,
    category: "Creativity"
  },
  {
    id: 8,
    href: "/articles/the-science-of-habit-formation",
    tags: ["Science", "Health"],
    title: "The Science of Habit Formation",
    description: "Understanding how habits shape our lives.",
    author: "Dr. Habit",
    date: "May 2025",
    likes: 178,
    category: "Science"
  },
  {
    id: 9,
    href: "/articles/art-in-everyday-objects",
    tags: ["Art", "Creativity"],
    title: "Art in Everyday Objects",
    description: "Finding beauty in the mundane.",
    author: "Art Seeker",
    date: "May 2025",
    likes: 112,
    category: "Art"
  }
];

const ArticlesPage = ({ onGoToHome, onProfileClick, onOpenArticle }) => {
  const { isDarkMode } = useTheme();
  const [sortBy, setSortBy] = useState("recent");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [filteredArticles, setFilteredArticles] = useState(articlesData);

  // Filter and sort articles
  useEffect(() => {
    let filtered = articlesData;

    // Filter by categories
    if (selectedCategories.length > 0) {
      filtered = filtered.filter(article =>
        selectedCategories.some(category =>
          article.tags.includes(category) || article.category === category
        )
      );
    }

    // Sort articles
    switch (sortBy) {
      case "recent":
        filtered = [...filtered].sort((a, b) => new Date(b.date) - new Date(a.date));
        break;
      case "old":
        filtered = [...filtered].sort((a, b) => new Date(a.date) - new Date(b.date));
        break;
      case "likes":
        filtered = [...filtered].sort((a, b) => b.likes - a.likes);
        break;
      default:
        break;
    }

    setFilteredArticles(filtered);
  }, [sortBy, selectedCategories]);

  const handleSortChange = (newSortBy) => {
    setSortBy(newSortBy);
  };

  const handleCategoryChange = (newCategories) => {
    setSelectedCategories(newCategories);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode ? "bg-[#0D0E12]" : "bg-[#F9FAFB]"
    }`}>
      <ArticlesNavbar onGoToHome={onGoToHome} onProfileClick={onProfileClick} />

      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className={`text-4xl md:text-5xl font-serif font-semibold leading-tight transition-colors duration-300 ${
              isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
            }`}>
              Articles
            </h1>
            
          </div>
          <p className={`text-lg transition-colors duration-300 ${
            isDarkMode ? "text-[#A5AAB5]" : "text-[#4E5157]"
          }`}>
            Discover thoughtful stories and insights from our community of writers.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <ArticlesFilters
            onSortChange={handleSortChange}
            onCategoryChange={handleCategoryChange}
            selectedCategories={selectedCategories}
          />
        </div>

        {/* Results count */}
        <div className="mb-6">
          <p className={`text-sm transition-colors duration-300 ${
            isDarkMode ? "text-[#6E7481]" : "text-[#9A9EA6]"
          }`}>
            Showing {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''}
            {selectedCategories.length > 0 && ` in ${selectedCategories.join(', ')}`}
          </p>
        </div>

        {/* Articles Grid */}
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article, idx) => (
              <div key={article.id}>
                {idx === 0 ? (
                  <ArticleCard {...article} onClick={() => onOpenArticle(article)} />
                ) : (
                  <ArticleCard {...article} />
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className={`text-center py-12 transition-colors duration-300 ${
            isDarkMode ? "text-[#A5AAB5]" : "text-[#4E5157]"
          }`}>
            <p className="text-lg">No articles found matching your filters.</p>
            <p className="text-sm mt-2">Try adjusting your category selection.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ArticlesPage;
