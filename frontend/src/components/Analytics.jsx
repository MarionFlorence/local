import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Heart,
  Calendar,
  Share2,
  Gift,
  Eye,
  Clock
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslation } from '../utils/i18n';
import { useTheme } from '../contexts/ThemeContext';
import { mockAnalytics, mockWishlists, mockCategories } from '../data/mockData';

const Analytics = () => {
  const { language } = useLanguage();
  const { t } = useTranslation(language);
  const { isDarkMode } = useTheme();

  const stats = [
    {
      title: 'Total Wishlists',
      value: mockAnalytics.totalWishlists,
      icon: Heart,
      color: 'from-red-500 to-pink-600',
      change: '+2 this month'
    },
    {
      title: 'Total Contributions',
      value: mockAnalytics.totalContributions,
      icon: Gift,
      color: 'from-green-500 to-emerald-600',
      change: '+5 this week'
    },
    {
      title: 'Amount Received',
      value: `$${mockAnalytics.totalAmountReceived}`,
      icon: DollarSign,
      color: 'from-blue-500 to-cyan-600',
      change: '+$320 this month'
    },
    {
      title: 'Profile Views',
      value: '2.4K',
      icon: Eye,
      color: 'from-purple-500 to-indigo-600',
      change: '+12% this week'
    }
  ];

  const categoryPerformance = mockCategories.map(category => {
    const categoryWishlists = mockWishlists.filter(w => w.category === category.id);
    const totalValue = categoryWishlists.reduce((sum, w) => sum + w.totalValue, 0);
    const contributedValue = categoryWishlists.reduce((sum, w) => sum + w.contributedValue, 0);
    const progress = totalValue > 0 ? (contributedValue / totalValue) * 100 : 0;
    
    return {
      ...category,
      wishlists: categoryWishlists.length,
      totalValue,
      contributedValue,
      progress
    };
  }).filter(c => c.wishlists > 0);

  return (
    <div className={`min-h-screen relative overflow-hidden transition-all duration-1000 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900' 
        : 'bg-gradient-to-br from-white via-blue-50/20 to-white'
    }`}>
      
      {/* Liquid Glass Light Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {isDarkMode ? (
          <>
            <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full border border-blue-400/20 animate-pulse"></div>
            <div className="absolute bottom-1/3 left-1/5 w-72 h-72 rounded-full border border-violet-400/25 animate-pulse delay-2000"></div>
            <div className="absolute top-1/2 left-1/3 w-48 h-48 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-3xl animate-pulse delay-3000"></div>
          </>
        ) : (
          <>
            <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full border border-blue-200/30 animate-pulse"></div>
            <div className="absolute bottom-1/3 left-1/5 w-72 h-72 rounded-full border border-violet-200/35 animate-pulse delay-2000"></div>
            <div className="absolute top-1/2 left-1/3 w-48 h-48 rounded-full bg-gradient-to-r from-blue-100/50 to-indigo-100/50 blur-3xl animate-pulse delay-3000"></div>
          </>
        )}
      </div>

      <div className="relative z-10 p-4 md:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div>
            <h1 className={`text-3xl md:text-4xl font-light ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}>
              {t('analytics')}
            </h1>
            <p className={`mt-2 font-light ${
              isDarkMode ? 'text-gray-400' : 'text-slate-600'
            }`}>
              Track your dream performance and insights
            </p>
          </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-white/70 backdrop-blur-sm border-0 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-xs text-green-600 font-medium mt-1">
                      {stat.change}
                    </p>
                  </div>
                  <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center`}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Category Performance */}
          <Card className="bg-white/70 backdrop-blur-sm border-0">
            <CardHeader>
              <CardTitle>Category Performance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {categoryPerformance.map((category) => (
                <div key={category.id} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                        style={{ backgroundColor: category.color + '20', color: category.color }}
                      >
                        {category.icon}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{category.name}</p>
                        <p className="text-sm text-gray-600">
                          {category.wishlists} {category.wishlists === 1 ? 'wishlist' : 'wishlists'}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">
                        ${category.contributedValue} / ${category.totalValue}
                      </p>
                      <p className="text-sm text-gray-600">
                        {Math.round(category.progress)}% funded
                      </p>
                    </div>
                  </div>
                  <Progress value={category.progress} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="bg-white/70 backdrop-blur-sm border-0">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockAnalytics.recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 bg-white/50 rounded-lg">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm font-medium">
                        {activity.user.charAt(0)}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">
                        <span className="font-medium">{activity.user}</span>{' '}
                        {activity.action}
                      </p>
                      <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                        <Clock className="h-3 w-3" />
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Wishlists */}
        <Card className="bg-white/70 backdrop-blur-sm border-0">
          <CardHeader>
            <CardTitle>Top Performing Wishlists</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockWishlists
                .sort((a, b) => (b.contributedValue / b.totalValue) - (a.contributedValue / a.totalValue))
                .slice(0, 3)
                .map((wishlist) => {
                  const progress = (wishlist.contributedValue / wishlist.totalValue) * 100;
                  const category = mockCategories.find(c => c.id === wishlist.category);
                  
                  return (
                    <div key={wishlist.id} className="p-4 bg-white/50 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <h3 className="font-medium text-gray-900">{wishlist.title}</h3>
                          {category && (
                            <Badge 
                              style={{ backgroundColor: category.color + '20', color: category.color }}
                            >
                              {category.icon} {category.name}
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {wishlist.contributors.length}
                          </div>
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-4 w-4" />
                            {wishlist.contributedValue}
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Progress</span>
                          <span className="font-medium">
                            ${wishlist.contributedValue} / ${wishlist.totalValue}
                          </span>
                        </div>
                        <Progress value={progress} className="h-2" />
                        <p className="text-xs text-gray-500">
                          {Math.round(progress)}% funded
                        </p>
                      </div>
                    </div>
                  );
                })}
            </div>
          </CardContent>
        </Card>

        {/* Monthly Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-gradient-to-br from-blue-600 to-purple-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100">This Month</p>
                  <p className="text-2xl font-bold">$1,250</p>
                  <p className="text-sm text-blue-100">+23% from last month</p>
                </div>
                <TrendingUp className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-600 to-emerald-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100">New Contributors</p>
                  <p className="text-2xl font-bold">47</p>
                  <p className="text-sm text-green-100">+8 this week</p>
                </div>
                <Users className="h-8 w-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-600 to-pink-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100">Shares</p>
                  <p className="text-2xl font-bold">156</p>
                  <p className="text-sm text-purple-100">+12 today</p>
                </div>
                <Share2 className="h-8 w-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Analytics;