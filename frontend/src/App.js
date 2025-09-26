import React, { useState, useEffect } from "react";
import "./App.css";
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { SubscriptionProvider } from './contexts/SubscriptionContext';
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
import DreamListCreator from './components/DreamListCreator';
import DreamListEditor from './components/DreamListEditor';

const AppContent = () => {
  const { user, isAuthenticated } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedWishlist, setSelectedWishlist] = useState(null);
  const [viewingUserId, setViewingUserId] = useState(null);
  const [editingDreamList, setEditingDreamList] = useState(null);
  const [dreamLists, setDreamLists] = useState(() => {
    const saved = localStorage.getItem('user-dreamlists');
    return saved ? JSON.parse(saved) : [];
  });

  // Save dreamLists to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('user-dreamlists', JSON.stringify(dreamLists));
  }, [dreamLists]);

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
    setCurrentView('create-dreamlist');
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

  const handleCreateSuccess = (newDreamList) => {
    console.log('Creating new dreamlist:', newDreamList);
    setDreamLists(prev => {
      const updated = [...prev, newDreamList];
      console.log('Updated dreamLists:', updated);
      return updated;
    });
    setCurrentView('dashboard');
    // Show success message (you could add toast here)
    console.log('Successfully created dreamlist, returning to dashboard');
  };

  const handleEditWishlist = (dreamList) => {
    setEditingDreamList(dreamList);
    setCurrentView('edit-dreamlist');
  };

  const handleEditSuccess = (updatedDreamList) => {
    console.log('Updating dreamlist:', updatedDreamList);
    setDreamLists(prev => 
      prev.map(dreamList => 
        dreamList.id === updatedDreamList.id ? updatedDreamList : dreamList
      )
    );
    setCurrentView('dashboard');
    setEditingDreamList(null);
    console.log('Successfully updated dreamlist, returning to dashboard');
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
            onEditWishlist={handleEditWishlist}
            dreamLists={dreamLists}
          />
        );
      case 'create-dreamlist':
        return (
          <DreamListCreator 
            onBack={handleBackToDashboard}
            onCreateSuccess={handleCreateSuccess}
          />
        );
      case 'edit-dreamlist':
        return (
          <DreamListEditor 
            dreamlist={editingDreamList}
            onBack={handleBackToDashboard}
            onSaveSuccess={handleEditSuccess}
          />
        );
      case 'wishlist-detail':
        return (
          <WishlistDetail 
            wishlist={selectedWishlist}
            onBack={handleBackToDashboard}
            onEdit={() => handleEditWishlist(selectedWishlist)}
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
            onEditWishlist={handleEditWishlist}
            dreamLists={dreamLists}
          />
        );
    }
  };

  return (
    <div className="min-h-screen">
      {/* Only show Navigation for main views, not for create forms */}
      {currentView !== 'create-dreamlist' && currentView !== 'edit-dreamlist' && (
        <Navigation 
          activeView={currentView} 
          onViewChange={handleViewChange} 
        />
      )}
      {renderCurrentView()}
    </div>
  );
};

function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <AuthProvider>
          <SubscriptionProvider>
            <div className="App">
              <AppContent />
              <Toaster />
            </div>
          </SubscriptionProvider>
        </AuthProvider>
      </ThemeProvider>
    </LanguageProvider>
  );
}

export default App;