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

const Analytics = () => {
  const { language } = useLanguage();
  const { t } = useTranslation(language);
  const { isDarkMode } = useTheme();

  // Mock analytics data
  const stats = [
    {
      title: 'Total Dreams',
      value: '12',
      change: '+2.5%',
      icon: Heart,
      color: 'from-pink-500 to-rose-600'
    },
    {
      title: 'Total Contributions',
      value: '$2,847',
      change: '+18.2%',
      icon: DollarSign,
      color: 'from-green-500 to-emerald-600'
    },
    {
      title: 'Contributors',
      value: '147',
      change: '+12.1%',
      icon: Users,
      color: 'from-blue-500 to-cyan-600'
    },
    {
      title: 'Dreams Fulfilled',
      value: '8',
      change: '+25.0%',
      icon: Gift,
      color: 'from-purple-500 to-violet-600'
    }
  ];

  const topDreams = [
    {
      id: 1,
      title: 'MacBook Pro for Creative Work',
      category: 'Tech',
      progress: 85,
      contributed: 2125,
      goal: 2499,
      contributors: 23
    },
    {
      id: 2,
      title: 'Art Supplies for Digital Painting',
      category: 'Art',
      progress: 92,
      contributed: 460,
      goal: 500,
      contributors: 12
    },
    {
      id: 3,
      title: 'Camera for Photography Course',
      category: 'Education',
      progress: 67,
      contributed: 670,
      goal: 999,
      contributors: 18
    }
  ];

  const recentActivity = [
    {
      id: 1,
      action: 'Sarah Johnson contributed $25',
      dream: 'MacBook Pro for Creative Work',
      time: '2 hours ago',
      type: 'contribution'
    },
    {
      id: 2,
      action: 'Dream "Art Supplies" was 90% funded!',
      dream: 'Art Supplies for Digital Painting',
      time: '5 hours ago',
      type: 'milestone'
    },
    {
      id: 3,
      action: 'Alex Chen became a contributor',
      dream: 'Camera for Photography Course',
      time: '1 day ago',
      type: 'new_contributor'
    }
  ];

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
              Analytics Dashboard
            </h1>
            <p className={`mt-2 font-light ${
              isDarkMode ? 'text-gray-400' : 'text-slate-600'
            }`}>
              Track your dream performance and insights
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <Card 
                  key={index}
                  className={`backdrop-blur-lg border transition-all duration-500 hover:scale-105 hover:shadow-xl ${
                    isDarkMode 
                      ? 'bg-white/10 border-white/20 hover:bg-white/15' 
                      : 'bg-white/40 border-blue-200/40 hover:bg-white/50'
                  }`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className={`text-sm font-light ${
                          isDarkMode ? 'text-gray-400' : 'text-slate-600'
                        }`}>
                          {stat.title}
                        </p>
                        <p className={`text-3xl font-light mt-1 ${
                          isDarkMode ? 'text-white' : 'text-slate-900'
                        }`}>
                          {stat.value}
                        </p>
                        <p className="text-sm text-green-500 mt-1">
                          {stat.change}
                        </p>
                      </div>
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg bg-gradient-to-br ${stat.color}`}>
                        <IconComponent className="h-7 w-7 text-white" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Top Performing Dreams */}
            <Card className={`backdrop-blur-lg border shadow-xl ${
              isDarkMode 
                ? 'bg-white/10 border-white/20' 
                : 'bg-white/40 border-blue-200/40'
            }`}>
              <CardHeader>
                <CardTitle className={`font-light ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  Top Performing Dreams
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {topDreams.map((dream) => (
                  <div key={dream.id} className={`p-4 rounded-lg backdrop-blur-lg ${
                    isDarkMode ? 'bg-white/10' : 'bg-white/60'
                  }`}>
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className={`font-medium ${
                          isDarkMode ? 'text-white' : 'text-slate-900'
                        }`}>
                          {dream.title}
                        </h3>
                        <p className={`text-sm ${
                          isDarkMode ? 'text-gray-400' : 'text-slate-600'
                        }`}>
                          {dream.category}
                        </p>
                      </div>
                      <Badge className={`${
                        isDarkMode 
                          ? 'bg-green-500/20 text-green-300 border-green-500/30' 
                          : 'bg-green-100 text-green-700 border-green-200'
                      }`}>
                        {dream.progress}%
                      </Badge>
                    </div>
                    
                    <div className="space-y-2">
                      <Progress value={dream.progress} className="h-2" />
                      <div className="flex justify-between text-sm">
                        <span className={`${
                          isDarkMode ? 'text-gray-400' : 'text-slate-600'
                        }`}>
                          ${dream.contributed} raised
                        </span>
                        <span className={`${
                          isDarkMode ? 'text-gray-400' : 'text-slate-600'
                        }`}>
                          {dream.contributors} contributors
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className={`backdrop-blur-lg border shadow-xl ${
              isDarkMode 
                ? 'bg-white/10 border-white/20' 
                : 'bg-white/40 border-blue-200/40'
            }`}>
              <CardHeader>
                <CardTitle className={`font-light ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className={`flex items-start gap-3 p-3 rounded-lg backdrop-blur-lg ${
                    isDarkMode ? 'bg-white/10' : 'bg-white/60'
                  }`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      activity.type === 'contribution' 
                        ? 'bg-gradient-to-br from-green-500 to-emerald-600'
                        : activity.type === 'milestone'
                          ? 'bg-gradient-to-br from-purple-500 to-violet-600'
                          : 'bg-gradient-to-br from-blue-500 to-cyan-600'
                    }`}>
                      {activity.type === 'contribution' && <DollarSign className="h-4 w-4 text-white" />}
                      {activity.type === 'milestone' && <TrendingUp className="h-4 w-4 text-white" />}
                      {activity.type === 'new_contributor' && <Users className="h-4 w-4 text-white" />}
                    </div>
                    <div className="flex-1">
                      <p className={`text-sm font-medium ${
                        isDarkMode ? 'text-white' : 'text-slate-900'
                      }`}>
                        {activity.action}
                      </p>
                      <p className={`text-xs ${
                        isDarkMode ? 'text-gray-400' : 'text-slate-600'
                      }`}>
                        {activity.dream}
                      </p>
                      <p className={`text-xs flex items-center gap-1 mt-1 ${
                        isDarkMode ? 'text-gray-500' : 'text-slate-500'
                      }`}>
                        <Clock className="h-3 w-3" />
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Monthly Performance */}
          <Card className={`backdrop-blur-lg border shadow-xl ${
            isDarkMode 
              ? 'bg-white/10 border-white/20' 
              : 'bg-white/40 border-blue-200/40'
          }`}>
            <CardHeader>
              <CardTitle className={`font-light ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}>
                Monthly Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className={`text-center p-4 rounded-lg backdrop-blur-lg ${
                  isDarkMode ? 'bg-white/10' : 'bg-white/60'
                }`}>
                  <Calendar className={`h-8 w-8 mx-auto mb-2 ${
                    isDarkMode ? 'text-blue-400' : 'text-blue-600'
                  }`} />
                  <p className={`text-2xl font-light ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    28
                  </p>
                  <p className={`text-sm ${
                    isDarkMode ? 'text-gray-400' : 'text-slate-600'
                  }`}>
                    Days Active
                  </p>
                </div>
                
                <div className={`text-center p-4 rounded-lg backdrop-blur-lg ${
                  isDarkMode ? 'bg-white/10' : 'bg-white/60'
                }`}>
                  <Eye className={`h-8 w-8 mx-auto mb-2 ${
                    isDarkMode ? 'text-purple-400' : 'text-purple-600'
                  }`} />
                  <p className={`text-2xl font-light ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    1,247
                  </p>
                  <p className={`text-sm ${
                    isDarkMode ? 'text-gray-400' : 'text-slate-600'
                  }`}>
                    Dream Views
                  </p>
                </div>
                
                <div className={`text-center p-4 rounded-lg backdrop-blur-lg ${
                  isDarkMode ? 'bg-white/10' : 'bg-white/60'
                }`}>
                  <Share2 className={`h-8 w-8 mx-auto mb-2 ${
                    isDarkMode ? 'text-green-400' : 'text-green-600'
                  }`} />
                  <p className={`text-2xl font-light ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    89
                  </p>
                  <p className={`text-sm ${
                    isDarkMode ? 'text-gray-400' : 'text-slate-600'
                  }`}>
                    Shares
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Analytics;