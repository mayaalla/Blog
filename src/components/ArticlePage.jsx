import React, { useState } from "react";
import { useTheme } from "../contexts/ThemeContext";

const ArticlePage = ({ article, onBack }) => {
  const { isDarkMode } = useTheme();
  const [likes, setLikes] = useState(article.likes || 0);
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState([]);
  const [commentInput, setCommentInput] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLike = () => {
    if (!liked) {
      setLikes(likes + 1);
      setLiked(true);
    } else {
      setLikes(likes - 1);
      setLiked(false);
    }
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setComments([
        { text: commentInput, date: new Date().toLocaleString() },
        ...comments,
      ]);
      setCommentInput("");
      setIsSubmitting(false);
    }, 500);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode ? "bg-[#0D0E12]" : "bg-[#F9FAFB]"
    }`}>
      <div className="max-w-3xl mx-auto px-4 py-10">
        <button
          onClick={onBack}
          className={`mb-8 px-4 py-2 rounded-xl font-medium transition-all duration-300 hover:scale-105 cursor-pointer ${
            isDarkMode
              ? "bg-[#1E2128] text-[#E4E6EB] hover:bg-[#2A2D34] border border-[#2A2D34]"
              : "bg-[#F2F4F7] text-[#1C1E21] hover:bg-[#E5E7EB] border border-[#E5E7EB]"
          }`}
        >
          ← Back to Articles
        </button>
        <div className="mb-6">
          <h1 className={`text-4xl font-serif font-bold mb-2 transition-colors duration-300 ${
            isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
          }`}>{article.title}</h1>
          <div className={`flex items-center space-x-4 text-sm mb-2 transition-colors duration-300 ${
            isDarkMode ? "text-[#A5AAB5]" : "text-[#4E5157]"
          }`}>
            <span>By {article.author}</span>
            <span>•</span>
            <span>{article.date}</span>
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            {article.tags && article.tags.map((tag, idx) => (
              <span
                key={idx}
                className={`text-xs font-semibold px-3 py-1 rounded-full transition-all duration-300 ${
                  isDarkMode
                    ? "bg-[#1E2128] text-[#A5AAB5]"
                    : "bg-[#F2F4F7] text-[#4E5157]"
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className={`prose prose-lg max-w-none mb-8 transition-colors duration-300 ${
          isDarkMode ? "prose-invert" : ""
        }`}>
          <p>{article.description}</p>
        </div>
        <div className="flex items-center space-x-4 mb-10">
          <button
            onClick={handleLike}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-semibold transition-all duration-300 hover:scale-105 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#4A90E2] ${
              liked
                ? "bg-[#4A90E2] text-white hover:bg-[#9B51E0]"
                : isDarkMode
                ? "bg-[#1E2128] text-[#E4E6EB] hover:bg-[#2A2D34] border border-[#2A2D34]"
                : "bg-[#F2F4F7] text-[#1C1E21] hover:bg-[#E5E7EB] border border-[#E5E7EB]"
            }`}
            aria-pressed={liked}
          >
            <svg
              className={`w-5 h-5 transition-colors duration-300 ${liked ? "text-[#F2994A]" : ""}`}
              fill={liked ? "#F2994A" : "none"}
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 15l7-7 7 7"
              />
            </svg>
            <span>{likes} Like{likes !== 1 ? "s" : ""}</span>
          </button>
        </div>
        <div className={`rounded-2xl shadow-sm border p-6 mb-8 transition-colors duration-300 ${
          isDarkMode ? "bg-[#16181D] border-[#2A2D34]" : "bg-[#FFFFFF] border-[#E5E7EB]"
        }`}>
          <h2 className={`text-xl font-semibold mb-4 transition-colors duration-300 ${
            isDarkMode ? "text-[#E4E6EB]" : "text-[#1C1E21]"
          }`}>
            Comments
          </h2>
          <form onSubmit={handleCommentSubmit} className="flex items-center space-x-4 mb-6">
            <input
              type="text"
              value={commentInput}
              onChange={e => setCommentInput(e.target.value)}
              placeholder="Add a comment..."
              className={`flex-1 px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:border-[#4A90E2] ${
                isDarkMode
                  ? "bg-[#1E2128] border-[#2A2D34] text-[#E4E6EB] placeholder-[#6E7481]"
                  : "bg-[#F2F4F7] border-[#E5E7EB] text-[#1C1E21] placeholder-[#9A9EA6]"
              }`}
              disabled={isSubmitting}
            />
            <button
              type="submit"
              disabled={isSubmitting || !commentInput.trim()}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#4A90E2] ${
                isDarkMode
                  ? "bg-[#4A90E2] text-white hover:bg-[#9B51E0]"
                  : "bg-[#4A90E2] text-white hover:bg-[#9B51E0]"
              } ${isSubmitting || !commentInput.trim() ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              {isSubmitting ? "Posting..." : "Post"}
            </button>
          </form>
          <div className="space-y-4">
            {comments.length === 0 ? (
              <p className={`text-sm transition-colors duration-300 ${
                isDarkMode ? "text-[#A5AAB5]" : "text-[#4E5157]"
              }`}>
                No comments yet. Be the first to comment!
              </p>
            ) : (
              comments.map((comment, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl transition-colors duration-300 ${
                    isDarkMode
                      ? "bg-[#1E2128] text-[#E4E6EB]"
                      : "bg-[#F2F4F7] text-[#1C1E21]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium">Anonymous</span>
                    <span className="text-xs opacity-70">{comment.date}</span>
                  </div>
                  <div className="text-base">{comment.text}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticlePage;
