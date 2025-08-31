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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredWishlists.map((wishlist) => {
                const progress = (wishlist.contributedValue / wishlist.totalValue) * 100;
                const category = mockCategories.find(c => c.id === wishlist.category);
                
                return (
                  <Card 
                    key={wishlist.id} 
                    className="group bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/15 transition-all duration-500 cursor-pointer rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transform hover:scale-105"
                    onClick={() => onViewWishlist(wishlist)}
                  >
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            {category && (
                              <Badge 
                                className="text-xs font-medium bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-xl border border-white/30 text-cyan-300 px-3 py-1 rounded-full"
                              >
                                {category.icon} {category.name}
                              </Badge>
                            )}
                            {wishlist.isPublic && (
                              <Badge className="text-xs font-medium bg-gradient-to-r from-emerald-500/20 to-teal-500/20 backdrop-blur-xl border border-white/30 text-emerald-300 px-3 py-1 rounded-full">
                                Public
                              </Badge>
                            )}
                          </div>
                          <CardTitle className="text-xl font-bold group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-pink-400 group-hover:to-violet-400 transition-all text-white">
                            {wishlist.title}
                          </CardTitle>
                        </div>
                      </div>
                      <p className="text-sm text-gray-300 line-clamp-2">
                        {wishlist.description}
                      </p>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-3">
                          <span className="text-gray-300">Progress</span>
                          <span className="text-white font-medium">
                            ${wishlist.contributedValue} / ${wishlist.totalValue}
                          </span>
                        </div>
                        <Progress 
                          value={progress} 
                          className="h-2 bg-white/20 backdrop-blur-xl" 
                        />
                        <p className="text-xs text-gray-400 mt-2">
                          {Math.round(progress)}% funded
                        </p>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="flex -space-x-2">
                            {wishlist.contributors.slice(0, 3).map((contributor, index) => (
                              <img
                                key={index}
                                src={contributor.avatar}
                                alt={contributor.name}
                                className="w-8 h-8 rounded-2xl border-2 border-white/50 shadow-lg"
                              />
                            ))}
                          </div>
                          <span className="text-xs text-gray-400">
                            {wishlist.contributors.length} {wishlist.contributors.length === 1 ? 'contributor' : 'contributors'}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              // Handle share
                            }}
                            className="hover:bg-white/20 rounded-xl text-gray-400 hover:text-white"
                          >
                            <Share2 className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              onViewWishlist(wishlist);
                            }}
                            className="hover:bg-white/20 rounded-xl text-gray-400 hover:text-white"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;