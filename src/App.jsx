
import React, { useState } from "react";
import Navbar from "./components/navbar";
import Hero from "./components/Hero";
import LatestArticlesSection from "./components/LatestArticlesSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Register from "./components/Register";
import ForgotPassword from "./components/ForgotPassword";
import ConfirmCode from "./components/ConfirmCode";
import ResetPassword from "./components/ResetPassword";
import ArticlesPage from "./components/ArticlesPage";
import ProfilePage from "./components/ProfilePage";
import ArticlePage from "./components/ArticlePage";


function App() {
  const [currentPage, setCurrentPage] = useState('home'); // 'home', 'login', 'register', 'forgot-password', 'confirm-code', 'reset-password', 'articles', 'profile'
  const [forgotPasswordData, setForgotPasswordData] = useState({
    email: '',
    code: ''
  });
  const [selectedArticle, setSelectedArticle] = useState(null);

  const handleStartWriting = () => {
    setCurrentPage('login');
  };

  const handleGoToRegister = () => {
    setCurrentPage('register');
  };

  const handleGoToLogin = () => {
    setCurrentPage('login');
  };

  const handleGoToForgotPassword = () => {
    setCurrentPage('forgot-password');
  };

  const handleGoToConfirmCode = (email) => {
    setForgotPasswordData(prev => ({ ...prev, email }));
    setCurrentPage('confirm-code');
  };

  const handleGoToResetPassword = (email, code) => {
    setForgotPasswordData(prev => ({ ...prev, email, code }));
    setCurrentPage('reset-password');
  };

  const handleCloseAuth = () => {
    setCurrentPage('home');
    setForgotPasswordData({ email: '', code: '' });
  };

  const handleGoBackToForgotPassword = () => {
    setCurrentPage('forgot-password');
  };

  const handleGoBackToConfirmCode = () => {
    setCurrentPage('confirm-code');
  };

  const handleGoToHome = () => {
    setCurrentPage('home');
    setForgotPasswordData({ email: '', code: '' });
  };

  const handleLoginSuccess = () => {
    setCurrentPage('articles');
  };

  const handleProfileClick = () => {
    setCurrentPage('profile');
  };

  const handleOpenArticle = (article) => {
    setSelectedArticle(article);
    setCurrentPage("article");
  };
  const handleBackToArticles = () => {
    setCurrentPage("articles");
    setSelectedArticle(null);
  };


  return (
    <>
      {currentPage === 'login' ? (
        <Login 
          onClose={handleCloseAuth} 
          onGoToRegister={handleGoToRegister}
          onGoToForgotPassword={handleGoToForgotPassword}
          onGoToHome={handleGoToHome}
          onLoginSuccess={handleLoginSuccess}
        />
      ) : currentPage === 'register' ? (
        <Register 
          onClose={handleCloseAuth} 
          onGoToLogin={handleGoToLogin}
          onGoToHome={handleGoToHome}
        />
      ) : currentPage === 'forgot-password' ? (
        <ForgotPassword 
          onClose={handleCloseAuth}
          onGoToLogin={handleGoToLogin}
          onGoToConfirmCode={handleGoToConfirmCode}
          onGoToHome={handleGoToHome}
        />
      ) : currentPage === 'confirm-code' ? (
        <ConfirmCode 
          email={forgotPasswordData.email}
          onGoToLogin={handleGoToLogin}
          onGoToResetPassword={handleGoToResetPassword}
          onGoBack={handleGoBackToForgotPassword}
          onGoToHome={handleGoToHome}
        />
      ) : currentPage === 'reset-password' ? (
        <ResetPassword 
          email={forgotPasswordData.email}
          code={forgotPasswordData.code}
          onGoToLogin={handleGoToLogin}
          onGoBack={handleGoBackToConfirmCode}
          onGoToHome={handleGoToHome}
        />
      ) : currentPage === 'article' ? (
        <ArticlePage article={selectedArticle} onBack={handleBackToArticles} />
      ) : currentPage === 'articles' ? (
        <ArticlesPage 
          onGoToHome={handleGoToHome}
          onProfileClick={handleProfileClick}
          onOpenArticle={handleOpenArticle}
        />
      ) : currentPage === 'profile' ? (
        <ProfilePage 
          onGoToHome={handleGoToHome}
          onBackToArticles={handleBackToArticles}
        />
      ) : (
        <>
          <Navbar onStartWriting={handleStartWriting} onGoToHome={handleGoToHome} />
          <Hero onStartWriting={handleStartWriting} />
          <LatestArticlesSection />
          <Contact />
          <Footer />
        </>
      )}
    </>
  );
}

export default App;
