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
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      rating: 5
    },
    {
      name: 'Alex Chen',
      text: 'The payment system is so secure and easy to use. Love contributing to friends\' dreams!',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
      rating: 5
    },
    {
      name: 'Maria Garcia',
      text: 'Social sharing features are fantastic. Got so many contributions through Instagram!',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50/30 to-blue-50/20 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-blue-50/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 right-1/3 w-64 h-64 bg-gray-100/30 rounded-full blur-3xl"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 backdrop-blur-xl bg-white/40 border-b border-white/20 sticky top-0">
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/30">
              <Heart className="h-5 w-5 text-gray-700" />
            </div>
            <span className="text-2xl font-light text-gray-800">
              WishShare
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            {!user && (
              <Button 
                onClick={onGetStarted} 
                className="bg-white/20 backdrop-blur-xl border border-white/30 text-gray-700 hover:bg-white/30 transition-all duration-300 rounded-2xl px-6"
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
          <Badge className="mb-8 bg-white/20 backdrop-blur-xl border border-white/30 text-gray-600 hover:bg-white/30 px-6 py-2 rounded-full">
            ✨ Social Wishlist Platform
          </Badge>
          
          <h1 className="text-5xl md:text-7xl font-extralight mb-8 text-gray-800 leading-tight tracking-wide">
            {t('heroTitle')}
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
            {t('heroSubtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              onClick={onGetStarted}
              size="lg"
              className="bg-white/30 backdrop-blur-xl border border-white/40 text-gray-700 hover:bg-white/40 transition-all duration-500 px-12 py-4 text-lg rounded-2xl group font-light"
            >
              {t('getStarted')}
              <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
            
            <Button 
              variant="ghost" 
              size="lg"
              className="px-12 py-4 text-lg text-gray-600 hover:text-gray-800 hover:bg-white/20 rounded-2xl font-light transition-all duration-300"
            >
              {t('learnMore')}
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-24 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extralight mb-6 text-gray-800">
            {t('featuresTitle')}
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="group bg-white/20 backdrop-blur-xl border border-white/30 hover:bg-white/30 transition-all duration-500 rounded-3xl overflow-hidden">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-2xl bg-white/30 backdrop-blur-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 border border-white/40">
                  <feature.icon className="h-7 w-7 text-gray-600" />
                </div>
                
                <h3 className="text-xl font-light mb-4 text-gray-800">
                  {t(feature.titleKey)}
                </h3>
                
                <p className="text-gray-600 text-sm leading-relaxed font-light">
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
          <h2 className="text-4xl md:text-5xl font-extralight mb-6 text-gray-800">
            What Our Users Say
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white/20 backdrop-blur-xl border border-white/30 hover:bg-white/30 transition-all duration-500 rounded-3xl overflow-hidden">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-600 mb-6 italic font-light leading-relaxed">
                  "{testimonial.text}"
                </p>
                
                <div className="flex items-center gap-4">
                  <img 
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-2xl"
                  />
                  <span className="font-light text-gray-700">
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
        <Card className="bg-white/30 backdrop-blur-xl border border-white/40 text-gray-700 rounded-3xl overflow-hidden">
          <CardContent className="p-16 text-center">
            <h2 className="text-4xl md:text-5xl font-extralight mb-6">
              Ready to Start Sharing Your Dreams?
            </h2>
            <p className="text-xl mb-10 opacity-80 font-light">
              Join thousands of users who are making their wishes come true
            </p>
            <Button 
              onClick={onGetStarted}
              size="lg"
              className="bg-white/40 backdrop-blur-xl border border-white/50 text-gray-700 hover:bg-white/50 px-12 py-4 text-lg font-light rounded-2xl transition-all duration-500"
            >
              {t('getStarted')} - It's Free!
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="bg-white/10 backdrop-blur-xl border-t border-white/20 py-16 mt-24 relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/30">
                  <Heart className="h-5 w-5 text-gray-600" />
                </div>
                <span className="text-xl font-light text-gray-700">WishShare</span>
              </div>
              <p className="text-gray-600 font-light">
                Making dreams come true through the power of community
              </p>
            </div>
            
            <div>
              <h4 className="font-light mb-6 text-gray-700">Features</h4>
              <ul className="space-y-3 text-gray-600 font-light">
                <li>Secure Payments</li>
                <li>Social Sharing</li>
                <li>Real-time Chat</li>
                <li>Analytics Dashboard</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-light mb-6 text-gray-700">Support</h4>
              <ul className="space-y-3 text-gray-600 font-light">
                <li>Help Center</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Contact Us</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-light mb-6 text-gray-700">Connect</h4>
              <ul className="space-y-3 text-gray-600 font-light">
                <li>Instagram</li>
                <li>TikTok</li>
                <li>Twitter</li>
                <li>Facebook</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/20 mt-12 pt-8 text-center text-gray-600 font-light">
            <p>&copy; 2024 WishShare. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;