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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              {t('myWishlists')}
            </h1>
            <p className="text-gray-600 mt-2">
              Manage your wishlists and track contributions
            </p>
          </div>
          
          <Button 
            onClick={onCreateWishlist}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 gap-2"
          >
            <Plus className="h-4 w-4" />
            {t('createWishlist')}
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white/70 backdrop-blur-sm border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Value</p>
                  <p className="text-2xl font-bold text-gray-900">
                    ${totalStats.totalValue.toLocaleString()}
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/70 backdrop-blur-sm border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Contributed</p>
                  <p className="text-2xl font-bold text-gray-900">
                    ${totalStats.totalContributed.toLocaleString()}
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/70 backdrop-blur-sm border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Contributors</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {totalStats.totalContributors}
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                  <Users className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/70 backdrop-blur-sm border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Lists</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {totalStats.activeWishlists}
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedCategory('all')}
            className={selectedCategory === 'all' ? 'bg-gradient-to-r from-blue-600 to-purple-600' : ''}
          >
            All Categories
          </Button>
          {mockCategories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(category.id)}
              className={`gap-1 ${selectedCategory === category.id ? 'bg-gradient-to-r from-blue-600 to-purple-600' : ''}`}
            >
              <span>{category.icon}</span>
              {category.name}
            </Button>
          ))}
        </div>

        {/* Wishlists Grid */}
        {filteredWishlists.length === 0 ? (
          <Card className="bg-white/70 backdrop-blur-sm border-0">
            <CardContent className="p-12 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Plus className="h-8 w-8 text-gray-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {t('noWishlists')}
              </h3>
              <p className="text-gray-600 mb-6">
                Start by creating your first wishlist and sharing it with friends
              </p>
              <Button 
                onClick={onCreateWishlist}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                {t('createWishlist')}
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredWishlists.map((wishlist) => {
              const progress = (wishlist.contributedValue / wishlist.totalValue) * 100;
              const category = mockCategories.find(c => c.id === wishlist.category);
              
              return (
                <Card 
                  key={wishlist.id} 
                  className="group bg-white/70 backdrop-blur-sm border-0 hover:shadow-xl transition-all duration-300 cursor-pointer"
                  onClick={() => onViewWishlist(wishlist)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          {category && (
                            <Badge 
                              className="text-xs"
                              style={{ backgroundColor: category.color + '20', color: category.color }}
                            >
                              {category.icon} {category.name}
                            </Badge>
                          )}
                          {wishlist.isPublic && (
                            <Badge variant="secondary" className="text-xs">
                              Public
                            </Badge>
                          )}
                        </div>
                        <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">
                          {wishlist.title}
                        </CardTitle>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {wishlist.description}
                    </p>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-medium">
                          ${wishlist.contributedValue} / ${wishlist.totalValue}
                        </span>
                      </div>
                      <Progress value={progress} className="h-2" />
                      <p className="text-xs text-gray-500 mt-1">
                        {Math.round(progress)}% funded
                      </p>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                          {wishlist.contributors.slice(0, 3).map((contributor, index) => (
                            <img
                              key={index}
                              src={contributor.avatar}
                              alt={contributor.name}
                              className="w-6 h-6 rounded-full border-2 border-white"
                            />
                          ))}
                        </div>
                        <span className="text-xs text-gray-600">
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
  );
};

export default Dashboard;