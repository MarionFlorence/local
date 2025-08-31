import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Heart, Shield, Share2, MessageCircle, BarChart3, ArrowRight, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslation } from '../utils/i18n';
import { useTheme } from '../contexts/ThemeContext';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '../contexts/AuthContext';

const LandingPage = ({ onGetStarted }) => {
  const { language } = useLanguage();
  const { t } = useTranslation(language);
  const { user } = useAuth();
  const { isDarkMode } = useTheme();

  const features = [
    {
      icon: Shield,
      titleKey: 'feature1Title',
      descKey: 'feature1Desc',
      lightGradient: 'from-amber-300 via-yellow-400 to-orange-400',
      darkGradient: 'from-emerald-400 via-teal-500 to-cyan-600'
    },
    {
      icon: Share2,
      titleKey: 'feature2Title',
      descKey: 'feature2Desc',
      lightGradient: 'from-pink-300 via-purple-400 to-indigo-400',
      darkGradient: 'from-blue-400 via-purple-500 to-pink-600'
    },
    {
      icon: MessageCircle,
      titleKey: 'feature3Title',
      descKey: 'feature3Desc',
      lightGradient: 'from-emerald-300 via-teal-400 to-cyan-400',
      darkGradient: 'from-violet-400 via-purple-500 to-indigo-600'
    },
    {
      icon: BarChart3,
      titleKey: 'feature4Title',
      descKey: 'feature4Desc',
      lightGradient: 'from-rose-300 via-pink-400 to-purple-400',
      darkGradient: 'from-orange-400 via-red-500 to-pink-600'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      text: 'Amazing platform! My friends helped me get my dream camera for my photography hobby.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah&backgroundColor=b6e3f4,c0aede,d1d4f9,c084fc,fde68a',
      rating: 5
    },
    {
      name: 'Alex Chen',
      text: 'The payment system is so secure and easy to use. Love contributing to friends\' dreams!',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex&backgroundColor=fbb6ce,c084fc,a78bfa,ec4899,f472b6',
      rating: 5
    },
    {
      name: 'Maria Garcia',
      text: 'Social sharing features are fantastic. Got so many contributions through Instagram!',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria&backgroundColor=86efac,4ade80,22d3ee,38bdf8,fb7185',
      rating: 5
    }
  ];

  return (
    <div className={`min-h-screen relative overflow-hidden transition-all duration-700 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900' 
        : 'bg-gradient-to-br from-white via-yellow-50/30 to-orange-50/20'
    }`}>
      
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {isDarkMode ? (
          // Dark mode background
          <>
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/30 to-purple-600/30 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute top-1/2 -left-40 w-96 h-96 bg-gradient-to-br from-emerald-400/20 to-cyan-600/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
            <div className="absolute -bottom-40 right-1/3 w-64 h-64 bg-gradient-to-br from-pink-400/30 to-red-600/30 rounded-full blur-3xl animate-pulse delay-2000"></div>
            <div className="absolute top-10 left-1/4 w-32 h-32 bg-gradient-to-br from-yellow-400/20 to-orange-500/30 rounded-full blur-2xl animate-pulse delay-3000"></div>
          </>
        ) : (
          // Light mode background with iridescent bubbles
          <>
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-yellow-200/40 to-amber-300/40 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute top-1/2 -left-40 w-96 h-96 bg-gradient-to-br from-pink-200/30 to-purple-300/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
            <div className="absolute -bottom-40 right-1/3 w-64 h-64 bg-gradient-to-br from-emerald-200/40 to-cyan-300/40 rounded-full blur-3xl animate-pulse delay-2000"></div>
            <div className="absolute top-10 left-1/4 w-32 h-32 bg-gradient-to-br from-orange-200/30 to-rose-300/30 rounded-full blur-2xl animate-pulse delay-3000"></div>
            <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-gradient-to-br from-indigo-200/20 to-purple-300/30 rounded-full blur-2xl animate-pulse delay-4000"></div>
          </>
        )}
      </div>

      {/* Navigation */}
      <nav className={`relative z-50 backdrop-blur-xl sticky top-0 transition-all duration-500 ${
        isDarkMode 
          ? 'bg-black/20 border-b border-white/10' 
          : 'bg-white/40 border-b border-white/30 shadow-lg shadow-yellow-200/20'
      }`}>
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border shadow-lg transition-all duration-500 ${
              isDarkMode 
                ? 'bg-gradient-to-br from-pink-500 to-violet-600 border-white/20 shadow-pink-500/25' 
                : 'bg-gradient-to-br from-yellow-400 to-orange-500 border-white/40 shadow-yellow-400/30'
            }`}>
              <Heart className="h-6 w-6 text-white" />
            </div>
            <span className={`text-2xl font-bold transition-all duration-500 ${
              isDarkMode 
                ? 'text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-violet-400' 
                : 'text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-orange-600'
            }`}>
              WishShare
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <LanguageSwitcher />
            {!user && (
              <Button 
                onClick={onGetStarted} 
                className={`transition-all duration-500 rounded-2xl px-6 py-2 font-medium transform hover:scale-105 ${
                  isDarkMode 
                    ? 'bg-gradient-to-r from-pink-500 to-violet-600 hover:from-pink-600 hover:to-violet-700 text-white border-0 shadow-lg shadow-pink-500/25' 
                    : 'bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white border-0 shadow-lg shadow-yellow-400/30'
                }`}
              >
                {t('getStarted')}
              </Button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-24 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <Badge className={`mb-8 backdrop-blur-xl border px-6 py-2 rounded-full shadow-lg transition-all duration-500 ${
            isDarkMode 
              ? 'bg-gradient-to-r from-pink-500/20 to-violet-600/20 border-white/20 text-white hover:from-pink-500/30 hover:to-violet-600/30' 
              : 'bg-gradient-to-r from-yellow-300/30 to-orange-400/30 border-white/40 text-gray-700 hover:from-yellow-300/40 hover:to-orange-400/40 shadow-yellow-300/20'
          }`}>
            ✨ Social Wishlist Platform
          </Badge>
          
          <h1 className={`text-5xl md:text-7xl font-bold mb-8 leading-tight tracking-wide drop-shadow-lg transition-all duration-500 ${
            isDarkMode 
              ? 'text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-violet-400 to-cyan-400' 
              : 'text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 via-orange-500 to-pink-500'
          }`}>
            {t('heroTitle')}
          </h1>
          
          <p className={`text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed transition-all duration-500 ${
            isDarkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            {t('heroSubtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              onClick={onGetStarted}
              size="lg"
              className={`px-12 py-4 text-lg rounded-2xl group font-medium shadow-xl border-0 transition-all duration-500 transform hover:scale-105 ${
                isDarkMode 
                  ? 'bg-gradient-to-r from-pink-500 to-violet-600 hover:from-pink-600 hover:to-violet-700 text-white shadow-pink-500/25' 
                  : 'bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white shadow-yellow-400/30'
              }`}
            >
              {t('getStarted')}
              <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
            
            <Button 
              variant="ghost" 
              size="lg"
              className={`px-12 py-4 text-lg rounded-2xl border backdrop-blur-xl transition-all duration-500 transform hover:scale-105 ${
                isDarkMode 
                  ? 'text-gray-300 hover:text-white hover:bg-white/10 border-white/20' 
                  : 'text-gray-700 hover:text-gray-900 hover:bg-white/30 border-white/40 shadow-lg hover:shadow-xl'
              }`}
            >
              {t('learnMore')}
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-24 relative z-10">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 transition-all duration-500 ${
            isDarkMode 
              ? 'text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400' 
              : 'text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600'
          }`}>
            {t('featuresTitle')}
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className={`group backdrop-blur-xl border transition-all duration-500 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transform hover:scale-105 ${
              isDarkMode 
                ? 'bg-white/10 border-white/20 hover:bg-white/20' 
                : 'bg-white/30 border-white/40 hover:bg-white/50 shadow-white/20 hover:shadow-white/30'
            }`}>
              <CardContent className="p-8 text-center">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${
                  isDarkMode ? feature.darkGradient : feature.lightGradient
                } flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                  <feature.icon className="h-7 w-7 text-white" />
                </div>
                
                <h3 className={`text-xl font-semibold mb-4 transition-all duration-500 ${
                  isDarkMode ? 'text-white' : 'text-gray-800'
                }`}>
                  {t(feature.titleKey)}
                </h3>
                
                <p className={`text-sm leading-relaxed transition-all duration-500 ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {t(feature.descKey)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 py-24 relative z-10">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 transition-all duration-500 ${
            isDarkMode 
              ? 'text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400' 
              : 'text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600'
          }`}>
            What Our Users Say
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className={`backdrop-blur-xl border transition-all duration-500 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transform hover:scale-105 ${
              isDarkMode 
                ? 'bg-white/10 border-white/20 hover:bg-white/15' 
                : 'bg-white/30 border-white/40 hover:bg-white/50 shadow-white/20 hover:shadow-white/30'
            }`}>
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className={`mb-6 italic leading-relaxed transition-all duration-500 ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  "{testimonial.text}"
                </p>
                
                <div className="flex items-center gap-4">
                  <img 
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-2xl border-2 border-white/30 shadow-lg"
                  />
                  <span className={`font-medium transition-all duration-500 ${
                    isDarkMode ? 'text-white' : 'text-gray-800'
                  }`}>
                    {testimonial.name}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-24 relative z-10">
        <Card className={`backdrop-blur-xl border text-white rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 ${
          isDarkMode 
            ? 'bg-gradient-to-r from-pink-500/20 to-violet-600/20 border-white/20' 
            : 'bg-gradient-to-r from-yellow-400/30 to-orange-500/30 border-white/40 shadow-yellow-300/20'
        }`}>
          <CardContent className="p-16 text-center">
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 transition-all duration-500 ${
              isDarkMode 
                ? 'text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-violet-400' 
                : 'text-transparent bg-clip-text bg-gradient-to-r from-yellow-700 to-orange-700'
            }`}>
              Ready to Start Sharing Your Dreams?
            </h2>
            <p className={`text-xl mb-10 transition-all duration-500 ${
              isDarkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Join thousands of users who are making their wishes come true
            </p>
            <Button 
              onClick={onGetStarted}
              size="lg"
              className={`px-12 py-4 text-lg rounded-2xl shadow-xl border-0 transition-all duration-500 transform hover:scale-105 ${
                isDarkMode 
                  ? 'bg-gradient-to-r from-pink-500 to-violet-600 hover:from-pink-600 hover:to-violet-700 text-white shadow-pink-500/25' 
                  : 'bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white shadow-yellow-500/30'
              }`}
            >
              {t('getStarted')} - It's Free!
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className={`backdrop-blur-xl border-t py-16 mt-24 relative z-10 transition-all duration-500 ${
        isDarkMode ? 'bg-black/20 border-white/10' : 'bg-white/20 border-white/30'
      }`}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center border shadow-lg transition-all duration-500 ${
                  isDarkMode 
                    ? 'bg-gradient-to-br from-pink-500 to-violet-600 border-white/20 shadow-pink-500/25' 
                    : 'bg-gradient-to-br from-yellow-400 to-orange-500 border-white/40 shadow-yellow-400/30'
                }`}>
                  <Heart className="h-5 w-5 text-white" />
                </div>
                <span className={`text-xl font-bold transition-all duration-500 ${
                  isDarkMode 
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-violet-400' 
                    : 'text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-orange-600'
                }`}>
                  WishShare
                </span>
              </div>
              <p className={`transition-all duration-500 ${
                isDarkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Making dreams come true through the power of community
              </p>
            </div>
            
            {['Features', 'Support', 'Connect'].map((section, index) => (
              <div key={section}>
                <h4 className={`font-semibold mb-6 transition-all duration-500 ${
                  isDarkMode ? 'text-white' : 'text-gray-800'
                }`}>
                  {section}
                </h4>
                <ul className={`space-y-3 transition-all duration-500 ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {section === 'Features' && ['Secure Payments', 'Social Sharing', 'Real-time Chat', 'Analytics Dashboard'].map(item => (
                    <li key={item} className={`transition-colors cursor-pointer ${
                      isDarkMode ? 'hover:text-white' : 'hover:text-gray-800'
                    }`}>
                      {item}
                    </li>
                  ))}
                  {section === 'Support' && ['Help Center', 'Privacy Policy', 'Terms of Service', 'Contact Us'].map(item => (
                    <li key={item} className={`transition-colors cursor-pointer ${
                      isDarkMode ? 'hover:text-white' : 'hover:text-gray-800'
                    }`}>
                      {item}
                    </li>
                  ))}
                  {section === 'Connect' && ['Instagram', 'TikTok', 'Twitter', 'Facebook'].map(item => (
                    <li key={item} className={`transition-colors cursor-pointer ${
                      isDarkMode ? 'hover:text-white' : 'hover:text-gray-800'
                    }`}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className={`border-t mt-12 pt-8 text-center transition-all duration-500 ${
            isDarkMode ? 'border-white/10 text-gray-400' : 'border-white/30 text-gray-600'
          }`}>
            <p>&copy; 2024 WishShare. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;