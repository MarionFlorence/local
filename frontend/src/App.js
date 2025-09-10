import React, { useState } from "react";
import "./App.css";
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { SubscriptionProvider } from './contexts/SubscriptionContext';
import { SoundProvider } from './components/SoundSystem';
import { Toaster } from './components/ui/toaster';
import LandingPage from './components/LandingPage';
import AuthModal from './components/AuthModal';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import WishlistDetail from './components/WishlistDetail';
import Analytics from './components/Analytics';
import Chat from './components/Chat';
import Profile from './components/Profile';
import PublicProfile from './components/PublicProfile';
import CollaborativeDreams from './components/CollaborativeDreams';

const AppContent = () => {
  const { user, isAuthenticated } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedWishlist, setSelectedWishlist] = useState(null);
  const [viewingUserId, setViewingUserId] = useState(null);

  const handleGetStarted = () => {
    if (isAuthenticated) {
      setCurrentView('dashboard');
    } else {
      setShowAuthModal(true);
    }
  };

  const handleViewChange = (view) => {
    setCurrentView(view);
    setSelectedWishlist(null);
    setViewingUserId(null);
  };

  const handleCreateWishlist = () => {
    // This would open a create wishlist modal/form
    console.log('Creating new wishlist...');
  };

  const handleViewWishlist = (wishlist) => {
    setSelectedWishlist(wishlist);
    setCurrentView('wishlist-detail');
  };

  const handleBackToDashboard = () => {
    setSelectedWishlist(null);
    setViewingUserId(null);
    setCurrentView('dashboard');
  };

  const handleViewPublicProfile = (userId) => {
    setViewingUserId(userId);
    setCurrentView('public-profile');
  };

  const handleViewCollaborativeDreams = () => {
    setCurrentView('collaborative-dreams');
  };

  const handleEditWishlist = () => {
    // This would open an edit wishlist modal/form
    console.log('Editing wishlist...');
  };

  if (!isAuthenticated) {
    return (
      <>
        <LandingPage onGetStarted={handleGetStarted} />
        {showAuthModal && (
          <AuthModal onClose={() => setShowAuthModal(false)} />
        )}
      </>
    );
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard 
            onCreateWishlist={handleCreateWishlist}
            onViewWishlist={handleViewWishlist}
            onViewProfile={handleViewPublicProfile}
            onViewCollaborativeDreams={handleViewCollaborativeDreams}
          />
        );
      case 'wishlist-detail':
        return (
          <WishlistDetail 
            wishlist={selectedWishlist}
            onBack={handleBackToDashboard}
            onEdit={handleEditWishlist}
          />
        );
      case 'analytics':
        return <Analytics />;
      case 'chat':
        return <Chat />;
      case 'profile':
        return <Profile />;
      case 'public-profile':
        return (
          <PublicProfile 
            userId={viewingUserId}
            onBack={handleBackToDashboard}
          />
        );
      case 'collaborative-dreams':
        return (
          <CollaborativeDreams 
            onBack={handleBackToDashboard}
          />
        );
      default:
        return (
          <Dashboard 
            onCreateWishlist={handleCreateWishlist}
            onViewWishlist={handleViewWishlist}
            onViewProfile={handleViewPublicProfile}
            onViewCollaborativeDreams={handleViewCollaborativeDreams}
          />
        );
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation 
        activeView={currentView} 
        onViewChange={handleViewChange} 
      />
      {renderCurrentView()}
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <SubscriptionProvider>
            <SoundProvider>
              <div className="App">
                <AppContent />
                <Toaster />
              </div>
            </SoundProvider>
          </SubscriptionProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;