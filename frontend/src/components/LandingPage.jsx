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
    },
    {
      icon: Share2,
      titleKey: 'feature2Title',
      descKey: 'feature2Desc',
    },
    {
      icon: MessageCircle,
      titleKey: 'feature3Title',
      descKey: 'feature3Desc',
    },
    {
      icon: BarChart3,
      titleKey: 'feature4Title',
      descKey: 'feature4Desc',
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      text: 'Amazing platform! My friends helped me get my dream camera for my photography hobby.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah&backgroundColor=b6e3f4,c0aede,d1d4f9',
      rating: 5
    },
    {
      name: 'Alex Chen',
      text: 'The payment system is so secure and easy to use. Love contributing to friends\' dreams!',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex&backgroundColor=fbb6ce,c084fc,a78bfa',
      rating: 5
    },
    {
      name: 'Maria Garcia',
      text: 'Social sharing features are fantastic. Got so many contributions through Instagram!',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria&backgroundColor=86efac,4ade80,22d3ee',
      rating: 5
    }
  ];

  return (
    <div className={`min-h-screen relative overflow-hidden transition-all duration-700 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900' 
        : 'bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20'
    }`}>
      
      {/* Ultra-subtle background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {isDarkMode ? (
          // Dark mode background
          <>
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 -left-40 w-96 h-96 bg-gradient-to-br from-emerald-400/15 to-cyan-600/20 rounded-full blur-3xl"></div>
          </>
        ) : (
          // Ultra-minimal light background
          <>
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-slate-100/20 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 -left-40 w-96 h-96 bg-blue-100/15 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-40 right-1/3 w-64 h-64 bg-indigo-100/10 rounded-full blur-3xl"></div>
          </>
        )}
      </div>

      {/* Ultra-clean Navigation */}
      <nav className={`relative z-50 backdrop-blur-sm sticky top-0 transition-all duration-500 ${
        isDarkMode 
          ? 'bg-black/5 border-b border-white/5' 
          : 'bg-white/30 border-b border-slate-200/20'
      }`}>
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
              isDarkMode 
                ? 'bg-gradient-to-br from-pink-500 to-violet-600' 
                : 'bg-gradient-to-br from-slate-600 to-slate-700'
            }`}>
              <Heart className="h-5 w-5 text-white" />
            </div>
            <span className={`text-xl font-light transition-all duration-500 ${
              isDarkMode 
                ? 'text-white' 
                : 'text-slate-800'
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
                className={`transition-all duration-500 rounded-full px-6 py-2 font-light text-sm ${
                  isDarkMode 
                    ? 'bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20' 
                    : 'bg-slate-800 text-white hover:bg-slate-900 border-0'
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
          <Badge className={`mb-8 backdrop-blur-sm border rounded-full px-4 py-1 text-xs font-light transition-all duration-500 ${
            isDarkMode 
              ? 'bg-white/5 border-white/10 text-gray-300' 
              : 'bg-slate-100/50 border-slate-200/30 text-slate-600'
          }`}>
            Social Wishlist Platform
          </Badge>
          
          <h1 className={`text-5xl md:text-6xl font-light mb-8 leading-tight tracking-wide transition-all duration-500 ${
            isDarkMode 
              ? 'text-white' 
              : 'text-slate-900'
          }`}>
            {t('heroTitle')}
          </h1>
          
          <p className={`text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed font-light transition-all duration-500 ${
            isDarkMode ? 'text-gray-300' : 'text-slate-600'
          }`}>
            {t('heroSubtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={onGetStarted}
              className={`px-8 py-3 text-sm rounded-full font-light transition-all duration-500 ${
                isDarkMode 
                  ? 'bg-white text-slate-900 hover:bg-gray-100 border-0' 
                  : 'bg-slate-900 text-white hover:bg-slate-800 border-0'
              }`}
            >
              {t('getStarted')}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            
            <Button 
              variant="ghost" 
              className={`px-8 py-3 text-sm rounded-full font-light transition-all duration-500 ${
                isDarkMode 
                  ? 'text-gray-300 hover:text-white hover:bg-white/5' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/50'
              }`}
            >
              {t('learnMore')}
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20 relative z-10">
        <div className="text-center mb-16">
          <h2 className={`text-3xl md:text-4xl font-light mb-4 transition-all duration-500 ${
            isDarkMode 
              ? 'text-white' 
              : 'text-slate-900'
          }`}>
            {t('featuresTitle')}
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className={`group backdrop-blur-sm border transition-all duration-500 rounded-2xl overflow-hidden ${
              isDarkMode 
                ? 'bg-white/5 border-white/10 hover:bg-white/10' 
                : 'bg-white/40 border-slate-200/30 hover:bg-white/60'
            }`}>
              <CardContent className="p-6 text-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 transition-transform duration-500 group-hover:scale-110 ${
                  isDarkMode 
                    ? 'bg-white/10' 
                    : 'bg-slate-100/80'
                }`}>
                  <feature.icon className={`h-6 w-6 ${
                    isDarkMode ? 'text-white' : 'text-slate-700'
                  }`} />
                </div>
                
                <h3 className={`text-lg font-light mb-3 transition-all duration-500 ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  {t(feature.titleKey)}
                </h3>
                
                <p className={`text-sm leading-relaxed font-light transition-all duration-500 ${
                  isDarkMode ? 'text-gray-400' : 'text-slate-600'
                }`}>
                  {t(feature.descKey)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 py-20 relative z-10">
        <div className="text-center mb-16">
          <h2 className={`text-3xl md:text-4xl font-light mb-4 transition-all duration-500 ${
            isDarkMode 
              ? 'text-white' 
              : 'text-slate-900'
          }`}>
            What Our Users Say
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className={`backdrop-blur-sm border transition-all duration-500 rounded-2xl overflow-hidden ${
              isDarkMode 
                ? 'bg-white/5 border-white/10 hover:bg-white/8' 
                : 'bg-white/40 border-slate-200/30 hover:bg-white/60'
            }`}>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className={`mb-6 italic leading-relaxed font-light transition-all duration-500 ${
                  isDarkMode ? 'text-gray-300' : 'text-slate-600'
                }`}>
                  "{testimonial.text}"
                </p>
                
                <div className="flex items-center gap-3">
                  <img 
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <span className={`font-light transition-all duration-500 ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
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
      <section className="container mx-auto px-4 py-20 relative z-10">
        <Card className={`backdrop-blur-sm border rounded-3xl overflow-hidden transition-all duration-500 ${
          isDarkMode 
            ? 'bg-white/5 border-white/10' 
            : 'bg-white/30 border-slate-200/30'
        }`}>
          <CardContent className="p-12 text-center">
            <h2 className={`text-3xl md:text-4xl font-light mb-4 transition-all duration-500 ${
              isDarkMode 
                ? 'text-white' 
                : 'text-slate-900'
            }`}>
              Ready to Start Sharing Your Dreams?
            </h2>
            <p className={`text-lg mb-8 font-light transition-all duration-500 ${
              isDarkMode ? 'text-gray-300' : 'text-slate-600'
            }`}>
              Join thousands of users who are making their wishes come true
            </p>
            <Button 
              onClick={onGetStarted}
              className={`px-8 py-3 text-sm rounded-full font-light transition-all duration-500 ${
                isDarkMode 
                  ? 'bg-white text-slate-900 hover:bg-gray-100 border-0' 
                  : 'bg-slate-900 text-white hover:bg-slate-800 border-0'
              }`}
            >
              {t('getStarted')} - It's Free!
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className={`backdrop-blur-sm border-t py-12 mt-20 relative z-10 transition-all duration-500 ${
        isDarkMode ? 'bg-black/5 border-white/5' : 'bg-white/20 border-slate-200/20'
      }`}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${
                  isDarkMode 
                    ? 'bg-gradient-to-br from-pink-500 to-violet-600' 
                    : 'bg-gradient-to-br from-slate-600 to-slate-700'
                }`}>
                  <Heart className="h-4 w-4 text-white" />
                </div>
                <span className={`text-lg font-light transition-all duration-500 ${
                  isDarkMode 
                    ? 'text-white' 
                    : 'text-slate-800'
                }`}>
                  WishShare
                </span>
              </div>
              <p className={`font-light transition-all duration-500 ${
                isDarkMode ? 'text-gray-400' : 'text-slate-600'
              }`}>
                Making dreams come true through the power of community
              </p>
            </div>
            
            {['Features', 'Support', 'Connect'].map((section, index) => (
              <div key={section}>
                <h4 className={`font-light mb-4 transition-all duration-500 ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  {section}
                </h4>
                <ul className={`space-y-2 font-light transition-all duration-500 ${
                  isDarkMode ? 'text-gray-400' : 'text-slate-600'
                }`}>
                  {section === 'Features' && ['Secure Payments', 'Social Sharing', 'Real-time Chat', 'Analytics Dashboard'].map(item => (
                    <li key={item} className={`transition-colors cursor-pointer ${
                      isDarkMode ? 'hover:text-white' : 'hover:text-slate-900'
                    }`}>
                      {item}
                    </li>
                  ))}
                  {section === 'Support' && ['Help Center', 'Privacy Policy', 'Terms of Service', 'Contact Us'].map(item => (
                    <li key={item} className={`transition-colors cursor-pointer ${
                      isDarkMode ? 'hover:text-white' : 'hover:text-slate-900'
                    }`}>
                      {item}
                    </li>
                  ))}
                  {section === 'Connect' && ['Instagram', 'TikTok', 'Twitter', 'Facebook'].map(item => (
                    <li key={item} className={`transition-colors cursor-pointer ${
                      isDarkMode ? 'hover:text-white' : 'hover:text-slate-900'
                    }`}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className={`border-t mt-8 pt-6 text-center font-light transition-all duration-500 ${
            isDarkMode ? 'border-white/10 text-gray-400' : 'border-slate-200/30 text-slate-600'
          }`}>
            <p>&copy; 2024 WishShare. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;