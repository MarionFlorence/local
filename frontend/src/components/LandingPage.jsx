import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Heart, Shield, Share2, MessageCircle, BarChart3, ArrowRight, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslation } from '../utils/i18n';
import LanguageSwitcher from './LanguageSwitcher';
import { useAuth } from '../contexts/AuthContext';

const LandingPage = ({ onGetStarted }) => {
  const { language } = useLanguage();
  const { t } = useTranslation(language);
  const { user } = useAuth();

  const features = [
    {
      icon: Shield,
      titleKey: 'feature1Title',
      descKey: 'feature1Desc',
      gradient: 'from-emerald-400 via-teal-500 to-cyan-600'
    },
    {
      icon: Share2,
      titleKey: 'feature2Title',
      descKey: 'feature2Desc',
      gradient: 'from-blue-400 via-purple-500 to-pink-600'
    },
    {
      icon: MessageCircle,
      titleKey: 'feature3Title',
      descKey: 'feature3Desc',
      gradient: 'from-violet-400 via-purple-500 to-indigo-600'
    },
    {
      icon: BarChart3,
      titleKey: 'feature4Title',
      descKey: 'feature4Desc',
      gradient: 'from-orange-400 via-red-500 to-pink-600'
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

      {/* Navigation */}
      <nav className="relative z-50 backdrop-blur-xl bg-white/10 border-b border-white/10 sticky top-0">
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-violet-600 rounded-2xl flex items-center justify-center border border-white/20 shadow-lg shadow-pink-500/25">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-violet-400">
              WishShare
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            {!user && (
              <Button 
                onClick={onGetStarted} 
                className="bg-gradient-to-r from-pink-500 to-violet-600 hover:from-pink-600 hover:to-violet-700 text-white border-0 shadow-lg shadow-pink-500/25 rounded-2xl px-6 py-2 font-medium transition-all duration-300 transform hover:scale-105"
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
          <Badge className="mb-8 bg-gradient-to-r from-pink-500/20 to-violet-600/20 backdrop-blur-xl border border-white/20 text-white hover:from-pink-500/30 hover:to-violet-600/30 px-6 py-2 rounded-full shadow-lg">
            ✨ Social Wishlist Platform
          </Badge>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-violet-400 to-cyan-400 leading-tight tracking-wide drop-shadow-lg">
            {t('heroTitle')}
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            {t('heroSubtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              onClick={onGetStarted}
              size="lg"
              className="bg-gradient-to-r from-pink-500 to-violet-600 hover:from-pink-600 hover:to-violet-700 text-white px-12 py-4 text-lg rounded-2xl group font-medium shadow-xl shadow-pink-500/25 border-0 transition-all duration-500 transform hover:scale-105"
            >
              {t('getStarted')}
              <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
            
            <Button 
              variant="ghost" 
              size="lg"
              className="px-12 py-4 text-lg text-gray-300 hover:text-white hover:bg-white/10 rounded-2xl border border-white/20 backdrop-blur-xl transition-all duration-300 transform hover:scale-105"
            >
              {t('learnMore')}
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-24 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
            {t('featuresTitle')}
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="group bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/20 transition-all duration-500 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transform hover:scale-105">
              <CardContent className="p-8 text-center">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                  <feature.icon className="h-7 w-7 text-white" />
                </div>
                
                <h3 className="text-xl font-semibold mb-4 text-white">
                  {t(feature.titleKey)}
                </h3>
                
                <p className="text-gray-300 text-sm leading-relaxed">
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
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400">
            What Our Users Say
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/15 transition-all duration-500 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transform hover:scale-105">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-300 mb-6 italic leading-relaxed">
                  "{testimonial.text}"
                </p>
                
                <div className="flex items-center gap-4">
                  <img 
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-2xl border-2 border-white/30 shadow-lg"
                  />
                  <span className="font-medium text-white">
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
        <Card className="bg-gradient-to-r from-pink-500/20 to-violet-600/20 backdrop-blur-xl border border-white/20 text-white rounded-3xl overflow-hidden shadow-2xl">
          <CardContent className="p-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-violet-400">
              Ready to Start Sharing Your Dreams?
            </h2>
            <p className="text-xl mb-10 text-gray-300">
              Join thousands of users who are making their wishes come true
            </p>
            <Button 
              onClick={onGetStarted}
              size="lg"
              className="bg-gradient-to-r from-pink-500 to-violet-600 hover:from-pink-600 hover:to-violet-700 text-white px-12 py-4 text-lg rounded-2xl shadow-xl shadow-pink-500/25 border-0 transition-all duration-500 transform hover:scale-105"
            >
              {t('getStarted')} - It's Free!
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="bg-black/20 backdrop-blur-xl border-t border-white/10 py-16 mt-24 relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-violet-600 rounded-2xl flex items-center justify-center border border-white/20 shadow-lg">
                  <Heart className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-violet-400">WishShare</span>
              </div>
              <p className="text-gray-400">
                Making dreams come true through the power of community
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-6 text-white">Features</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="hover:text-white transition-colors cursor-pointer">Secure Payments</li>
                <li className="hover:text-white transition-colors cursor-pointer">Social Sharing</li>
                <li className="hover:text-white transition-colors cursor-pointer">Real-time Chat</li>
                <li className="hover:text-white transition-colors cursor-pointer">Analytics Dashboard</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-6 text-white">Support</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="hover:text-white transition-colors cursor-pointer">Help Center</li>
                <li className="hover:text-white transition-colors cursor-pointer">Privacy Policy</li>
                <li className="hover:text-white transition-colors cursor-pointer">Terms of Service</li>
                <li className="hover:text-white transition-colors cursor-pointer">Contact Us</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-6 text-white">Connect</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="hover:text-white transition-colors cursor-pointer">Instagram</li>
                <li className="hover:text-white transition-colors cursor-pointer">TikTok</li>
                <li className="hover:text-white transition-colors cursor-pointer">Twitter</li>
                <li className="hover:text-white transition-colors cursor-pointer">Facebook</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 WishShare. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;