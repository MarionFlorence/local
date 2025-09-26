import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Plus, Share2, Eye, TrendingUp, Users, DollarSign, Calendar, Sparkles, CheckCircle, Heart, Bell, Settings, Star, Crown, Edit3 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslation } from '../utils/i18n';
import { useTheme } from '../contexts/ThemeContext';
import { mockWishlists, mockCategories } from '../data/mockData';
import PaymentModal from './PaymentModal';
import DonationModal from './DonationModal';
import NotificationCenter from './NotificationCenter';
import CategoryManager from './CategoryManager';

const Dashboard = ({ onCreateWishlist, onViewWishlist, onViewProfile, onViewCollaborativeDreams, onEditWishlist, dreamLists = [] }) => {
  const { language } = useLanguage();
  const { t } = useTranslation(language);
  const { theme, isDarkMode, isOrangeMode, isBlueMode } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showDonationModal, setShowDonationModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showCategoryManager, setShowCategoryManager] = useState(false);
  const [showDemoMode, setShowDemoMode] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedWishlist, setSelectedWishlist] = useState(null);
  const [wishlistsData, setWishlistsData] = useState(() => {
    // Combine mock data with user created dreamLists
    return [...mockWishlists, ...dreamLists];
  });
  const [categories, setCategories] = useState(mockCategories);

  // Update wishlists when dreamLists prop changes
  useEffect(() => {
    setWishlistsData([...mockWishlists, ...dreamLists]);
  }, [dreamLists]);

  const filteredWishlists = selectedCategory === 'all' 
    ? wishlistsData 
    : wishlistsData.filter(w => w.category === selectedCategory);

  const totalStats = {
    totalValue: wishlistsData.reduce((sum, w) => sum + w.totalValue, 0),
    totalContributed: wishlistsData.reduce((sum, w) => sum + w.contributedValue, 0),
    totalContributors: wishlistsData.reduce((sum, w) => sum + w.contributors.length, 0),
    activeWishlists: wishlistsData.length
  };

  const handleMakeWishComeTrue = (item, wishlist) => {
    setSelectedItem(item);
    setSelectedWishlist(wishlist);
    setShowPaymentModal(true);
  };

  const handleJoinAndDonate = (item, wishlist) => {
    setSelectedItem(item);
    setSelectedWishlist(wishlist);
    setShowDonationModal(true);
  };

  const handlePaymentSuccess = (itemId, amount) => {
    // Update the wishlists data to reflect the payment
    setWishlistsData(prev => prev.map(wishlist => {
      if (wishlist.id === selectedWishlist.id) {
        return {
          ...wishlist,
          contributedValue: wishlist.contributedValue + amount,
          items: wishlist.items.map(item => 
            item.id === itemId 
              ? { ...item, contributedAmount: item.price, purchased: true }
              : item
          )
        };
      }
      return wishlist;
    }));
  };

  const handleDonationSuccess = (itemId, amount, donationData) => {
    // Update the wishlists data to reflect the donation
    setWishlistsData(prev => prev.map(wishlist => {
      if (wishlist.id === selectedWishlist.id) {
        return {
          ...wishlist,
          contributedValue: wishlist.contributedValue + amount,
          items: wishlist.items.map(item => 
            item.id === itemId 
              ? { 
                  ...item, 
                  contributedAmount: item.contributedAmount + amount,
                  purchased: (item.contributedAmount + amount) >= item.price
                }
              : item
          )
        };
      }
      return wishlist;
    }));
  };

  return (
    <div className="min-h-screen relative overflow-hidden transition-all duration-1000">
      
      {/* Intensive Gradient Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {isOrangeMode ? (
          <>
            <div className="absolute top-1/6 right-1/4 w-96 h-96 rounded-full border border-orange-300/30 animate-pulse"></div>
            <div className="absolute top-1/6 right-1/4 w-80 h-80 rounded-full border border-orange-400/40 animate-pulse delay-1000"></div>
            <div className="absolute top-1/6 right-1/4 w-64 h-64 rounded-full border border-orange-300/35 animate-pulse delay-2000"></div>
            
            <div className="absolute bottom-1/3 left-1/4 w-72 h-72 rounded-full border border-orange-400/35 animate-pulse delay-500"></div>
            <div className="absolute bottom-1/3 left-1/4 w-56 h-56 rounded-full border border-orange-300/30 animate-pulse delay-1500"></div>
            
            <div className="absolute top-1/2 left-1/4 w-48 h-48 rounded-full bg-gradient-to-r from-orange-300/40 to-orange-400/40 blur-3xl animate-pulse delay-3000"></div>
            <div className="absolute bottom-1/3 right-1/3 w-64 h-64 rounded-full bg-gradient-to-r from-orange-400/30 to-orange-500/30 blur-3xl animate-pulse delay-4000"></div>
          </>
        ) : (
          <>
            <div className="absolute top-1/6 right-1/4 w-96 h-96 rounded-full border border-blue-300/30 animate-pulse"></div>
            <div className="absolute top-1/6 right-1/4 w-80 h-80 rounded-full border border-blue-400/40 animate-pulse delay-1000"></div>
            <div className="absolute top-1/6 right-1/4 w-64 h-64 rounded-full border border-blue-300/35 animate-pulse delay-2000"></div>
            
            <div className="absolute bottom-1/3 left-1/4 w-72 h-72 rounded-full border border-blue-400/35 animate-pulse delay-500"></div>
            <div className="absolute bottom-1/3 left-1/4 w-56 h-56 rounded-full border border-blue-300/30 animate-pulse delay-1500"></div>
            
            <div className="absolute top-1/2 left-1/4 w-48 h-48 rounded-full bg-gradient-to-r from-blue-300/40 to-blue-400/40 blur-3xl animate-pulse delay-3000"></div>
            <div className="absolute bottom-1/3 right-1/3 w-64 h-64 rounded-full bg-gradient-to-r from-blue-400/30 to-blue-500/30 blur-3xl animate-pulse delay-4000"></div>
          </>
        )}
      </div>

      <div className="relative z-10 p-4 md:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-light mb-3 transition-all duration-500 text-black">
                My Dreams
              </h1>
              <p className="text-lg font-light text-black/70">
                Manage your dream lists and track contributions
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Notifications */}
              <Button
                variant="ghost"
                onClick={() => setShowNotifications(true)}
                className="relative rounded-full p-3 transition-all duration-500 transform hover:scale-105 text-black/70 hover:text-black hover:bg-black/10"
              >
                <Bell className="h-5 w-5" />
                <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 text-xs bg-red-500 text-white flex items-center justify-center">
                  3
                </Badge>
              </Button>

              <Button 
                onClick={onCreateWishlist}
                className="gap-3 px-6 py-3 rounded-full font-medium shadow-xl hover:shadow-2xl border-0 transition-all duration-500 transform hover:scale-105 bg-black/10 hover:bg-black/20 text-black backdrop-blur-lg"
              >
                <Plus className="h-5 w-5" />
                Create Dream List
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={`backdrop-blur-lg border transition-all duration-500 hover:scale-105 hover:shadow-xl ${
              isDarkMode 
                ? 'bg-white/10 border-white/20 hover:bg-white/15' 
                : 'bg-white/40 border-blue-200/40 hover:bg-white/50'
            }`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm font-light ${
                      isDarkMode ? 'text-gray-400' : 'text-slate-600'
                    }`}>
                      Total Value
                    </p>
                    <p className={`text-3xl font-light mt-1 ${
                      isDarkMode ? 'text-black' : 'text-slate-900'
                    }`}>
                      ${totalStats.totalValue.toLocaleString()}
                    </p>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <DollarSign className="h-7 w-7 text-black" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-lg border-white/20 transition-all duration-500 hover:scale-105 hover:shadow-xl bg-white/20 hover:bg-white/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-light text-black/70">
                      Contributed
                    </p>
                    <p className="text-3xl font-light mt-1 text-black">
                      ${totalStats.totalContributed.toLocaleString()}
                    </p>
                  </div>
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg ${
                    isOrangeMode 
                      ? 'bg-gradient-to-br from-orange-400 to-orange-600' 
                      : 'bg-gradient-to-br from-blue-400 to-blue-600'
                  }`}>
                    <TrendingUp className="h-7 w-7 text-black" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-lg border-white/20 transition-all duration-500 hover:scale-105 hover:shadow-xl bg-white/20 hover:bg-white/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm font-light ${
                      isDarkMode ? 'text-gray-400' : 'text-slate-600'
                    }`}>
                      Contributors
                    </p>
                    <p className={`text-3xl font-light mt-1 ${
                      isDarkMode ? 'text-black' : 'text-slate-900'
                    }`}>
                      {totalStats.totalContributors}
                    </p>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Users className="h-7 w-7 text-black" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={`backdrop-blur-lg border transition-all duration-500 hover:scale-105 hover:shadow-xl ${
              isDarkMode 
                ? 'bg-white/10 border-white/20 hover:bg-white/15' 
                : 'bg-white/40 border-blue-200/40 hover:bg-white/50'
            }`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm font-light ${
                      isDarkMode ? 'text-gray-400' : 'text-slate-600'
                    }`}>
                      Active Lists
                    </p>
                    <p className={`text-3xl font-light mt-1 ${
                      isDarkMode ? 'text-black' : 'text-slate-900'
                    }`}>
                      {totalStats.activeWishlists}
                    </p>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Calendar className="h-7 w-7 text-black" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant={selectedCategory === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory('all')}
              className={`font-light rounded-full px-6 border transition-all duration-500 transform hover:scale-105 backdrop-blur-lg ${
                selectedCategory === 'all' 
                  ? isDarkMode
                    ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-black border-yellow-400 shadow-xl'
                    : 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-black border-yellow-400 shadow-xl'
                  : isDarkMode
                    ? 'bg-black/10 border-black/20 text-black hover:bg-black/20 hover:text-black'
                    : 'bg-white/40 border-blue-200/40 text-slate-600 hover:bg-white/60 hover:text-slate-900'
              }`}
            >
              All Dreams
            </Button>
            
            {categories.filter(cat => !cat.hidden).map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className={`gap-2 font-light rounded-full px-6 border transition-all duration-500 transform hover:scale-105 backdrop-blur-lg relative ${
                  selectedCategory === category.id 
                    ? isDarkMode
                      ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-black border-yellow-400 shadow-xl'
                      : 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-black border-yellow-400 shadow-xl'
                    : isDarkMode
                      ? 'bg-black/10 border-black/20 text-black hover:bg-black/20 hover:text-black'
                      : 'bg-white/40 border-blue-200/40 text-slate-600 hover:bg-white/60 hover:text-slate-900'
                }`}
              >
                <span>{category.icon}</span>
                {category.name}
                {category.featured && (
                  <Star className="h-3 w-3 text-yellow-600" />
                )}
                {category.popular && (
                  <Badge className="absolute -top-2 -right-2 w-2 h-2 p-0 bg-red-500 rounded-full animate-pulse" />
                )}
              </Button>
            ))}
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowCategoryManager(true)}
              className={`gap-2 font-light rounded-full px-4 border transition-all duration-500 transform hover:scale-105 backdrop-blur-lg ${
                isDarkMode
                  ? 'bg-black/10 border-black/20 text-black hover:bg-black/20 hover:text-black'
                  : 'bg-white/40 border-blue-200/40 text-slate-600 hover:bg-white/60 hover:text-slate-900'
              }`}
            >
              <Settings className="h-4 w-4" />
              Manage
            </Button>
          </div>

          {/* Demo Mode & User Discovery & Collaborative Dreams */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Collaborative Dreams Card */}
            <Card className={`backdrop-blur-lg border shadow-xl transition-all duration-500 hover:scale-105 ${
              isDarkMode 
                ? 'bg-white/10 border-white/20 hover:bg-white/15' 
                : 'bg-white/40 border-blue-200/40 hover:bg-white/50'
            }`}>
              <CardHeader>
                <CardTitle className={`text-lg font-light flex items-center gap-2 ${
                  isDarkMode ? 'text-black' : 'text-slate-900'
                }`}>
                  <Crown className="h-5 w-5 text-purple-500" />
                  Collaborative Dreams
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className={`text-sm ${
                  isDarkMode ? 'text-gray-400' : 'text-slate-600'
                }`}>
                  Create shared dreams and invite others to help make them come true together!
                </p>
                <div className="space-y-2">
                  <Button
                    onClick={() => onViewCollaborativeDreams && onViewCollaborativeDreams()}
                    variant="outline"
                    size="sm"
                    className={`w-full justify-start gap-2 rounded-lg ${
                      isDarkMode 
                        ? 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20' 
                        : 'bg-white/60 border-blue-200/50 text-slate-600 hover:bg-white/80'
                    }`}
                  >
                    <Users className="h-4 w-4" />
                    View Collaborative Dreams
                  </Button>
                  <Button
                    onClick={() => onViewCollaborativeDreams && onViewCollaborativeDreams()}
                    variant="outline"
                    size="sm"
                    className={`w-full justify-start gap-2 rounded-lg ${
                      isDarkMode 
                        ? 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20' 
                        : 'bg-white/60 border-blue-200/50 text-slate-600 hover:bg-white/80'
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                    Create New
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Demo Mode Card */}
            <Card className={`backdrop-blur-lg border shadow-xl transition-all duration-500 hover:scale-105 ${
              isDarkMode 
                ? 'bg-white/10 border-white/20 hover:bg-white/15' 
                : 'bg-white/40 border-blue-200/40 hover:bg-white/50'
            }`}>
              <CardHeader>
                <CardTitle className={`text-lg font-light flex items-center gap-2 ${
                  isDarkMode ? 'text-black' : 'text-slate-900'
                }`}>
                  <Sparkles className="h-5 w-5 text-yellow-500" />
                  Demo Mode
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className={`text-sm ${
                  isDarkMode ? 'text-gray-400' : 'text-slate-600'
                }`}>
                  New to DreamShare? Try our demo features to see how everything works!
                </p>
                <div className="space-y-2">
                  <Button
                    onClick={() => onViewProfile('demo-user')}
                    variant="outline"
                    size="sm"
                    className={`w-full justify-start gap-2 rounded-lg ${
                      isDarkMode 
                        ? 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20' 
                        : 'bg-white/60 border-blue-200/50 text-slate-600 hover:bg-white/80'
                    }`}
                  >
                    <Users className="h-4 w-4" />
                    View Demo Profile
                  </Button>
                  <Button
                    onClick={() => setShowDemoMode(true)}
                    variant="outline"
                    size="sm"
                    className={`w-full justify-start gap-2 rounded-lg ${
                      isDarkMode 
                        ? 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20' 
                        : 'bg-white/60 border-blue-200/50 text-slate-600 hover:bg-white/80'
                    }`}
                  >
                    <Star className="h-4 w-4" />
                    Demo Features
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* User Discovery */}
            <Card className={`backdrop-blur-lg border shadow-xl transition-all duration-500 hover:scale-105 ${
              isDarkMode 
                ? 'bg-white/10 border-white/20 hover:bg-white/15' 
                : 'bg-white/40 border-blue-200/40 hover:bg-white/50'
            }`}>
              <CardHeader>
                <CardTitle className={`text-lg font-light flex items-center gap-2 ${
                  isDarkMode ? 'text-black' : 'text-slate-900'
                }`}>
                  <Users className="h-5 w-5 text-blue-500" />
                  Discover Dreamers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-4">
                  {[
                    { 
                      id: 'demo-user', 
                      name: 'Alex Dream Maker', 
                      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex&backgroundColor=c0aede',
                      dreams: 12,
                      completed: 8,
                      badge: 'Magician'
                    },
                    { 
                      id: 'user-2', 
                      name: 'Sarah Explorer', 
                      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah&backgroundColor=b6e3f4',
                      dreams: 6,
                      completed: 3,
                      badge: 'Dreamer'
                    }
                  ].map((user) => (
                    <div 
                      key={user.id}
                      onClick={() => onViewProfile(user.id)}
                      className={`p-3 rounded-xl cursor-pointer transition-all duration-300 hover:scale-105 ${
                        isDarkMode ? 'bg-white/10 hover:bg-white/20' : 'bg-white/50 hover:bg-white/70'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <img 
                          src={user.avatar} 
                          alt={user.name}
                          className="w-8 h-8 rounded-full"
                        />
                        <div className="flex-1">
                          <h4 className={`font-medium text-xs ${
                            isDarkMode ? 'text-black' : 'text-slate-900'
                          }`}>
                            {user.name}
                          </h4>
                          <Badge 
                            className={`text-xs ${
                              user.badge === 'Magician' 
                                ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white'
                                : 'bg-gray-500/20 text-gray-400'
                            }`}
                          >
                            {user.badge}
                          </Badge>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-1 text-xs">
                        <div className={isDarkMode ? 'text-gray-400' : 'text-slate-600'}>
                          {user.dreams} dreams
                        </div>
                        <div className={isDarkMode ? 'text-gray-400' : 'text-slate-600'}>
                          {user.completed} completed
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Wishlists Grid */}
          {filteredWishlists.length === 0 ? (
            <Card className={`backdrop-blur-lg border shadow-xl ${
              isDarkMode 
                ? 'bg-white/10 border-white/20' 
                : 'bg-white/40 border-blue-200/40'
            }`}>
              <CardContent className="p-16 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-violet-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                  <Plus className="h-10 w-10 text-black" />
                </div>
                <h3 className={`text-2xl font-light mb-3 ${
                  isDarkMode ? 'text-black' : 'text-slate-900'
                }`}>
                  {t('noWishlists')}
                </h3>
                <p className={`text-lg font-light mb-8 ${
                  isDarkMode ? 'text-gray-400' : 'text-slate-600'
                }`}>
                  Start by creating your first wishlist and sharing it with friends
                </p>
                <Button 
                  onClick={onCreateWishlist}
                  className={`rounded-full px-8 py-3 font-light shadow-xl border-0 transition-all duration-500 transform hover:scale-105 ${
                    isDarkMode 
                      ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black' 
                      : 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black'
                  }`}
                >
                  {t('createWishlist')}
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-8">
              {filteredWishlists.map((wishlist) => {
                const progress = (wishlist.contributedValue / wishlist.totalValue) * 100;
                const category = categories.find(c => c.id === wishlist.category);
                
                return (
                  <Card 
                    key={wishlist.id}
                    className={`backdrop-blur-lg border shadow-xl transition-all duration-500 hover:shadow-2xl ${
                      isDarkMode 
                        ? 'bg-white/10 border-white/20 hover:bg-white/15' 
                        : 'bg-white/40 border-blue-200/40 hover:bg-white/50'
                    }`}
                  >
                    <CardHeader>
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <CardTitle className={`text-xl font-light ${
                              isDarkMode ? 'text-black' : 'text-slate-900'
                            }`}>
                              {wishlist.title}
                            </CardTitle>
                            {category && (
                              <Badge 
                                className={`text-xs font-light backdrop-blur-lg ${
                                  isDarkMode 
                                    ? 'bg-white/20 text-gray-300 border-white/30' 
                                    : 'bg-white/50 text-slate-600 border-blue-200/50'
                                }`}
                              >
                                {category.icon} {category.name}
                              </Badge>
                            )}
                            {wishlist.isPublic && (
                              <Badge className={`text-xs font-light backdrop-blur-lg ${
                                isDarkMode 
                                  ? 'bg-green-500/20 text-green-300 border-green-500/40' 
                                  : 'bg-green-100/80 text-green-700 border-green-200/60'
                              }`}>
                                Public
                              </Badge>
                            )}
                          </div>
                          <p className={`text-sm font-light ${
                            isDarkMode ? 'text-gray-400' : 'text-slate-600'
                          }`}>
                            {wishlist.description}
                          </p>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onViewWishlist(wishlist)}
                            className={`gap-2 backdrop-blur-lg rounded-full ${
                              isDarkMode 
                                ? 'text-black hover:text-black hover:bg-black/10 border border-black/20' 
                                : 'text-slate-500 hover:text-slate-900 hover:bg-white/50 border border-blue-200/40'
                            }`}
                          >
                            <Eye className="h-4 w-4" />
                            View Details
                          </Button>
                          {/* Only show edit button for user-created dreamlists */}
                          {dreamLists.find(dl => dl.id === wishlist.id) && onEditWishlist && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => onEditWishlist(wishlist)}
                              className={`gap-2 backdrop-blur-lg rounded-full ${
                                isDarkMode 
                                  ? 'text-purple-400 hover:text-purple-300 hover:bg-purple-500/10 border border-purple-400/20' 
                                  : 'text-purple-500 hover:text-purple-700 hover:bg-purple-50 border border-purple-200/40'
                              }`}
                            >
                              <Edit3 className="h-4 w-4" />
                              Edit
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-6">
                      {/* Progress Overview */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className={`font-light ${
                            isDarkMode ? 'text-gray-400' : 'text-slate-600'
                          }`}>
                            Overall Progress
                          </span>
                          <span className={`font-light ${
                            isDarkMode ? 'text-black' : 'text-slate-900'
                          }`}>
                            ${wishlist.contributedValue} / ${wishlist.totalValue}
                          </span>
                        </div>
                        <Progress value={progress} className="h-2" />
                        <p className={`text-xs font-light ${
                          isDarkMode ? 'text-gray-500' : 'text-slate-500'
                        }`}>
                          {Math.round(progress)}% funded
                        </p>
                      </div>

                      {/* Wishlist Items */}
                      <div className="space-y-3">
                        <h4 className={`text-sm font-light ${
                          isDarkMode ? 'text-gray-300' : 'text-slate-700'
                        }`}>
                          Items ({wishlist.items.length})
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {wishlist.items.slice(0, 4).map((item) => {
                            const itemProgress = (item.contributedAmount / item.price) * 100;
                            const remainingAmount = item.price - item.contributedAmount;
                            
                            return (
                              <Card 
                                key={item.id}
                                className={`backdrop-blur-lg border ${
                                  isDarkMode 
                                    ? 'bg-white/5 border-white/20' 
                                    : 'bg-white/60 border-blue-200/50'
                                }`}
                              >
                                <CardContent className="p-4">
                                  <div className="flex items-start gap-3">
                                    <img 
                                      src={item.image} 
                                      alt={item.name}
                                      className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                                    />
                                    <div className="flex-1 min-w-0">
                                      <h5 className={`text-sm font-light truncate ${
                                        isDarkMode ? 'text-black' : 'text-slate-900'
                                      }`}>
                                        {item.name}
                                      </h5>
                                      <p className={`text-xs font-light ${
                                        isDarkMode ? 'text-gray-400' : 'text-slate-600'
                                      }`}>
                                        ${item.price}
                                      </p>
                                      <div className="mt-2">
                                        <Progress value={itemProgress} className="h-1" />
                                        <p className={`text-xs mt-1 font-light ${
                                          isDarkMode ? 'text-gray-500' : 'text-slate-500'
                                        }`}>
                                          ${item.contributedAmount} contributed
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                  
                                  {item.purchased ? (
                                    <div className={`flex items-center justify-center gap-1 mt-3 py-2 px-3 rounded-full text-xs font-light backdrop-blur-lg ${
                                      isDarkMode 
                                        ? 'bg-green-500/20 text-green-300 border border-green-500/40' 
                                        : 'bg-green-100/80 text-green-700 border border-green-200/60'
                                    }`}>
                                      <CheckCircle className="h-3 w-3" />
                                      Fulfilled ✨
                                    </div>
                                  ) : (
                                    <div className="mt-3 space-y-2">
                                      {/* Join & Donate Button */}
                                      <Button
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleJoinAndDonate(item, wishlist);
                                        }}
                                        size="sm"
                                        variant="outline"
                                        className={`w-full gap-1 text-xs rounded-full font-light backdrop-blur-lg border transition-all duration-500 transform hover:scale-105 ${
                                          isDarkMode 
                                            ? 'bg-black/10 border-black/20 text-black hover:bg-black/20 hover:text-black' 
                                            : 'bg-white/60 border-blue-200/50 text-slate-600 hover:bg-white/80 hover:text-slate-900'
                                        }`}
                                      >
                                        <Heart className="h-3 w-3" />
                                        Join & Donate
                                      </Button>
                                      
                                      {/* Make Wish Come True Button - only if remaining amount > 0 */}
                                      {remainingAmount > 0 && (
                                        <Button
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleMakeWishComeTrue(item, wishlist);
                                          }}
                                          size="sm"
                                          className={`w-full gap-1 text-xs rounded-full font-light border-0 shadow-lg transition-all duration-500 transform hover:scale-105 ${
                                            isDarkMode 
                                              ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black' 
                                              : 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black'
                                          }`}
                                        >
                                          <Sparkles className="h-3 w-3" />
                                          Make Come True (${remainingAmount})
                                        </Button>
                                      )}
                                    </div>
                                  )}
                                </CardContent>
                              </Card>
                            );
                          })}
                        </div>
                        {wishlist.items.length > 4 && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onViewWishlist(wishlist)}
                            className={`w-full backdrop-blur-lg rounded-full ${
                              isDarkMode 
                                ? 'text-black hover:text-black hover:bg-black/10 border border-black/20' 
                                : 'text-slate-500 hover:text-slate-900 hover:bg-white/50 border border-blue-200/40'
                            }`}
                          >
                            View {wishlist.items.length - 4} more items →
                          </Button>
                        )}
                      </div>

                      {/* Contributors */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="flex -space-x-2">
                            {wishlist.contributors.slice(0, 3).map((contributor, index) => (
                              <img
                                key={index}
                                src={contributor.avatar}
                                alt={contributor.name}
                                className="w-8 h-8 rounded-full border-2 border-white/50"
                              />
                            ))}
                          </div>
                          <span className={`text-xs font-light ${
                            isDarkMode ? 'text-gray-400' : 'text-slate-600'
                          }`}>
                            {wishlist.contributors.length} {wishlist.contributors.length === 1 ? 'contributor' : 'contributors'}
                          </span>
                        </div>
                        
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            // Handle share
                          }}
                          className={`backdrop-blur-lg rounded-full ${
                            isDarkMode 
                              ? 'text-black hover:text-black hover:bg-black/10 border border-black/20' 
                              : 'text-slate-500 hover:text-slate-900 hover:bg-white/50 border border-blue-200/40'
                          }`}
                        >
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        item={selectedItem}
        wishlistTitle={selectedWishlist?.title}
        onPaymentSuccess={handlePaymentSuccess}
      />

      {/* Donation Modal */}
      <DonationModal
        isOpen={showDonationModal}
        onClose={() => setShowDonationModal(false)}
        item={selectedItem}
        wishlistTitle={selectedWishlist?.title}
        onDonationSuccess={handleDonationSuccess}
        minAmount={5}
      />

      {/* Notification Center */}
      <NotificationCenter
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
      />

      {/* Category Manager */}
      <CategoryManager
        isOpen={showCategoryManager}
        onClose={() => setShowCategoryManager(false)}
        onCategoriesUpdate={setCategories}
      />

      {/* Demo Mode Modal */}
      {showDemoMode && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-[9999]">
          <Card className={`w-full max-w-2xl backdrop-blur-xl border shadow-2xl rounded-3xl ${
            isDarkMode 
              ? 'bg-slate-900/90 border-white/20' 
              : 'bg-white/90 border-blue-200/40'
          }`}>
            <CardHeader className="text-center relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowDemoMode(false)}
                className={`absolute right-4 top-4 rounded-full w-10 h-10 p-0 ${
                  isDarkMode ? 'text-gray-400 hover:text-white hover:bg-white/20' : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                }`}
              >
                <Plus className="h-5 w-5 rotate-45" />
              </Button>

              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-yellow-400 to-yellow-500 flex items-center justify-center mb-4">
                <Sparkles className="h-8 w-8 text-black" />
              </div>
              
              <CardTitle className={`text-2xl font-light mb-2 ${
                isDarkMode ? 'text-black' : 'text-slate-900'
              }`}>
                Welcome to Demo Mode! 🎉
              </CardTitle>
              <p className={`text-lg font-light ${
                isDarkMode ? 'text-gray-400' : 'text-slate-600'
              }`}>
                Here's how to explore DreamShare like a pro
              </p>
            </CardHeader>

            <CardContent className="space-y-6 p-6">
              <div className="grid gap-4">
                <div className={`p-4 rounded-xl ${
                  isDarkMode ? 'bg-white/10' : 'bg-white/60'
                }`}>
                  <h3 className={`font-medium mb-2 flex items-center gap-2 ${
                    isDarkMode ? 'text-black' : 'text-slate-900'
                  }`}>
                    <Users className="h-5 w-5 text-blue-500" />
                    Explore Profiles
                  </h3>
                  <p className={`text-sm ${
                    isDarkMode ? 'text-gray-400' : 'text-slate-600'
                  }`}>
                    Click "View Demo Profile" to see how public profiles work and what others can see about you.
                  </p>
                </div>

                <div className={`p-4 rounded-xl ${
                  isDarkMode ? 'bg-white/10' : 'bg-white/60'
                }`}>
                  <h3 className={`font-medium mb-2 flex items-center gap-2 ${
                    isDarkMode ? 'text-black' : 'text-slate-900'
                  }`}>
                    <Heart className="h-5 w-5 text-red-500" />
                    Test Contributions
                  </h3>
                  <p className={`text-sm ${
                    isDarkMode ? 'text-gray-400' : 'text-slate-600'
                  }`}>
                    Try "Make Wish Come True" or "Join & Donate" buttons to see the payment flow (no real money involved!).
                  </p>
                </div>

                <div className={`p-4 rounded-xl ${
                  isDarkMode ? 'bg-white/10' : 'bg-white/60'
                }`}>
                  <h3 className={`font-medium mb-2 flex items-center gap-2 ${
                    isDarkMode ? 'text-black' : 'text-slate-900'
                  }`}>
                    <Settings className="h-5 w-5 text-gray-500" />
                    Customize Your Experience
                  </h3>
                  <p className={`text-sm ${
                    isDarkMode ? 'text-gray-400' : 'text-slate-600'
                  }`}>
                    Update your profile with real social links and photos - they'll be saved automatically!
                  </p>
                </div>

                <div className={`p-4 rounded-xl ${
                  isDarkMode ? 'bg-white/10' : 'bg-white/60'
                }`}>
                  <h3 className={`font-medium mb-2 flex items-center gap-2 ${
                    isDarkMode ? 'text-black' : 'text-slate-900'
                  }`}>
                    <Sparkles className="h-5 w-5 text-yellow-500" />
                    Upgrade for More
                  </h3>
                  <p className={`text-sm ${
                    isDarkMode ? 'text-gray-400' : 'text-slate-600'
                  }`}>
                    Try the subscription modal to see Magician plan benefits (test mode - no payment required).
                  </p>
                </div>
              </div>

              <div className="flex justify-center">
                <Button
                  onClick={() => setShowDemoMode(false)}
                  className={`px-8 py-3 rounded-full font-light border-0 shadow-xl transition-all duration-500 transform hover:scale-105 ${
                    isDarkMode 
                      ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black' 
                      : 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black'
                  }`}
                >
                  Got It! Let's Start Dreaming ✨
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Dashboard;