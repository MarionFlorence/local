import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Plus, Share2, Eye, TrendingUp, Users, DollarSign, Calendar, Sparkles, CheckCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslation } from '../utils/i18n';
import { useTheme } from '../contexts/ThemeContext';
import { mockWishlists, mockCategories } from '../data/mockData';
import PaymentModal from './PaymentModal';

const Dashboard = ({ onCreateWishlist, onViewWishlist }) => {
  const { language } = useLanguage();
  const { t } = useTranslation(language);
  const { isDarkMode } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedWishlist, setSelectedWishlist] = useState(null);
  const [wishlistsData, setWishlistsData] = useState(mockWishlists);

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

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50/50 to-blue-50/30"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-100/30 to-indigo-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-gradient-to-br from-purple-100/20 to-pink-200/25 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute -bottom-40 right-1/3 w-64 h-64 bg-gradient-to-br from-emerald-100/25 to-teal-200/30 rounded-full blur-3xl animate-pulse delay-2000"></div>
        <div className="absolute top-10 left-1/4 w-32 h-32 bg-gradient-to-br from-yellow-100/20 to-amber-200/25 rounded-full blur-2xl animate-pulse delay-3000"></div>
      </div>

      <div className="relative z-10 p-4 md:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-gray-700">
                {t('myWishlists')}
              </h1>
              <p className="text-gray-600 mt-3 text-lg">
                Manage your wishlists and track contributions
              </p>
            </div>
            
            <Button 
              onClick={onCreateWishlist}
              className="bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 text-white gap-3 px-6 py-3 rounded-2xl font-medium shadow-lg shadow-yellow-400/20 border-0 transition-all duration-300 transform hover:scale-105"
            >
              <Plus className="h-5 w-5" />
              {t('createWishlist')}
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/15 transition-all duration-500 rounded-3xl shadow-xl hover:shadow-2xl transform hover:scale-105">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-300">Total Value</p>
                    <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 mt-1">
                      ${totalStats.totalValue.toLocaleString()}
                    </p>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/25">
                    <DollarSign className="h-7 w-7 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/15 transition-all duration-500 rounded-3xl shadow-xl hover:shadow-2xl transform hover:scale-105">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-300">Contributed</p>
                    <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mt-1">
                      ${totalStats.totalContributed.toLocaleString()}
                    </p>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
                    <TrendingUp className="h-7 w-7 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/15 transition-all duration-500 rounded-3xl shadow-xl hover:shadow-2xl transform hover:scale-105">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-300">Contributors</p>
                    <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400 mt-1">
                      {totalStats.totalContributors}
                    </p>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-violet-400 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg shadow-violet-500/25">
                    <Users className="h-7 w-7 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/15 transition-all duration-500 rounded-3xl shadow-xl hover:shadow-2xl transform hover:scale-105">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-300">Active Lists</p>
                    <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400 mt-1">
                      {totalStats.activeWishlists}
                    </p>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-red-600 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/25">
                    <Calendar className="h-7 w-7 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3">
            <Button
              variant={selectedCategory === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory('all')}
              className={`font-medium rounded-2xl px-6 border border-gray-200/30 transition-all duration-300 transform hover:scale-105 ${
                selectedCategory === 'all' 
                  ? 'bg-gradient-to-r from-yellow-400 to-amber-500 text-white shadow-lg shadow-yellow-400/20' 
                  : 'bg-white/40 backdrop-blur-md text-gray-700 hover:bg-white/60 hover:text-gray-900'
              }`}
            >
              All Categories
            </Button>
            {mockCategories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className={`gap-2 font-medium rounded-2xl px-6 border border-gray-200/30 transition-all duration-300 transform hover:scale-105 ${
                  selectedCategory === category.id 
                    ? 'bg-gradient-to-r from-yellow-400 to-amber-500 text-white shadow-lg shadow-yellow-400/20' 
                    : 'bg-white/40 backdrop-blur-md text-gray-700 hover:bg-white/60 hover:text-gray-900'
                }`}
              >
                <span>{category.icon}</span>
                {category.name}
              </Button>
            ))}
          </div>

          {/* Wishlists Grid */}
          {filteredWishlists.length === 0 ? (
            <Card className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-xl">
              <CardContent className="p-16 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-violet-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-pink-500/25">
                  <Plus className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  {t('noWishlists')}
                </h3>
                <p className="text-gray-300 mb-8 text-lg">
                  Start by creating your first wishlist and sharing it with friends
                </p>
                <Button 
                  onClick={onCreateWishlist}
                  className="bg-gradient-to-r from-pink-500 to-violet-600 hover:from-pink-600 hover:to-violet-700 text-white rounded-2xl px-8 py-3 font-medium shadow-xl shadow-pink-500/25 border-0 transition-all duration-300 transform hover:scale-105"
                >
                  {t('createWishlist')}
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-8">
              {filteredWishlists.map((wishlist) => {
                const progress = (wishlist.contributedValue / wishlist.totalValue) * 100;
                const category = mockCategories.find(c => c.id === wishlist.category);
                
                return (
                  <Card 
                    key={wishlist.id}
                    className={`${
                      isDarkMode 
                        ? 'bg-white/5 backdrop-blur-sm border-white/10' 
                        : 'bg-white/70 backdrop-blur-sm border-slate-200/20'
                    } rounded-3xl shadow-xl`}
                  >
                    <CardHeader>
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <CardTitle className={`text-xl font-light ${
                              isDarkMode ? 'text-white' : 'text-slate-900'
                            }`}>
                              {wishlist.title}
                            </CardTitle>
                            {category && (
                              <Badge 
                                className={`text-xs ${
                                  isDarkMode 
                                    ? 'bg-white/10 text-gray-300 border-white/20' 
                                    : 'bg-slate-100 text-slate-700 border-slate-200'
                                }`}
                              >
                                {category.icon} {category.name}
                              </Badge>
                            )}
                            {wishlist.isPublic && (
                              <Badge className={`text-xs ${
                                isDarkMode 
                                  ? 'bg-green-500/20 text-green-300 border-green-500/30' 
                                  : 'bg-green-100 text-green-700 border-green-200'
                              }`}>
                                Public
                              </Badge>
                            )}
                          </div>
                          <p className={`text-sm ${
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
                            className={`gap-2 ${
                              isDarkMode 
                                ? 'text-gray-400 hover:text-white hover:bg-white/10' 
                                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/50'
                            }`}
                          >
                            <Eye className="h-4 w-4" />
                            View Details
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-6">
                      {/* Progress Overview */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className={`${
                            isDarkMode ? 'text-gray-400' : 'text-slate-600'
                          }`}>
                            Overall Progress
                          </span>
                          <span className={`font-medium ${
                            isDarkMode ? 'text-white' : 'text-slate-900'
                          }`}>
                            ${wishlist.contributedValue} / ${wishlist.totalValue}
                          </span>
                        </div>
                        <Progress value={progress} className="h-2" />
                        <p className={`text-xs ${
                          isDarkMode ? 'text-gray-500' : 'text-slate-500'
                        }`}>
                          {Math.round(progress)}% funded
                        </p>
                      </div>

                      {/* Wishlist Items */}
                      <div className="space-y-3">
                        <h4 className={`text-sm font-medium ${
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
                                className={`${
                                  isDarkMode 
                                    ? 'bg-white/5 border-white/10' 
                                    : 'bg-white/50 border-slate-200/30'
                                } backdrop-blur-sm`}
                              >
                                <CardContent className="p-4">
                                  <div className="flex items-start gap-3">
                                    <img 
                                      src={item.image} 
                                      alt={item.name}
                                      className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                                    />
                                    <div className="flex-1 min-w-0">
                                      <h5 className={`text-sm font-medium truncate ${
                                        isDarkMode ? 'text-white' : 'text-slate-900'
                                      }`}>
                                        {item.name}
                                      </h5>
                                      <p className={`text-xs ${
                                        isDarkMode ? 'text-gray-400' : 'text-slate-600'
                                      }`}>
                                        ${item.price}
                                      </p>
                                      <div className="mt-2">
                                        <Progress value={itemProgress} className="h-1" />
                                        <p className={`text-xs mt-1 ${
                                          isDarkMode ? 'text-gray-500' : 'text-slate-500'
                                        }`}>
                                          ${item.contributedAmount} contributed
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                  
                                  {item.purchased ? (
                                    <div className={`flex items-center justify-center gap-1 mt-3 py-2 px-3 rounded-full text-xs font-medium ${
                                      isDarkMode 
                                        ? 'bg-green-500/20 text-green-300 border border-green-500/30' 
                                        : 'bg-green-100 text-green-700 border border-green-200'
                                    }`}>
                                      <CheckCircle className="h-3 w-3" />
                                      Fulfilled ✨
                                    </div>
                                  ) : remainingAmount > 0 ? (
                                    <Button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleMakeWishComeTrue(item, wishlist);
                                      }}
                                      size="sm"
                                      className={`w-full mt-3 gap-1 text-xs rounded-full font-light ${
                                        isDarkMode 
                                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600' 
                                          : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                                      } text-white border-0`}
                                    >
                                      <Sparkles className="h-3 w-3" />
                                      Make Come True (${remainingAmount})
                                    </Button>
                                  ) : null}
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
                            className={`w-full ${
                              isDarkMode 
                                ? 'text-gray-400 hover:text-white hover:bg-white/10' 
                                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/50'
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
                          <span className={`text-xs ${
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
                          className={`${
                            isDarkMode 
                              ? 'text-gray-400 hover:text-white hover:bg-white/10' 
                              : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/50'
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
    </div>
  );
};

export default Dashboard;