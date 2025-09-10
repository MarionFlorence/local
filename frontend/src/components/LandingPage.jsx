import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Heart, Shield, Share2, MessageCircle, BarChart3, ArrowRight, Star, Leaf } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslation } from '../utils/i18n';
import { useTheme } from '../contexts/ThemeContext';
import { useCosmicSounds } from './SoundSystem';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '../contexts/AuthContext';

const LandingPage = ({ onGetStarted }) => {
  const { language } = useLanguage();
  const { t } = useTranslation(language);
  const { user } = useAuth();
  const { theme, isOrangeMode, isBlueMode, isSakuraMode } = useTheme();
  const { playClick, playHover, playSuccess, playUpload } = useCosmicSounds();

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
      text: 'Love how easy it is to contribute to my friends\' wishlists. The payment system is seamless!',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex&backgroundColor=fde68a,fb7185,86efac',
      rating: 5
    },
    {
      name: 'Maria Rodriguez',
      text: 'Finally got my art supplies thanks to this platform. So grateful for my supportive community!',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria&backgroundColor=c084fc,fbb6ce,d1d4f9',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden transition-all duration-1000">
      
      {/* Beautiful Ethereal Rings - Orange Theme */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {isOrangeMode ? (
          <>
            {/* Orange theme ethereal rings */}
            <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full border border-orange-300/30 animate-pulse"></div>
            <div className="absolute top-1/4 left-1/3 w-80 h-80 rounded-full border border-orange-400/40 animate-pulse delay-1000"></div>
            <div className="absolute top-1/4 left-1/3 w-64 h-64 rounded-full border border-orange-300/35 animate-pulse delay-2000"></div>
            <div className="absolute top-1/4 left-1/3 w-48 h-48 rounded-full border border-orange-400/30 animate-pulse delay-3000"></div>
            
            <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full border border-orange-400/35 animate-pulse delay-500"></div>
            <div className="absolute bottom-1/4 right-1/4 w-56 h-56 rounded-full border border-orange-300/30 animate-pulse delay-1500"></div>
            <div className="absolute bottom-1/4 right-1/4 w-40 h-40 rounded-full border border-orange-400/40 animate-pulse delay-2500"></div>
            
            <div className="absolute top-1/2 left-1/4 w-48 h-48 rounded-full bg-gradient-to-r from-orange-200/60 to-orange-300/60 blur-3xl animate-pulse delay-3000"></div>
            <div className="absolute bottom-1/3 right-1/3 w-64 h-64 rounded-full bg-gradient-to-r from-orange-300/50 to-orange-400/50 blur-3xl animate-pulse delay-4000"></div>
            <div className="absolute top-3/4 left-1/2 w-32 h-32 rounded-full bg-gradient-to-r from-orange-200/60 to-orange-300/60 blur-2xl animate-pulse delay-5000"></div>
          </>
        ) : (
          <>
            {/* Blue theme ethereal rings */}
            <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full border border-blue-300/30 animate-pulse"></div>
            <div className="absolute top-1/4 left-1/3 w-80 h-80 rounded-full border border-sky-400/40 animate-pulse delay-1000"></div>
            <div className="absolute top-1/4 left-1/3 w-64 h-64 rounded-full border border-cyan-300/35 animate-pulse delay-2000"></div>
            <div className="absolute top-1/4 left-1/3 w-48 h-48 rounded-full border border-blue-400/30 animate-pulse delay-3000"></div>
            
            <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full border border-sky-400/35 animate-pulse delay-500"></div>
            <div className="absolute bottom-1/4 right-1/4 w-56 h-56 rounded-full border border-blue-300/30 animate-pulse delay-1500"></div>
            <div className="absolute bottom-1/4 right-1/4 w-40 h-40 rounded-full border border-cyan-400/40 animate-pulse delay-2500"></div>
            
            <div className="absolute top-1/2 left-1/4 w-48 h-48 rounded-full bg-gradient-to-r from-blue-200/60 to-sky-300/60 blur-3xl animate-pulse delay-3000"></div>
            <div className="absolute bottom-1/3 right-1/3 w-64 h-64 rounded-full bg-gradient-to-r from-sky-300/50 to-blue-400/50 blur-3xl animate-pulse delay-4000"></div>
            <div className="absolute top-3/4 left-1/2 w-32 h-32 rounded-full bg-gradient-to-r from-cyan-200/60 to-blue-300/60 blur-2xl animate-pulse delay-5000"></div>
          </>
        )}
      </div>

      {/* Beautiful Navigation */}
      <nav className={`relative z-50 backdrop-blur-lg sticky top-0 transition-all duration-500 ${
        isOrangeMode 
          ? 'bg-white/40 border-b border-orange-200/30' 
          : 'bg-white/40 border-b border-blue-200/30'
      }`}>
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          {/* Beautiful MOON Logo - Gradient Style */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 shadow-xl relative overflow-hidden bg-gradient-to-b from-pink-300 via-pink-400 to-orange-400">
              {/* Soft inner glow effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-pink-200/60 via-pink-300/40 to-orange-300/60 rounded-full blur-sm"></div>
              {/* Moon crescent - white cutout style */}
              <div className="relative z-10 w-6 h-6 rounded-full bg-white/90 relative overflow-hidden">
                <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-gradient-to-b from-pink-400 to-orange-400"></div>
              </div>
            </div>
            <span className="text-2xl font-light transition-all duration-500 text-black">
              MOON dreamlist
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <LanguageSwitcher />
            {!user && (
              <Button 
                onClick={onGetStarted} 
                className={`transition-all duration-500 rounded-full px-8 py-3 font-medium border-0 shadow-lg hover:shadow-xl transform hover:scale-105 ${
                  isOrangeMode 
                    ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white' 
                    : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white'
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
          <Badge className={`mb-8 backdrop-blur-lg border rounded-full px-6 py-2 font-medium transition-all duration-500 ${
            isOrangeMode 
              ? 'bg-white/30 border-orange-200/40 text-slate-700' 
              : 'bg-white/40 border-blue-200/50 text-slate-600'
          }`}>
            Social Wishlist Platform
          </Badge>
          
          <h1 className={`text-5xl md:text-6xl font-light mb-8 leading-tight tracking-wide transition-all duration-500 ${
            isOrangeMode ? 'text-black' : 'text-black'
          }`}>
            {t('heroTitle')} - Share Your Dreams
          </h1>
          
          <p className={`text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed font-light transition-all duration-500 ${
            isOrangeMode ? 'text-gray-800' : 'text-gray-800'
          }`}>
            Create and share your dream lists, let friends and family help make them come true
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={() => {
                playClick(); // Space chime sound!
                onGetStarted();
              }}
              onMouseEnter={() => playHover()}
              className={`px-8 py-4 text-base rounded-full font-medium transition-all duration-500 border-0 shadow-xl hover:shadow-2xl transform hover:scale-105 ${
                isOrangeMode 
                  ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white' 
                  : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white'
              }`}
            >
              {t('getStarted')}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            
            {/* Temporary Sound Test Button */}
            <Button 
              onClick={() => {
                console.log('🎵 Sound test button clicked!');
                playUpload(); // Play magic sparkle sound!
              }}
              onMouseEnter={() => playHover()}
              className="px-6 py-4 text-base rounded-full font-medium transition-all duration-500 border border-pink-400 shadow-lg hover:shadow-xl transform hover:scale-105 bg-pink-100 hover:bg-pink-200 text-pink-700"
            >
              🔊 Звук тест
            </Button>
            
            <Button 
              variant="ghost" 
              className={`px-8 py-4 text-base rounded-full font-medium transition-all duration-500 backdrop-blur-lg ${
                isOrangeMode 
                  ? 'text-slate-700 hover:text-slate-900 hover:bg-white/40 border border-orange-200/40' 
                  : 'text-slate-700 hover:text-slate-900 hover:bg-white/40 border border-blue-200/40'
              }`}
            >
              {t('learnMore')}
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-light mb-16 text-center text-slate-900">
            Everything You Need to Share Your Dreams
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card 
                  key={index}
                  className={`backdrop-blur-lg border transition-all duration-500 hover:scale-105 hover:shadow-xl rounded-2xl ${
                    isOrangeMode 
                      ? 'bg-white/40 border-orange-200/40' 
                      : 'bg-white/40 border-blue-200/40'
                  }`}
                >
                  <CardContent className="p-6 text-center">
                    <div className={`w-12 h-12 mx-auto mb-4 rounded-full flex items-center justify-center ${
                      isOrangeMode 
                        ? 'bg-gradient-to-br from-orange-400 to-orange-600' 
                        : 'bg-gradient-to-br from-blue-400 to-blue-600'
                    }`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-lg font-medium mb-2 text-slate-900">
                      {t(feature.titleKey)}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {t(feature.descKey)}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-light mb-16 text-center text-slate-900">
            What Our Dreamers Say
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index}
                className={`backdrop-blur-lg border transition-all duration-500 hover:scale-105 rounded-2xl ${
                  isOrangeMode 
                    ? 'bg-white/40 border-orange-200/40' 
                    : 'bg-white/40 border-blue-200/40'
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <h4 className="font-medium text-slate-900">{testimonial.name}</h4>
                      <div className="flex gap-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className={`h-4 w-4 fill-current ${
                            isOrangeMode ? 'text-orange-400' : 'text-blue-400'
                          }`} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-slate-600 italic">"{testimonial.text}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center relative z-10">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-light mb-6 text-slate-900">
            Ready to Start Your Dream Journey?
          </h2>
          <p className="text-lg mb-8 text-slate-600">
            Join thousands of dreamers who are making their wishes come true
          </p>
          <Button 
            onClick={onGetStarted}
            className={`px-8 py-4 text-lg rounded-full font-medium transition-all duration-500 border-0 shadow-xl hover:shadow-2xl transform hover:scale-105 ${
              isOrangeMode 
                ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white' 
                : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white'
            }`}
          >
            {t('getStarted')} Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;