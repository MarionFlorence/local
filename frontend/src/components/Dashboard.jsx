import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Plus, Share2, Eye, TrendingUp, Users, DollarSign, Calendar } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslation } from '../utils/i18n';
import { mockWishlists, mockCategories } from '../data/mockData';

const Dashboard = ({ onCreateWishlist, onViewWishlist }) => {
  const { language } = useLanguage();
  const { t } = useTranslation(language);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredWishlists = selectedCategory === 'all' 
    ? mockWishlists 
    : mockWishlists.filter(w => w.category === selectedCategory);

  const totalStats = {
    totalValue: mockWishlists.reduce((sum, w) => sum + w.totalValue, 0),
    totalContributed: mockWishlists.reduce((sum, w) => sum + w.contributedValue, 0),
    totalContributors: mockWishlists.reduce((sum, w) => sum + w.contributors.length, 0),
    activeWishlists: mockWishlists.length
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/30 to-purple-600/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-gradient-to-br from-emerald-400/20 to-cyan-600/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute -bottom-40 right-1/3 w-64 h-64 bg-gradient-to-br from-pink-400/30 to-red-600/30 rounded-full blur-3xl animate-pulse delay-2000"></div>
        <div className="absolute top-10 left-1/4 w-32 h-32 bg-gradient-to-br from-yellow-400/20 to-orange-500/30 rounded-full blur-2xl animate-pulse delay-3000"></div>
      </div>

      <div className="relative z-10 p-4 md:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-violet-400">
                {t('myWishlists')}
              </h1>
              <p className="text-gray-300 mt-3 text-lg">
                Manage your wishlists and track contributions
              </p>
            </div>
            
            <Button 
              onClick={onCreateWishlist}
              className="bg-gradient-to-r from-pink-500 to-violet-600 hover:from-pink-600 hover:to-violet-700 text-white gap-3 px-6 py-3 rounded-2xl font-medium shadow-xl shadow-pink-500/25 border-0 transition-all duration-300 transform hover:scale-105"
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
              className={`font-light rounded-2xl px-6 border border-white/30 transition-all duration-300 ${
                selectedCategory === 'all' 
                  ? 'bg-white/30 backdrop-blur-xl text-gray-800' 
                  : 'bg-white/20 backdrop-blur-xl text-gray-600 hover:bg-white/30'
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
                className={`gap-2 font-light rounded-2xl px-6 border border-white/30 transition-all duration-300 ${
                  selectedCategory === category.id 
                    ? 'bg-white/30 backdrop-blur-xl text-gray-800' 
                    : 'bg-white/20 backdrop-blur-xl text-gray-600 hover:bg-white/30'
                }`}
              >
                <span>{category.icon}</span>
                {category.name}
              </Button>
            ))}
          </div>

          {/* Wishlists Grid */}
          {filteredWishlists.length === 0 ? (
            <Card className="bg-white/20 backdrop-blur-xl border border-white/30 rounded-3xl">
              <CardContent className="p-16 text-center">
                <div className="w-20 h-20 bg-white/30 backdrop-blur-xl rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/40">
                  <Plus className="h-10 w-10 text-gray-500" />
                </div>
                <h3 className="text-2xl font-light text-gray-800 mb-3">
                  {t('noWishlists')}
                </h3>
                <p className="text-gray-600 mb-8 font-light text-lg">
                  Start by creating your first wishlist and sharing it with friends
                </p>
                <Button 
                  onClick={onCreateWishlist}
                  className="bg-white/30 backdrop-blur-xl border border-white/40 text-gray-700 hover:bg-white/40 rounded-2xl px-8 py-3 font-light transition-all duration-300"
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
                    className="group bg-white/20 backdrop-blur-xl border border-white/30 hover:bg-white/30 transition-all duration-500 cursor-pointer rounded-3xl overflow-hidden"
                    onClick={() => onViewWishlist(wishlist)}
                  >
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            {category && (
                              <Badge 
                                className="text-xs font-light bg-white/30 backdrop-blur-xl border border-white/40 text-gray-600 px-3 py-1 rounded-full"
                              >
                                {category.icon} {category.name}
                              </Badge>
                            )}
                            {wishlist.isPublic && (
                              <Badge className="text-xs font-light bg-white/20 backdrop-blur-xl border border-white/30 text-gray-600 px-3 py-1 rounded-full">
                                Public
                              </Badge>
                            )}
                          </div>
                          <CardTitle className="text-xl font-light group-hover:text-gray-800 transition-colors text-gray-700">
                            {wishlist.title}
                          </CardTitle>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 line-clamp-2 font-light">
                        {wishlist.description}
                      </p>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-3">
                          <span className="text-gray-600 font-light">Progress</span>
                          <span className="font-light">
                            ${wishlist.contributedValue} / ${wishlist.totalValue}
                          </span>
                        </div>
                        <Progress value={progress} className="h-2 bg-white/30 backdrop-blur-xl" />
                        <p className="text-xs text-gray-500 mt-2 font-light">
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
                                className="w-8 h-8 rounded-2xl border-2 border-white/50"
                              />
                            ))}
                          </div>
                          <span className="text-xs text-gray-600 font-light">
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
                            className="hover:bg-white/20 rounded-xl"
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
                            className="hover:bg-white/20 rounded-xl"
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